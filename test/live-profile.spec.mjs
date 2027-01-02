/** Launch the published DSH app, install this package, and operate its real browser UI. */
import assert from 'node:assert/strict'
import { spawn, spawnSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { mkdir, mkdtemp, readFile, stat, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { chromium } from 'playwright'
import { parse, stringify } from 'yaml'
import { workRoot as testWorkspace, processTemp } from './workspace.mjs'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dshVersion = process.env.DSH_TEST_VERSION ?? '0.4.0-rc.2'
assert.match(dshVersion, /^\d+\.\d+\.\d+(?:-[\w.]+)?$/)
const workRoot = join(testWorkspace, 'live-dsh', dshVersion)
await mkdir(workRoot, { recursive: true })
const runRoot = await mkdtemp(join(workRoot, 'run-'))
const runtimeRoot = join(testWorkspace, 'runtimes', dshVersion)
const runtimeBin = join(runtimeRoot, 'node_modules', '@deepseek-ai', 'dsh', 'lib', 'bin.js')
await mkdir(processTemp, { recursive: true })
const documentsDirectory = join(runRoot, 'documents')
await mkdir(documentsDirectory)
const env = {
  ...process.env,
  DSH_HOME: join(runRoot, 'home'),
  TEMP: processTemp,
  TMP: processTemp,
  TMPDIR: processTemp,
  npm_config_cache: process.env.npm_config_cache ?? join(testWorkspace, 'cache', 'npm'),
  npm_config_update_notifier: 'false',
  NODE_COMPILE_CACHE: process.env.NODE_COMPILE_CACHE ?? join(testWorkspace, 'cache', 'node-compile'),
  LOCALAPPDATA: process.env.LOCALAPPDATA ? join(testWorkspace, 'cache', 'local-app-data') : undefined,
  APPDATA: process.env.APPDATA ? join(testWorkspace, 'cache', 'roaming-app-data') : undefined,
  USERPROFILE: join(testWorkspace, 'cache', 'user-profile'),
  HOME: join(testWorkspace, 'cache', 'home'),
}
for (const key of Object.keys(env)) {
  if (/(?:API_KEY|ACCESS_TOKEN|AUTH_TOKEN|SECRET|PASSWORD)$/.test(key)) delete env[key]
}

function command(executable, args, options = {}) {
  const base = { cwd: root, env, encoding: 'utf8', timeout: 600000, ...options }
  let result = spawnSync(executable, args, base)
  // 受限沙箱（如 DSH workspace-write）拒绝 Node 子进程默认的 pipe stdio，
  // spawnSync 会直接以 EPERM 失败；改用继承 stdio 重跑，退出码仍可断言。
  if (result.error?.code === 'EPERM') result = spawnSync(executable, args, { ...base, stdio: 'inherit' })
  if (result.error) throw result.error
  assert.equal(result.status, 0, `${executable} failed: ${result.stderr || result.stdout}`)
}

if (!existsSync(runtimeBin)) {
  console.log(`Installing published DSH ${dshVersion} into ${runtimeRoot}`)
  command('npm', ['install', '--prefix', runtimeRoot, '--no-save', '--no-audit', '--no-fund',
    `@deepseek-ai/dsh@${dshVersion}`, `@deepseek-ai/dsh-llm-pi-ai@${dshVersion}`, '--registry=https://registry.npmjs.org'],
  { shell: process.platform === 'win32' })
}
const runtimeManifest = JSON.parse(await readFile(join(runtimeRoot, 'node_modules', '@deepseek-ai', 'dsh', 'package.json'), 'utf8'))
assert.equal(runtimeManifest.version, dshVersion)
const packageManifest = JSON.parse(await readFile(join(root, 'package.json'), 'utf8'))
// Exercise npm's real prepack lifecycle and install the exact delivery artifact.
// file:directory alone would not catch a stale or incomplete published tarball.
command('npm', ['pack', '--pack-destination', runRoot], { shell: process.platform === 'win32' })
const archive = join(runRoot, `txc2768651338-dsh-effort-slider-${packageManifest.version}.tgz`)
assert.ok(existsSync(archive), 'npm pack produced the release archive')
console.log('Installing the packed release into an isolated DSH web profile')
if (process.env.DSH_TEST_COINSTALL === '1') {
  console.log('Installing published dsh-effort-slider@1.3.1 alongside the scoped package')
  command(process.execPath, [runtimeBin, 'plugin', '--profile', 'web', 'add', 'dsh-effort-slider@1.3.1'])
}
command(process.execPath, [runtimeBin, 'plugin', '--profile', 'web', 'add', `file:${archive}`])
const profilePath = join(env.DSH_HOME, 'profiles', 'web', 'cordis.patch.yml')
// 合并既有用户 patch 层：`dsh plugin add` 会先写一个空数组，0.2.3 的 HMR
// 还要求保留 boot 注入的 include 结构，直接覆盖会让 profile reload 失效。
const previousPatch = existsSync(profilePath) ? (parse(await readFile(profilePath, 'utf8')) ?? []) : []
assert.ok(Array.isArray(previousPatch), 'profile patch must be a YAML array')
await writeFile(profilePath, stringify([...previousPatch,
  // DSH's first-use workspace needs a Documents directory. Configure its real
  // deployment override so headless Linux and desktop hosts stay isolated.
  { id: 'workspace-controller', config: { documentsDirectory } },
  { id: 'agent-default-model', config: { provider: 'release-deepseek', model: 'deepseek-chat' } },
  { id: 'llm-pi-ai', config: { providers: { 'release-deepseek': {
    displayName: 'DeepSeek release validation', api: 'openai-completions', baseURL: 'https://api.deepseek.com',
    models: [{ id: 'deepseek-chat', name: 'DeepSeek Chat', contextWindow: 65536, maxTokens: 4096 }],
  } } } },
  // Do not add a profile config override for ui-effort-slider: a higher-layer
  // override would correctly make the Host reject Settings edits. The plugin
  // must start with its schema default (fire) and be configured via the UI.
  { id: 'ui-theme', config: { preference: 'light' } },
  { insert: [{ id: 'release-live-logging', name: pathToFileURL(join(root, 'test', 'runtime-logging', 'index.mjs')).href }] },
]), 'utf8')

// 受限沙箱（如 DSH workspace-write）会拒绝子进程的 pipe stdio：改用 cmd 把
// 服务输出重定向到文件再轮询 URL，启动断言与日志回放保持不变。
const shellServer = process.env.DSH_TEST_SHELL_SERVER === '1'
const serverLogFile = join(runRoot, 'server-shell.log')
const serverLog = []
let server
if (shellServer) {
  // cmd /c 对“引号开头的整段命令”解析不可靠，落一个批处理再执行。
  const helper = join(runRoot, 'server.cmd')
  await writeFile(helper, [
    '@echo off',
    `"${process.execPath}" "${runtimeBin}" --profile web --no-open --host 127.0.0.1 --port 0 > "${serverLogFile}" 2>&1`,
    '',
  ].join('\r\n'), 'utf8')
  server = spawn('cmd.exe', ['/d', '/s', '/c', helper], { cwd: root, env, stdio: 'inherit', windowsHide: true })
} else {
  server = spawn(process.execPath, [runtimeBin, '--profile', 'web', '--no-open', '--host', '127.0.0.1', '--port', '0'],
    { cwd: root, env, stdio: ['ignore', 'pipe', 'pipe'] })
  // 0.2.x 的 URL 横幅走 stderr；0.3.0 改走 stdout，两边都得收，否则永远等不到 `dsh web: …`。
  server.stdout.on('data', (chunk) => {
    serverLog.push(chunk.toString())
    if (process.env.DSH_LIVE_DEBUG === '1') process.stdout.write(chunk)
  })
  server.stderr.on('data', (chunk) => {
    serverLog.push(chunk.toString())
    if (process.env.DSH_LIVE_DEBUG === '1') process.stderr.write(chunk)
  })
}
const readServerLog = async () => {
  if (!shellServer) return serverLog.join('')
  try {
    return await readFile(serverLogFile, 'utf8')
  } catch {
    return ''
  }
}
let browser
let page
const pageErrors = []
const profile = async () => parse(await readFile(profilePath, 'utf8'))
async function waitProfile(predicate, message) {
  const deadline = Date.now() + 30000
  while (Date.now() < deadline) {
    try {
      const value = await profile()
      if (predicate(value)) return value
    } catch {
      // DSH persists cordis.patch.yml in place. A concurrent UI save can briefly
      // expose a truncated document or omit a section before the write settles.
    }
    await delay(100)
  }
  throw new Error(message)
}
async function waitForSliderStyle(style, message) {
  const host = page.locator('[data-effort-slider-host]')
  const deadline = Date.now() + 30000
  while (Date.now() < deadline) {
    if (await host.getAttribute('data-slider-style').catch(() => null) === style) return
    await delay(100)
  }
  throw new Error(message)
}
// Observe the real panel through every mutation, not just sampled screenshots:
// an effort write briefly disables the range and swaps in the loading overlay
// when DSH clears `routable` during its catalog refresh. That flash is the bug.
async function watchFlicker() {
  await page.evaluate(() => {
    window.__effortFlickerObserver?.disconnect()
    window.__effortFlicker = []
    window.__effortFlickerLast = null
    const panel = document.querySelector('[data-effort-panel="true"]')
    if (panel === null) throw new Error('effort panel is not mounted')
    const record = () => {
      const input = panel.querySelector('input[type="range"]')
      const text = panel.textContent ?? ''
      const loading = /模型目录加载中|Loading model directory/.test(text)
      const disabled = input?.disabled === true
      if (!loading && !disabled) return
      const sample = { disabled, loading, value: input?.value ?? null }
      if (JSON.stringify(sample) === window.__effortFlickerLast) return
      window.__effortFlickerLast = JSON.stringify(sample)
      window.__effortFlicker.push({ at: performance.now(), ...sample })
    }
    window.__effortFlickerObserver = new MutationObserver(record)
    window.__effortFlickerObserver.observe(panel, {
      subtree: true, childList: true, characterData: true, attributes: true,
    })
    record()
  })
}
async function expectNoFlicker(label) {
  // Readiness can precede a trailing refresh by a few frames. Give it time to
  // land, then inspect every bad DOM mutation recorded since the last pass.
  await delay(900)
  const samples = await page.evaluate(() => window.__effortFlicker ?? [])
  assert.deepEqual(samples, [], `${label}: panel flashed a disabled/loading state`)
  console.log(`ok: ${label} keeps the panel enabled with no loading flash`)
  await page.evaluate(() => { window.__effortFlicker = []; window.__effortFlickerLast = null })
}
const piAiOf = (value) => value.find((entry) => entry.id === 'llm-pi-ai').config.providers['release-deepseek']
const defaultOf = (value) => value.find((entry) => entry.id === 'agent-default-model').config

try {
  const url = await new Promise((resolveUrl, reject) => {
    const started = Date.now()
    const timer = setInterval(async () => {
      const text = await readServerLog()
      const hit = text.split(/\r?\n/).find((line) => line.startsWith('dsh web: '))
      if (hit !== undefined) {
        clearInterval(timer)
        const parsed = new URL(hit.slice('dsh web: '.length).trim())
        assert.equal(parsed.hostname, '127.0.0.1')
        resolveUrl(parsed.href)
        return
      }
      if (server.exitCode !== null) {
        clearInterval(timer)
        reject(new Error(`DSH exited ${server.exitCode}: ${text.slice(-12000)}`))
        return
      }
      if (Date.now() - started > 120000) {
        clearInterval(timer)
        reject(new Error(`DSH startup timed out: ${text.slice(-12000)}`))
      }
    }, 200)
  })
  const supplied = await waitProfile((value) => piAiOf(value).models[0].reasoningEfforts?.max === 'max', 'Host provisioning did not persist')
  assert.equal(piAiOf(supplied).models[0].compat.supportsReasoningEffort, true)
  assert.equal(piAiOf(supplied).models[0].compat.thinkingFormat, undefined)
  console.log('ok: real SettingsForms provisioning persists the model effort dictionary and dialect')

  // Use an explicit E-drive browser profile: Playwright's temporary Chromium
  // profile otherwise follows the host process temp path on Windows.
  browser = await chromium.launchPersistentContext(join(runRoot, 'browser-profile'), {
    // Select Playwright's pinned, task-local Chromium when Edge has incompatible
    // Windows known-folder behavior in the isolated E-drive process environment.
    // Edge resolves AppData/UserProfile through Windows PathService during
    // startup; keep those OS-owned variables intact while isolating its actual
    // browser profile and all DSH/plugin files under runRoot.
    headless: true,
    env: {
      ...env,
      ...(process.platform === 'win32' ? {
        LOCALAPPDATA: process.env.LOCALAPPDATA,
        APPDATA: process.env.APPDATA,
        USERPROFILE: process.env.USERPROFILE,
        HOME: process.env.HOME,
      } : {}),
    },
    channel: process.env.DSH_TEST_BROWSER === 'chromium' ? undefined : process.platform === 'win32' ? 'msedge' : undefined,
    viewport: { width: 1280, height: 900 }, locale: 'zh-CN',
  })
  page = browser.pages()[0] ?? await browser.newPage()
  page.on('pageerror', (error) => pageErrors.push(error.message))
  await page.goto(url, { waitUntil: 'domcontentloaded' })
  // 0.2.x 弹的是预览版说明（「继续」）；0.3.0 在没有凭据的隔离 profile 上弹的是
  // 登录引导（「开始使用」，只能「关闭」）。两种都得先关掉，主界面才可交互。
  const gate = page.getByRole('dialog').first()
  await gate.waitFor({ state: 'visible', timeout: 60000 })
  const previewContinue = gate.getByRole('button', { name: /^(继续|Continue)$/ })
  if (await previewContinue.count() > 0) {
    await previewContinue.first().click({ timeout: 60000 })
  } else {
    await gate.getByRole('button', { name: /^(关闭|Close)$/ }).first().click({ timeout: 60000 })
  }
  await gate.waitFor({ state: 'detached', timeout: 60000 })
  const openSettingsDialog = async () => {
    // DSH 0.3's signed-out account launcher replaces the plain gear trigger.
    // The Settings entry lives in that account menu; older shells expose the gear directly.
    const accountMenu = page.getByRole('button', { name: /^(账号菜单|Account menu)$/ }).first()
    const directSettings = page.getByRole('button', { name: /^(设置|Settings)$/ }).first()
    await accountMenu.or(directSettings).first().waitFor({ state: 'visible', timeout: 60000 })
    if (await accountMenu.isVisible()) {
      await accountMenu.click({ timeout: 60000 })
      await page.getByRole('menuitem', { name: /^(设置|Settings)$/ }).click({ timeout: 60000 })
    } else {
      await directSettings.click({ timeout: 60000 })
    }
    const dialog = page.locator('[data-shortcut-modal="settings"]')
    await dialog.waitFor({ state: 'visible' })
    return dialog
  }
  const openStyleSettings = async () => {
    const dialog = await openSettingsDialog()
    await dialog.getByRole('button', { name: /^(滑块样式|Effort slider)$/ }).click()
    const settingsPage = dialog.locator('[data-effort-settings="true"]')
    await settingsPage.waitFor({ state: 'visible' })
    return { dialog, settingsPage }
  }
  const styleConfig = async (style) => {
    const { dialog, settingsPage } = await openStyleSettings()
    await settingsPage.locator(`label[data-effort-style-option="${style}"]`).click()
    await page.waitForTimeout(1500)
    if (await settingsPage.getByRole('alert').count() > 0) {
      throw new Error(`Settings save failed for sliderStyle=${style}: ${await settingsPage.getByRole('alert').innerText()}`)
    }
    await waitProfile((next) => next.find((entry) => entry.id === 'ui-effort-slider')?.config?.sliderStyle === style,
      `Profile did not persist sliderStyle=${style}`)
    await waitForSliderStyle(style, `Volatile sliderStyle=${style} did not reach the running Client`)
    await page.waitForFunction((selector) => document.querySelector(selector)?.checked === true,
      `[data-effort-settings="true"] input[value="${style}"]`)
    await page.keyboard.press('Escape')
    await dialog.waitFor({ state: 'detached' })
  }
  const firstSettings = await openStyleSettings()
  assert.equal(await firstSettings.settingsPage.getAttribute('data-current-style'), 'fire',
    'the real Settings dialog exposes the default fire choice')
  assert.equal(await firstSettings.settingsPage.locator('input[type="radio"]').count(), 17,
    'the real Settings dialog renders all seventeen slider styles')
  for (const [style, name] of [
    ['aurora', /极光流线|Aurora flow/], ['pixel', /像素刻度|Pixel scale/],
    ['coral', /珊瑚暖光|Coral warmth/], ['inset', /嵌入凹槽|Inset groove/],
    ['orbit', /轨道环|Orbit ring/], ['glass', /玻璃透镜|Glass lens/],
    ['vinyl', /黑胶唱片|Vinyl record/], ['ink', /水墨朱印|Ink seal/],
    ['tide', /潮汐波光|Ocean tide/], ['origami', /折纸棱光|Origami facets/],
    ['fish', /大肥鱼|Big Fat Fish/], ['whale', /小鲸鱼|Little Whale/],
  ]) {
    const radio = firstSettings.settingsPage.getByRole('radio', { name })
    assert.equal(await radio.count(), 1, `the real Settings dialog exposes the ${style} choice`)
    assert.equal(await radio.isChecked(), false, `${style} starts unselected`)
  }
  assert.equal(await firstSettings.settingsPage.getByRole('radio', { name: /火焰/ }).isChecked(), true,
    'the fire radio reflects the live ConfigForm default')
  assert.equal(await firstSettings.settingsPage.getByRole('radio', { name: /Codex/ }).isChecked(), false,
    'the Codex glow radio is present and initially off')
  {
    // Provisioning settings + diagnostics summary + live facts in the real host.
    const entry = (value) => value.find((item) => item.id === 'ui-effort-slider')?.config
    const settingsPage = firstSettings.settingsPage
    const dialectSelect = settingsPage.locator('[data-effort-setting="defaultDialect"] select')
    assert.equal(await dialectSelect.locator('option').count(), 8,
      'the real Settings page exposes all eight wire dialects')
    const diagnostics = settingsPage.locator('[data-effort-diagnostic-text="true"]')
    const waitDiagnostics = async (needle) => {
      await page.waitForFunction((text) => document.querySelector('[data-effort-diagnostic-text="true"]')?.textContent?.includes(text) === true, needle)
    }
    await waitDiagnostics('滑块样式 (sliderStyle): fire')
    assert.ok((await diagnostics.innerText()).includes('滑块样式 (sliderStyle): fire'),
      'the real Settings page renders a diagnostics summary for the saved configuration')
    const debugSwitch = settingsPage.locator('[data-effort-setting="debugReport"] input[role="switch"]')
    assert.equal(await debugSwitch.isChecked(), false, 'debugReport defaults to off in the real host')
    await debugSwitch.click()
    await waitProfile((value) => entry(value)?.debugReport === true, 'Profile did not persist debugReport=true')
    await waitDiagnostics('诊断报告 (debugReport): 已开启')
    assert.equal(await debugSwitch.isChecked(), true, 'the real switch reflects the accepted debugReport save')
    assert.ok((await diagnostics.innerText()).includes('诊断报告 (debugReport): 已开启'),
      'the diagnostics summary follows the real debugReport save')

    await dialectSelect.selectOption('qwen')
    await waitProfile((value) => entry(value)?.defaultDialect === 'qwen', 'Profile did not persist defaultDialect=qwen')
    await waitDiagnostics('默认线方言 (defaultDialect): qwen')
    assert.ok((await settingsPage.locator('[data-effort-setting="defaultDialect"]').innerText()).includes('enable_thinking'),
      'the real dialect hint follows the saved default dialect')
    assert.ok((await diagnostics.innerText()).includes('默认线方言 (defaultDialect): qwen'),
      'the diagnostics summary follows the real defaultDialect save')

    await settingsPage.getByRole('button', { name: '新增路由覆盖' }).click()
    await settingsPage.getByRole('button', { name: '保存覆盖' }).click()
    await settingsPage.locator('[data-effort-setting="routes"] [role="alert"]').waitFor({ state: 'visible' })
    assert.ok((await settingsPage.locator('[data-effort-setting="routes"]').innerText()).includes('路由名不能为空'),
      'empty route names are rejected in the real Settings page')
    const routeRow = settingsPage.locator('[data-effort-route-row="true"]').first()
    await routeRow.locator('input[type="text"]').fill('live-gateway')
    await routeRow.locator('select').selectOption('deepseek')
    await settingsPage.getByRole('button', { name: '保存覆盖' }).click()
    await waitProfile((value) => entry(value)?.routes?.['live-gateway'] === 'deepseek',
      'Profile did not persist routes.live-gateway=deepseek')
    await waitDiagnostics('路由覆盖 (routes): live-gateway=deepseek')
    assert.ok((await diagnostics.innerText()).includes('路由覆盖 (routes): live-gateway=deepseek'),
      'the diagnostics summary follows the real route override save')
    await settingsPage.locator('[data-effort-route-row="true"] button').click()
    await settingsPage.getByRole('button', { name: '保存覆盖' }).click()
    await waitProfile((value) => {
      const routes = entry(value)?.routes
      return routes === undefined || Object.keys(routes).length === 0
    }, 'Profile did not persist cleared routes')
    await waitDiagnostics('路由覆盖 (routes): （无）')

    const enabledSwitch = settingsPage.locator('[data-effort-setting="enabled"] input[role="switch"]')
    await enabledSwitch.click()
    await waitProfile((value) => entry(value)?.enabled === false, 'Profile did not persist enabled=false')
    await waitDiagnostics('推理供给 (enabled): 已关闭')
    await enabledSwitch.click()
    await waitProfile((value) => entry(value)?.enabled === true, 'Profile did not persist enabled=true')
    await waitDiagnostics('推理供给 (enabled): 已开启')
    assert.ok((await diagnostics.innerText()).includes('推理供给 (enabled): 已开启'),
      'the diagnostics summary follows the real enabled switch')
    await debugSwitch.click()
    await waitProfile((value) => entry(value)?.debugReport === false, 'Profile did not persist debugReport=false')
    await waitDiagnostics('诊断报告 (debugReport): 已关闭')
    await dialectSelect.selectOption('effort')
    await waitProfile((value) => entry(value)?.defaultDialect === 'effort', 'Profile did not persist defaultDialect=effort')
    await waitDiagnostics('默认线方言 (defaultDialect): effort')
    console.log('ok: real Settings page saves enabled, defaultDialect, routes and debugReport and updates diagnostics')
  }
  // DSH web:linux restricts browser bindings to a tiny whitelist (Primary+/,
  // Primary+Shift+,, Primary+Shift+.) and ships no defaults for our commands.
  const isWebLinux = await page.evaluate(() => document.documentElement.dataset.platform === undefined
    && !/mac|win/i.test(navigator.platform))
  let recordedEffort = 'off'
  if (!isWebLinux) {
    // Shortcut catalog shown inside the plugin settings page + real editing through DSH shortcuts.edit.
    const shortcutSection = firstSettings.settingsPage.locator('[data-effort-settings-section="shortcuts"]')
    await shortcutSection.locator('[data-effort-shortcut-row="dsh-effort-slider.open"]').waitFor({ state: 'visible', timeout: 10000 })
    assert.equal(await shortcutSection.locator('[data-effort-shortcut-row]').count(), 5,
      'real Settings page lists all five effort and style shortcuts')
    const styleNextKeys = await shortcutSection.locator('[data-effort-shortcut-keys="dsh-effort-slider.style-next"]').innerText()
    const stylePrevKeys = await shortcutSection.locator('[data-effort-shortcut-keys="dsh-effort-slider.style-prev"]').innerText()
    assert.ok(styleNextKeys.includes('Ctrl') && styleNextKeys.includes('Alt') && styleNextKeys.includes('.') && !styleNextKeys.includes('+ +'),
      `real catalog renders default style-next binding: ${styleNextKeys}`)
    assert.ok(stylePrevKeys.includes('Ctrl') && stylePrevKeys.includes('Alt') && stylePrevKeys.includes('-') && !stylePrevKeys.includes('+ +'),
      `real catalog renders default style-prev binding: ${stylePrevKeys}`)
    await page.waitForFunction(() => {
      const text = document.querySelector('[data-effort-shortcut-keys="dsh-effort-slider.open"]')?.textContent ?? ''
      return text.includes('Ctrl') && text.includes('E')
    }, null, { timeout: 10000 })
    const openShortcutRow = shortcutSection.locator('[data-effort-shortcut-row="dsh-effort-slider.open"]')
    assert.ok((await openShortcutRow.locator('[data-effort-shortcut-keys="dsh-effort-slider.open"]').innerText()).includes('Ctrl'),
      'real shortcut catalog renders the default open binding')
    await openShortcutRow.getByRole('button', { name: /录制快捷键/ }).click()
    await page.waitForFunction(() => (document.querySelector('[data-effort-shortcut-keys="dsh-effort-slider.open"]')?.textContent ?? '').includes('请按下新的组合键'),
      null, { timeout: 5000 })
    await page.keyboard.press('Control+Alt+Shift+K')
    await page.waitForFunction(() => {
      const text = document.querySelector('[data-effort-shortcut-keys="dsh-effort-slider.open"]')?.textContent ?? ''
      const alert = document.querySelector('[data-effort-settings-section="shortcuts"] [role="alert"]')?.textContent ?? ''
      return alert === '' && text.includes('已自定义')
    }, null, { timeout: 10000 })
    console.log('ok: real Settings page records a custom effort shortcut through DSH shortcuts.edit')
  } else {
    // web:linux starts unbound and rejects non-whitelisted combinations before saving.
    const shortcutSection = firstSettings.settingsPage.locator('[data-effort-settings-section="shortcuts"]')
    await shortcutSection.locator('[data-effort-shortcut-row="dsh-effort-slider.open"]').waitFor({ state: 'visible', timeout: 10000 })
    assert.equal(await shortcutSection.locator('[data-effort-shortcut-row]').count(), 5,
      'web:linux Settings page lists all five effort and style shortcuts')
    for (const id of ['dsh-effort-slider.open', 'dsh-effort-slider.effort-up', 'dsh-effort-slider.effort-down', 'dsh-effort-slider.style-next', 'dsh-effort-slider.style-prev']) {
      const text = await shortcutSection.locator(`[data-effort-shortcut-keys="${id}"]`).innerText()
      assert.ok(text.includes('未绑定'), `web:linux ${id} starts unbound by default: ${text}`)
    }
    const openRow = shortcutSection.locator('[data-effort-shortcut-row="dsh-effort-slider.open"]')
    await openRow.getByRole('button', { name: /录制快捷键/ }).click()
    await page.waitForFunction(() => (document.querySelector('[data-effort-shortcut-keys="dsh-effort-slider.open"]')?.textContent ?? '').includes('请按下新的组合键'), null, { timeout: 5000 })
    await page.keyboard.press('Control+Alt+Shift+K')
    await page.waitForFunction(() => (document.querySelector('[data-effort-settings-section="shortcuts"] [role="alert"]')?.textContent ?? '').includes('这个组合键不可用'), null, { timeout: 5000 })
    await page.keyboard.press('Escape')
    await page.waitForFunction(() => document.querySelector('[data-effort-settings-section="shortcuts"] [role="alert"]') === null, null, { timeout: 5000 })
    console.log('ok: web:linux defaults unbound and non-whitelisted recording is rejected')
  }
  {
    // Support footer at the bottom of the settings page: links, version, keyboard focus and narrow width.
    const footer = firstSettings.settingsPage.locator('[data-effort-support-footer="true"]')
    await footer.scrollIntoViewIfNeeded()
    await footer.waitFor({ state: 'visible', timeout: 10000 })
    const links = footer.locator('a')
    assert.equal(await links.count(), 2, 'real settings footer renders Star and Issue links')
    assert.equal(await links.nth(0).getAttribute('href'), 'https://github.com/2768651338/dsh-effort-slider')
    assert.equal(await links.nth(1).getAttribute('href'), 'https://github.com/2768651338/dsh-effort-slider/issues')
    for (let i = 0; i < 2; i++) {
      assert.equal(await links.nth(i).getAttribute('target'), '_blank')
      assert.match((await links.nth(i).getAttribute('rel')) ?? '', /noopener/)
    }
    assert.equal((await footer.locator('span').last().innerText()).trim(), `v${packageManifest.version}`,
      'real settings footer version matches package.json')
    const footerIsLast = await footer.evaluate((element) => element.parentElement?.lastElementChild === element)
    assert.equal(footerIsLast, true, 'support footer sits after every settings section')
    await firstSettings.settingsPage.locator('[data-effort-diagnostics="true"] button').last().focus()
    await page.keyboard.press('Tab')
    const focusedFooterLink = await page.evaluate(() => {
      const active = document.activeElement
      if (!(active instanceof HTMLAnchorElement)) return null
      const style = getComputedStyle(active)
      return { href: active.getAttribute('href'), outlineWidth: style.outlineWidth, outlineStyle: style.outlineStyle }
    })
    assert.equal(focusedFooterLink?.href, 'https://github.com/2768651338/dsh-effort-slider',
      'Tab from the last settings control focuses the footer Star link')
    assert.notEqual(focusedFooterLink?.outlineStyle, 'none', 'keyboard focus shows a visible footer link outline')
    assert.notEqual(focusedFooterLink?.outlineWidth, '0px')
    const lightFooterStyle = await footer.evaluate((element) => {
      const style = getComputedStyle(element)
      const rect = element.getBoundingClientRect()
      const parent = element.parentElement?.getBoundingClientRect()
      return { fontWeight: style.fontWeight, background: style.backgroundColor, insideParent: parent ? rect.left >= parent.left - 1 && rect.right <= parent.right + 1 : false }
    })
    assert.equal(lightFooterStyle.fontWeight, '400', 'light theme footer uses normal font weight')
    assert.equal(lightFooterStyle.insideParent, true, 'footer stays inside the settings page width')
    await page.setViewportSize({ width: 390, height: 844 })
    const narrowFooterBox = await footer.boundingBox()
    assert.ok(narrowFooterBox && narrowFooterBox.x >= 0 && narrowFooterBox.x + narrowFooterBox.width <= 390,
      'footer fits inside a 390px narrow settings viewport')
    await page.setViewportSize({ width: 1280, height: 900 })
    await footer.scrollIntoViewIfNeeded()
    await footer.screenshot({ path: join(runRoot, 'settings-footer-light.png') })
    console.log('ok: real settings footer links, version, keyboard focus and narrow layout pass')
  }
  await page.screenshot({ path: join(runRoot, 'settings-default.png') })
  await page.keyboard.press('Escape')
  await firstSettings.dialog.waitFor({ state: 'detached' })
  const effortConfigOf = (value) => value.find((entry) => entry.id === 'ui-effort-slider')?.config
  if (!isWebLinux) {
    // The custom binding persisted by DSH shortcuts actually drives the command.
    await page.evaluate(() => { if (document.activeElement instanceof HTMLElement) document.activeElement.blur() })
    await page.keyboard.press('Control+Alt+Shift+K')
    const customShortcutPanel = page.locator('[data-effort-panel="true"]')
    await customShortcutPanel.waitFor({ state: 'visible', timeout: 10000 })
    await page.waitForFunction(() => (document.querySelector('[data-effort-slider-toast="true"]')?.textContent ?? '').includes('已打开推理强度面板'),
      null, { timeout: 3000 })
    await page.keyboard.press('Escape')
    await customShortcutPanel.waitFor({ state: 'detached', timeout: 10000 })
    console.log('ok: recorded effort shortcut opens the effort panel in the real host')
    {
      const { dialog: resetShortcutDialog, settingsPage: resetShortcutSettings } = await openStyleSettings()
      const openShortcutRow = resetShortcutSettings.locator('[data-effort-shortcut-row="dsh-effort-slider.open"]')
      await openShortcutRow.getByRole('button', { name: /恢复默认/ }).click()
      await page.waitForFunction(() => {
        const keys = document.querySelector('[data-effort-shortcut-keys="dsh-effort-slider.open"]')?.textContent ?? ''
        return keys.includes('Ctrl') && !keys.includes('已自定义')
      }, null, { timeout: 10000 })
      await page.keyboard.press('Escape')
      await resetShortcutDialog.waitFor({ state: 'detached' })
      console.log('ok: real Settings page restores the default effort shortcut')
    }
    // ---- 使用侧效率：真实宿主快捷键（Control+Alt+E / ] / [ / . / -）与模型档位记忆 ----
    await page.evaluate(() => { if (document.activeElement instanceof HTMLElement) document.activeElement.blur() })
    await page.keyboard.press('Control+Alt+e')
    const shortcutPanel = page.locator('[data-effort-panel="true"]')
    await shortcutPanel.waitFor({ state: 'visible', timeout: 10000 })
    assert.equal(await page.evaluate(() => document.activeElement?.matches('[data-effort-panel="true"] input[type="range"], [data-effort-panel="true"] [role="slider"]') === true), true,
      'real DSH open shortcut opens the effort panel and focuses the slider')
    await page.waitForFunction(() => (document.querySelector('[data-effort-slider-toast="true"]')?.textContent ?? '').includes('已打开推理强度面板'),
      null, { timeout: 3000 })
    await page.screenshot({ path: join(runRoot, 'shortcut-open-panel.png') })
    await page.keyboard.press('Control+Alt+e')
    await shortcutPanel.waitFor({ state: 'detached', timeout: 10000 })
    await page.waitForFunction(() => (document.querySelector('[data-effort-slider-toast="true"]')?.textContent ?? '').includes('已收起推理强度面板'),
      null, { timeout: 3000 })
    console.log('ok: real DSH shortcut opens and closes the effort panel with keyboard focus on the slider')
    await page.evaluate(() => { if (document.activeElement instanceof HTMLElement) document.activeElement.blur() })
    await page.keyboard.press('Control+Alt+]')
    await page.waitForFunction(() => (document.querySelector('[data-effort-slider-toast="true"]')?.textContent ?? '').includes('已升一档：Low'),
      null, { timeout: 3000 })
    await waitProfile((value) => defaultOf(value).reasoningEffort === 'low', 'effort-up shortcut did not persist low')
    const upMemory = await waitProfile((value) => effortConfigOf(value)?.rememberedEfforts?.['release-deepseek']?.['deepseek-chat'] === 'low',
      'effort-up shortcut did not remember low')
    assert.equal(effortConfigOf(upMemory)?.rememberedEfforts?.['release-deepseek']?.['deepseek-chat'], 'low')
    await page.keyboard.press('Control+Alt+[')
    await page.waitForFunction(() => (document.querySelector('[data-effort-slider-toast="true"]')?.textContent ?? '').includes('已降一档：OFF'),
      null, { timeout: 3000 })
    await waitProfile((value) => defaultOf(value).reasoningEffort === 'off', 'effort-down shortcut did not persist off')
    await waitProfile((value) => effortConfigOf(value)?.rememberedEfforts?.['release-deepseek']?.['deepseek-chat'] === 'off',
      'effort-down shortcut did not remember off')
    recordedEffort = 'off'
    console.log('ok: real DSH shortcuts step effort up/down through directory.select and persist model memory')
    {
      // Real style switching via Control+Alt+. / Control+Alt+-: fire -> claude -> native -> (prev in native) claude -> fire.
      await waitForSliderStyle('fire', 'style shortcut test expects initial fire style')
      const blurActive = () => page.evaluate(() => { if (document.activeElement instanceof HTMLElement) document.activeElement.blur() })
      await blurActive()
      await page.keyboard.press('Control+Alt+.')
      await waitProfile((value) => effortConfigOf(value)?.sliderStyle === 'claude', 'style-next shortcut did not persist sliderStyle=claude')
      await waitForSliderStyle('claude', 'style-next shortcut did not reach the live client style ref')
      await page.waitForFunction(() => (document.querySelector('[data-effort-slider-toast="true"]')?.textContent ?? '').includes('已切换滑块样式：矩阵滑块'),
        null, { timeout: 5000 })
      await page.keyboard.press('Control+Alt+.')
      await waitProfile((value) => effortConfigOf(value)?.sliderStyle === 'native', 'style-next shortcut did not persist sliderStyle=native')
      await waitForSliderStyle('native', 'style-next shortcut did not apply native style to the client')
      // In native mode the style shortcut must still fire so the user can switch back to a custom style.
      await blurActive()
      await page.keyboard.press('Control+Alt+-')
      await waitProfile((value) => effortConfigOf(value)?.sliderStyle === 'claude', 'style-prev shortcut in native mode did not restore claude')
      await waitForSliderStyle('claude', 'style-prev shortcut in native mode did not update the client style')
      await blurActive()
      await page.keyboard.press('Control+Alt+-')
      await waitProfile((value) => effortConfigOf(value)?.sliderStyle === 'fire', 'style-prev shortcut did not return to sliderStyle=fire')
      await waitForSliderStyle('fire', 'style-prev shortcut did not restore fire on the live client')
      await page.waitForFunction(() => (document.querySelector('[data-effort-slider-toast="true"]')?.textContent ?? '').includes('已切换滑块样式：火焰滑块'),
        null, { timeout: 5000 })
      console.log('ok: real DSH shortcuts cycle slider style forward/backward, persist to profile and switch out of native')
    }
  } else {
    // Record whitelisted bindings (Primary+Shift+Comma / Primary+Shift+Period) and exercise them for real.
    {
      const { dialog, settingsPage } = await openStyleSettings()
      for (const [id, combo] of [['dsh-effort-slider.open', 'Control+Shift+,'], ['dsh-effort-slider.effort-up', 'Control+Shift+.']]) {
        const row = settingsPage.locator(`[data-effort-shortcut-row="${id}"]`)
        await row.getByRole('button', { name: /录制快捷键/ }).click()
        await page.waitForFunction((keyId) => (document.querySelector(`[data-effort-shortcut-keys="${keyId}"]`)?.textContent ?? '').includes('请按下新的组合键'), id, { timeout: 5000 })
        await page.keyboard.press(combo)
        await page.waitForFunction((keyId) => {
          const text = document.querySelector(`[data-effort-shortcut-keys="${keyId}"]`)?.textContent ?? ''
          const alert = document.querySelector('[data-effort-settings-section="shortcuts"] [role="alert"]')?.textContent ?? ''
          return alert === '' && text.includes('已自定义')
        }, id, { timeout: 10000 })
      }
      await page.keyboard.press('Escape')
      await dialog.waitFor({ state: 'detached' })
    }
    await page.evaluate(() => { if (document.activeElement instanceof HTMLElement) document.activeElement.blur() })
    await page.keyboard.press('Control+Shift+,')
    const panel = page.locator('[data-effort-panel="true"]')
    await panel.waitFor({ state: 'visible', timeout: 10000 })
    await page.keyboard.press('Escape')
    await panel.waitFor({ state: 'detached', timeout: 10000 })
    await page.evaluate(() => { if (document.activeElement instanceof HTMLElement) document.activeElement.blur() })
    await page.keyboard.press('Control+Shift+.')
    await page.waitForFunction(() => (document.querySelector('[data-effort-slider-toast="true"]')?.textContent ?? '').includes('已升一档：Low'), null, { timeout: 5000 })
    await waitProfile((value) => defaultOf(value).reasoningEffort === 'low', 'web:linux whitelisted effort-up did not persist low')
    await waitProfile((value) => effortConfigOf(value)?.rememberedEfforts?.['release-deepseek']?.['deepseek-chat'] === 'low', 'web:linux effort-up did not remember low')
    recordedEffort = 'low'
    console.log('ok: web:linux recorded whitelisted shortcuts open the panel and step effort with memory')
    {
      const { dialog, settingsPage } = await openStyleSettings()
      for (const id of ['dsh-effort-slider.open', 'dsh-effort-slider.effort-up']) {
        const row = settingsPage.locator(`[data-effort-shortcut-row="${id}"]`)
        await row.getByRole('button', { name: /恢复默认/ }).click()
        await page.waitForFunction((keyId) => {
          const text = document.querySelector(`[data-effort-shortcut-keys="${keyId}"]`)?.textContent ?? ''
          return text.includes('未绑定') && !text.includes('已自定义')
        }, id, { timeout: 10000 })
      }
      await page.keyboard.press('Escape')
      await dialog.waitFor({ state: 'detached' })
      console.log('ok: web:linux reset restores unbound defaults')
    }
  }
  {
    const { dialog: memoryDialog, settingsPage: memorySettings } = await openStyleSettings()
    const memoryRow = memorySettings.locator('[data-effort-memory-row="true"]').first()
    await memoryRow.waitFor({ state: 'visible', timeout: 10000 })
    await page.waitForFunction((effort) => [...document.querySelectorAll('[data-effort-memory-row="true"]')].some((row) => {
      const text = row.textContent ?? ''
      return text.includes('release-deepseek') && text.includes('deepseek-chat') && text.includes(effort)
    }), recordedEffort, { timeout: 10000 })
    const memoryRowText = await memoryRow.innerText()
    assert.ok(memoryRowText.includes('release-deepseek') && memoryRowText.includes('deepseek-chat') && memoryRowText.includes(recordedEffort),
      `real Settings page lists the remembered model effort: ${memoryRowText}`)
    await memoryRow.locator('button').click()
    await waitProfile((value) => {
      const remembered = effortConfigOf(value)?.rememberedEfforts
      return remembered === undefined || Object.keys(remembered).length === 0
        || Object.keys(remembered['release-deepseek'] ?? {}).length === 0
    }, 'removing the remembered model effort did not persist')
    await page.waitForFunction(() => document.querySelectorAll('[data-effort-memory-row="true"]').length === 0)
    await page.keyboard.press('Escape')
    await memoryDialog.waitFor({ state: 'detached' })
    console.log('ok: real Settings page lists and removes remembered model effort')
  }
  // Exercise the actual settings write path first: default fire -> Claude.
  await styleConfig('claude')
  console.log('ok: a visible Settings section opens and saves the Claude slider style')
  const modelTrigger = page.getByRole('button', { name: /(?:选择模型，当前|Select model, current) DeepSeek Chat/ })
  await modelTrigger.click({ timeout: 60000 })
  assert.ok((await stat(join(documentsDirectory, 'deepseek-harness', 'default-workspace'))).isDirectory(),
    'DSH creates its real workspace inside the isolated run directory')
  await page.getByRole('menuitem', { name: /^(推理等级|Effort)/ }).click()
  const panel = page.locator('[data-effort-panel="true"]')
  await panel.waitFor({ state: 'visible' })
  assert.equal(await panel.getAttribute('data-slider-style'), 'claude', 'persisted isolated config selects Claude style')
  assert.equal(await panel.locator('[data-effort-knob="true"]').count(), 1, 'Claude knob is present in the real client')
  assert.equal(await panel.locator('canvas').count(), 0, 'Claude style does not mount the fire canvas')
  assert.equal(await page.locator('body').evaluate((body) => body.hasAttribute('data-ds-dark-theme')), false,
    'light theme is active for the initial Claude slider visual check')
  const lightPanelBackground = await panel.locator('[data-effort-surface="true"]').evaluate((element) => getComputedStyle(element).backgroundColor)
  assert.notEqual(lightPanelBackground, 'rgba(0, 0, 0, 0)', 'Claude panel uses the host light theme surface')
  const slider = panel.locator('input[type="range"]')
  const readySlider = panel.locator('input[type="range"]:enabled')
  await readySlider.waitFor({ state: 'visible' })
  assert.equal(await slider.isEnabled(), true)
  await watchFlicker()
  await slider.press('End')
  await waitProfile((value) => defaultOf(value).reasoningEffort === 'max', 'Real session.selectModel did not persist max')
  assert.equal(await panel.isVisible(), true, 'native input focus must keep the official menu open')
  const matrixCanvas = panel.locator('[data-effort-matrix="true"] canvas')
  await matrixCanvas.waitFor({ state: 'visible' })
  await page.waitForTimeout(250)
  const matrixPixels = await matrixCanvas.evaluate((canvas) => {
    const context = canvas.getContext('2d')
    const matrix = canvas.parentElement
    const panelRoot = canvas.closest('[data-effort-panel]')
    if (context === null || canvas.width === 0 || canvas.height === 0) {
      return {
        width: canvas.width, height: canvas.height, lit: 0, colours: 0,
        matrixColor: matrix === null ? null : getComputedStyle(matrix).color,
        canvasColor: getComputedStyle(canvas).color,
        panelState: panelRoot?.outerHTML.slice(0, 600) ?? null,
        hidden: document.hidden,
        reducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches,
      }
    }
    const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data
    let lit = 0
    const colours = new Set()
    for (let offset = 0; offset < pixels.length; offset += 4) {
      if (pixels[offset + 3] <= 16) continue
      lit += 1
      colours.add(`${pixels[offset]},${pixels[offset + 1]},${pixels[offset + 2]}`)
    }
    return {
      width: canvas.width, height: canvas.height, lit, colours: colours.size,
      matrixColor: matrix === null ? null : getComputedStyle(matrix).color,
      canvasColor: getComputedStyle(canvas).color,
      panelState: panelRoot?.outerHTML.slice(0, 600) ?? null,
      hidden: document.hidden,
      reducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches,
    }
  })
  assert.ok(matrixPixels.width > 0 && matrixPixels.height > 0 && matrixPixels.lit > 100,
    `Claude apex matrix must paint visible pixels: ${JSON.stringify(matrixPixels)}`)
  assert.ok(matrixPixels.colours > 1, `Claude matrix animation must mix theme shades: ${JSON.stringify(matrixPixels)}`)
  console.log(`ok: Claude apex matrix paints animated theme pixels (${JSON.stringify(matrixPixels)})`)
  const matrixHost = panel.locator('[data-effort-matrix="true"]')
  const lightMatrixColor = await matrixHost.evaluate((element) => getComputedStyle(element).color)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.locator('body').evaluate((body) => body.setAttribute('data-ds-dark-theme', 'true'))
  await page.waitForFunction((oldColor) => {
    const element = document.querySelector('[data-effort-matrix="true"]')
    return element !== null && getComputedStyle(element).color !== oldColor
  }, lightMatrixColor)
  const darkMatrixColor = await matrixHost.evaluate((element) => getComputedStyle(element).color)
  assert.notEqual(darkMatrixColor, lightMatrixColor,
    'static reduced-motion matrix redraws when DSH dark-theme attribute changes')
  await page.locator('body').evaluate((body) => body.removeAttribute('data-ds-dark-theme'))
  await page.waitForFunction((oldColor) => {
    const element = document.querySelector('[data-effort-matrix="true"]')
    return element !== null && getComputedStyle(element).color === oldColor
  }, lightMatrixColor)
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  console.log('ok: reduced-motion apex matrix redraws when DSH switches themes without reload')
  await panel.evaluate((element) => { element.style.minWidth = '320px' })
  await page.waitForFunction(() => {
    const element = document.querySelector('[data-effort-panel="true"]')
    const anchor = [...document.querySelectorAll('[role="menuitem"]')]
      .find((entry) => entry.textContent?.startsWith('推理等级'))
    if (element === null || anchor === undefined) return false
    const bounds = element.getBoundingClientRect()
    const anchorBounds = anchor.getBoundingClientRect()
    // ResizeObserver repositions the host on a later frame; wait for both the
    // new width and the completed anchor-aligned placement, not just the CSS.
    return bounds.width >= 319 && Math.abs(bounds.right - anchorBounds.right) <= 2
  })
  const widePanelBounds = await panel.boundingBox()
  const effortAnchorBounds = await page.getByRole('menuitem', { name: /^推理等级 Max/ }).boundingBox()
  assert.ok(widePanelBounds && effortAnchorBounds, 'the expanded Claude panel and Effort anchor remain measurable')
  assert.ok(widePanelBounds.x >= 0 && widePanelBounds.x + widePanelBounds.width <= 1280,
    'a 320px Claude panel remains inside the desktop viewport')
  assert.ok(Math.abs(widePanelBounds.x + widePanelBounds.width - (effortAnchorBounds.x + effortAnchorBounds.width)) <= 2,
    `the expanded panel right edge stays aligned with the menu anchor: ${JSON.stringify({ panel: widePanelBounds, anchor: effortAnchorBounds })}`)
  await panel.evaluate((element) => { element.style.minWidth = '' })
  await page.waitForFunction(() => {
    const element = document.querySelector('[data-effort-panel="true"]')
    const anchor = [...document.querySelectorAll('[role="menuitem"]')]
      .find((entry) => entry.textContent?.startsWith('推理等级'))
    if (element === null || anchor === undefined) return false
    const bounds = element.getBoundingClientRect()
    return bounds.width < 319
      && Math.abs(bounds.right - anchor.getBoundingClientRect().right) <= 2
  })
  console.log('ok: 320px Claude panel tracks its anchor without viewport overflow')
  assert.equal(defaultOf(await profile()).model, 'deepseek-chat')
  assert.equal(defaultOf(await profile()).provider, 'release-deepseek')
  await readySlider.waitFor({ state: 'visible' })
  assert.equal(Number(await slider.inputValue()), 100, 'directory refresh restores the selected max level')
  await expectNoFlicker('keyboard End')
  await slider.evaluate((input) => {
    const trace = []
    window.__effortPointerTrace = trace
    const record = (event) => trace.push({
      event, time: performance.now(), value: input.value,
      disabled: input.disabled, connected: input.isConnected,
    })
    for (const name of ['pointerdown', 'pointermove', 'pointerup', 'pointercancel', 'input', 'change', 'blur']) {
      input.addEventListener(name, () => record(name), true)
    }
    new MutationObserver(() => record('disabled-attribute')).observe(input, { attributes: true, attributeFilter: ['disabled'] })
    record('start')
  })
  let sliderBounds = await slider.boundingBox()
  assert.ok(sliderBounds, 'slider has visible bounds')
  await page.mouse.move(sliderBounds.x + sliderBounds.width - 14, sliderBounds.y + sliderBounds.height / 2)
  await page.mouse.down()
  await page.mouse.move(sliderBounds.x + 14, sliderBounds.y + sliderBounds.height / 2, { steps: 20 })
  console.log('mouse drag to off: displayed input', await slider.inputValue())
  await page.mouse.up()
  await waitProfile((value) => defaultOf(value).reasoningEffort === 'off', 'Mouse drag did not persist off')
  await readySlider.waitFor({ state: 'visible' })
  assert.equal(Number(await slider.inputValue()), 0)
  await expectNoFlicker('drag release to Off')
  sliderBounds = await slider.boundingBox()
  assert.ok(sliderBounds, 'slider remains visible after off')
  await page.mouse.move(sliderBounds.x + 14, sliderBounds.y + sliderBounds.height / 2)
  await page.mouse.down()
  await page.mouse.move(sliderBounds.x + sliderBounds.width - 14, sliderBounds.y + sliderBounds.height / 2, { steps: 20 })
  console.log('mouse drag to max: displayed input', await slider.inputValue())
  await page.mouse.up()
  await waitProfile((value) => defaultOf(value).reasoningEffort === 'max', 'Mouse drag did not persist max')
   await readySlider.waitFor({ state: 'visible' })
   assert.equal(Number(await slider.inputValue()), 100)
   await expectNoFlicker('drag release to MAX')
   // Release after leaving the track. Native range capture should keep the
   // gesture alive and commit the clamped OFF value instead of leaving the
   // custom knob in a dragging state.
   sliderBounds = await slider.boundingBox()
   assert.ok(sliderBounds, 'slider remains visible for an out-of-bounds drag')
   await page.mouse.move(sliderBounds.x + sliderBounds.width - 14, sliderBounds.y + sliderBounds.height / 2)
   await page.mouse.down()
   await page.mouse.move(Math.max(1, sliderBounds.x - 90), sliderBounds.y + sliderBounds.height / 2, { steps: 24 })
   await page.mouse.up()
   await waitProfile((value) => defaultOf(value).reasoningEffort === 'off',
     'Out-of-bounds mouse drag did not commit the clamped off level')
   await readySlider.waitFor({ state: 'visible' })
   assert.equal(Number(await slider.inputValue()), 0, 'out-of-bounds drag clamps to off')
   await expectNoFlicker('out-of-bounds drag release')
   // Restore MAX so the later reload check still proves the persisted value
   // survives a full DSH restart after the out-of-bounds gesture.
   sliderBounds = await slider.boundingBox()
   assert.ok(sliderBounds, 'slider remains visible after an out-of-bounds release')
   await page.mouse.move(sliderBounds.x + 14, sliderBounds.y + sliderBounds.height / 2)
   await page.mouse.down()
   await page.mouse.move(sliderBounds.x + sliderBounds.width - 14, sliderBounds.y + sliderBounds.height / 2, { steps: 24 })
   await page.mouse.up()
   await waitProfile((value) => defaultOf(value).reasoningEffort === 'max',
     'Restoring max after the out-of-bounds drag did not persist')
   await readySlider.waitFor({ state: 'visible' })
   assert.equal(Number(await slider.inputValue()), 100, 'restored max is visible before reload')
   await expectNoFlicker('restore MAX after out-of-bounds drag')
   await writeFile(join(runRoot, 'pointer-trace.json'), JSON.stringify(
     await page.evaluate(() => window.__effortPointerTrace ?? []), null, 2), 'utf8')
  await page.mouse.click(10, 10)
  await panel.waitFor({ state: 'detached' })
  await modelTrigger.click()
  await page.getByRole('menuitem', { name: /^(推理等级|Effort)/ }).click()
  await readySlider.waitFor({ state: 'visible' })
  await watchFlicker()
  console.log('ok: outside click closes the panel')
  console.log('ok: real mouse drag persists off and max')
  const triggerSpans = await modelTrigger.evaluate((trigger) => [...trigger.children]
    .filter((child) => child.tagName === 'SPAN')
    .map((child) => ({ text: (child.textContent ?? '').trim(), color: child.style.color })))
  const modelLabel = triggerSpans.find((span) => span.text === 'DeepSeek Chat')
  const effortCaption = triggerSpans.find((span) => span.text !== '' && span !== modelLabel)
  assert.ok(modelLabel !== undefined && effortCaption !== undefined, 'trigger exposes model label and effort caption spans')
  assert.equal(modelLabel.color, '', 'model label keeps its own styling')
  assert.notEqual(effortCaption.color, '', 'effort caption is colored')
  // The compact Claude card intentionally has no fire-only troubleshooting
  // button. Move focus away from its native range instead, which exercises
  // the same commit/focus handoff without assuming the old header DOM.
  await slider.focus()
  await page.keyboard.press('Tab')
  // Moving focus from the slider commits its value once more. Wait for that
  // real directory refresh before recording the completed panel state.
  await readySlider.waitFor({ state: 'visible' })
   assert.ok(await panel.locator('[data-effort-surface="true"] [aria-label]').count() >= 1,
     'Claude card exposes a visible accessible current-value label after focus handoff')
  await expectNoFlicker('Claude slider focus handoff')
  await page.screenshot({ path: join(runRoot, 'desktop.png') })
  console.log('ok: real DSH UI loads the scoped plugin and keyboard selection persists without changing the model')

   await slider.press('Escape')
   await panel.waitFor({ state: 'detached' })
   const themeDialog = await openSettingsDialog()
   const darkThemeButton = themeDialog.getByRole('button', { name: /^(深色|Dark)$/ })
   await darkThemeButton.waitFor({ state: 'visible' })
   await darkThemeButton.click()
   await page.waitForFunction(() => document.body.hasAttribute('data-ds-dark-theme'))
   await waitProfile((value) => value.find((entry) => entry.id === 'ui-theme')?.config.preference === 'dark',
     'Dark theme preference did not persist through the real Appearance setting')
   await page.keyboard.press('Escape')
   await themeDialog.waitFor({ state: 'detached' })
   await page.reload({ waitUntil: 'domcontentloaded' })
  await modelTrigger.click({ timeout: 60000 })
  await page.getByRole('menuitem', { name: /^(推理等级|Effort)/ }).click()
  await panel.waitFor({ state: 'visible' })
  await readySlider.waitFor({ state: 'visible' })
  assert.equal(await panel.getAttribute('data-slider-style'), 'claude', 'the persisted Claude style survives a full DSH reload')
  assert.equal(await panel.locator('[data-effort-knob="true"]').count(), 1)
  assert.equal(Number(await slider.inputValue()), 100, 'reloading the real app retains max')
   const hostDarkTheme = await page.locator('body').evaluate((body) => body.hasAttribute('data-ds-dark-theme'))
   const darkPanelBackground = await panel.locator('[data-effort-surface="true"]').evaluate((element) => getComputedStyle(element).backgroundColor)
   assert.equal(hostDarkTheme, true, 'DSH host preference selects its real dark palette after reload')
   assert.notEqual(darkPanelBackground, lightPanelBackground, 'Claude panel surface follows DSH light and dark aliases')
   await page.screenshot({ path: join(runRoot, 'dark-theme.png') })
   console.log('ok: Claude slider follows persisted DSH light and dark themes')
  await watchFlicker()
  await page.setViewportSize({ width: 390, height: 844 })
  await slider.press('Home')
  await waitProfile((value) => defaultOf(value).reasoningEffort === 'off', 'Real session.selectModel did not persist off')
  await readySlider.waitFor({ state: 'visible' })
  assert.equal(Number(await slider.inputValue()), 0, 'directory refresh restores the selected off level')
   await expectNoFlicker('narrow-viewport keyboard Home')
   const bounds = await panel.boundingBox()
   assert.ok(bounds.x >= 0 && bounds.x + bounds.width <= 390, 'panel stays inside a narrow viewport')
   await page.screenshot({ path: join(runRoot, 'mobile.png') })
   await page.setViewportSize({ width: 250, height: 844 })
   await page.waitForFunction(() => {
     const element = document.querySelector('[data-effort-panel="true"]')
     if (!(element instanceof HTMLElement)) return false
     const rect = element.getBoundingClientRect()
     return rect.width <= window.innerWidth - 16 && rect.right <= window.innerWidth
   }, undefined, { timeout: 5000 })
   const ultraNarrowBounds = await panel.boundingBox()
   assert.ok(ultraNarrowBounds && ultraNarrowBounds.x >= 0 && ultraNarrowBounds.x + ultraNarrowBounds.width <= 250,
    'panel shrinks to stay inside a sub-296px viewport')
  await page.screenshot({ path: join(runRoot, 'ultra-narrow.png') })
  await slider.press('Escape')
  await panel.waitFor({ state: 'detached' })
  assert.equal(await page.evaluate(() => document.activeElement?.getAttribute('role')), 'menuitem',
    'Escape returns keyboard focus to the native Effort menu row')
  console.log('ok: selection survives reload; narrow viewport and Escape work in the real app')
  await page.setViewportSize({ width: 1280, height: 900 })

  // ── Ripple matrix: persisted setting, real pointer click, and drag-to-MAX ──
  // The overlay lives in an open shadow root so host CSS cannot rewrite the
  // keyframes. Sample the live Web Animations instead of trusting class names.
  const rippleFx = () => page.evaluate(() => {
    const host = document.querySelector('[data-effort-ripple="true"]')
    const stage = host?.shadowRoot?.querySelector('.stage')
    if (!host || !stage) return null
    const animated = [...host.shadowRoot.querySelectorAll('.halo, .halo2, .spark, .beam, .beam2, .wash')]
      .filter((element) => element.getAnimations().length > 0).length
    const opacity = (selector) => Number.parseFloat(getComputedStyle(host.shadowRoot.querySelector(selector)).opacity)
    return {
      tier: host.getAttribute('data-effort-fx'),
      play: stage.getAttribute('data-play'),
      animated,
      sparks: host.shadowRoot.querySelectorAll('.spark').length,
      washOpacity: opacity('.wash'),
      beamOpacity: opacity('.beam'),
      haloOpacity: opacity('.halo'),
    }
  })
  const rippleWaitForPlay = (tier = 'any') => page.waitForFunction((expected) => {
    const host = document.querySelector('[data-effort-ripple="true"]')
    const stage = host?.shadowRoot?.querySelector('.stage')
    const play = stage?.getAttribute('data-play')
    if (!host || !stage || !play || play !== host.getAttribute('data-effort-fx')
      || (expected !== 'any' && expected !== play)) return false
    // Capture the transient animation state in the same frame that observes
    // it. Waiting for a host persistence round-trip first can outlive the burst.
    const animated = [...host.shadowRoot.querySelectorAll('.halo, .halo2, .spark, .beam, .beam2, .wash')]
      .filter((element) => element.getAnimations().length > 0).length
    const opacity = (selector) => Number.parseFloat(getComputedStyle(host.shadowRoot.querySelector(selector)).opacity)
    return {
      tier: host.getAttribute('data-effort-fx'),
      play,
      animated,
      sparks: host.shadowRoot.querySelectorAll('.spark').length,
      washOpacity: opacity('.wash'),
      beamOpacity: opacity('.beam'),
      haloOpacity: opacity('.halo'),
    }
  }, tier, { timeout: 1500 })
  const rippleWaitForClear = () => page.waitForFunction(() => {
    const host = document.querySelector('[data-effort-ripple="true"]')
    const stage = host?.shadowRoot?.querySelector('.stage')
    return host !== null && !host.hasAttribute('data-effort-fx') && stage?.getAttribute('data-play') === null
  }, undefined, { timeout: 2500 })
  const rippleMatrix = () => page.evaluate(() => {
    const canvas = document.querySelector('[data-effort-matrix="true"] canvas')
    const context = canvas?.getContext('2d')
    if (!canvas || !context || canvas.width === 0 || canvas.height === 0) return null
    const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data
    let lit = 0
    let coral = 0
    let ramp = 0
    let opaque = 0
    let hash = 2166136261
    const colours = new Set()
    const channels = (value) => value.match(/[\d.]+/g)?.slice(0, 3).map(Number) ?? null
    const accent = channels(getComputedStyle(document.querySelector('[data-effort-matrix="true"]')).color)
    const flash = channels(getComputedStyle(canvas).color)
    for (let offset = 0; offset < pixels.length; offset += 4) {
      if (pixels[offset + 3] > 16) {
        lit += 1
        colours.add(`${pixels[offset]},${pixels[offset + 1]},${pixels[offset + 2]}`)
        // Ignore near-transparent edge rounding; the opaque/interior pixels
        // must remain coral, not just be a multicolour grayscale animation.
        if (pixels[offset + 3] >= 128 && pixels[offset] > pixels[offset + 1] + 30
          && pixels[offset + 1] > pixels[offset + 2] + 12) {
          coral += 1
          opaque += 1
          if (accent?.length === 3 && flash?.length === 3) {
            const delta = flash.map((channel, index) => channel - accent[index])
            const lengthSquared = delta.reduce((sum, channel) => sum + channel * channel, 0)
            const share = pixels.slice(offset, offset + 3).reduce((sum, channel, index) =>
              sum + (channel - accent[index]) * delta[index], 0) / lengthSquared
            const errorSquared = pixels.slice(offset, offset + 3).reduce((sum, channel, index) =>
              sum + (channel - (accent[index] + delta[index] * share)) ** 2, 0)
            if (share >= -0.02 && share <= 1.02 && errorSquared <= 12) ramp += 1
          }
        }
      }
      hash ^= pixels[offset] ^ pixels[offset + 1] << 8 ^ pixels[offset + 2] << 16 ^ pixels[offset + 3] << 24
      hash = Math.imul(hash, 16777619) >>> 0
    }
    return { width: canvas.width, height: canvas.height, lit, coral, ramp, opaque, colours: colours.size, hash }
  })
  const rippleWaitForPaint = () => page.waitForFunction(() => {
    const canvas = document.querySelector('[data-effort-matrix="true"] canvas')
    const context = canvas?.getContext('2d')
    if (!canvas || !context || canvas.width === 0 || canvas.height === 0) return false
    const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data
    const area = canvas.width * canvas.height
    let lit = 0
    let coral = 0
    const colours = new Set()
    for (let offset = 0; offset < pixels.length; offset += 4) {
      if (pixels[offset + 3] > 16) {
        lit += 1
        colours.add(`${pixels[offset]},${pixels[offset + 1]},${pixels[offset + 2]}`)
        if (pixels[offset + 3] >= 128 && pixels[offset] > pixels[offset + 1] + 30
          && pixels[offset + 1] > pixels[offset + 2] + 12) coral += 1
      }
    }
    // After a real app reload the canvas can exist while the staggered field
    // has only painted its first few cells. Wait for the actual colored field,
    // not merely any non-transparent pixels, before palette/frame assertions.
    return lit > area * 0.05 && coral > Math.max(40, area * 0.02) && colours.size > 16
  }, undefined, { timeout: 5000 })
  const readRipplePalette = () => page.evaluate(() => {
    const panel = document.querySelector('[data-effort-panel="true"]')
    const surface = panel?.querySelector('[data-effort-surface="true"]')
    const label = panel?.querySelector('[data-effort-label="true"]')
    const value = panel?.querySelector('[data-effort-value="true"]')
    const ends = panel?.querySelector('[data-effort-ends="true"]')
    const groove = panel?.querySelector('[data-effort-groove="true"]')
    const knob = panel?.querySelector('[data-effort-knob="true"]')
    const matrix = panel?.querySelector('[data-effort-matrix="true"]')
    const canvas = matrix?.querySelector('canvas')
    if (!panel || !surface || !label || !value || !ends || !groove || !knob) return null
    // Computed color-mix values may serialize as color(srgb ...), not rgb(...).
    // Read one opaque swatch through Canvas to compare actual sRGB channels.
    const swatch = document.createElement('canvas')
    swatch.width = swatch.height = 1
    const context = swatch.getContext('2d')
    const rgb = (color) => {
      context.clearRect(0, 0, 1, 1)
      context.fillStyle = color
      context.fillRect(0, 0, 1, 1)
      const [r, g, b] = context.getImageData(0, 0, 1, 1).data
      return `rgb(${r}, ${g}, ${b})`
    }
    return {
      isDark: document.body.hasAttribute('data-ds-dark-theme'),
      surface: getComputedStyle(surface).backgroundColor,
      border: getComputedStyle(surface).borderTopColor,
      label: getComputedStyle(label).color,
      value: getComputedStyle(value).color,
      ends: getComputedStyle(ends).color,
      groove: getComputedStyle(groove).backgroundColor,
      knob: rgb(getComputedStyle(knob).backgroundColor),
      matrix: matrix ? getComputedStyle(matrix).color : null,
      flash: canvas ? getComputedStyle(canvas).color : null,
    }
  })

  await styleConfig('ripple')
  const rippleStyle = await waitProfile((value) => value.find((entry) => entry.id === 'ui-effort-slider').config.sliderStyle === 'ripple',
    'Profile did not persist sliderStyle=ripple')
  assert.equal(rippleStyle.find((entry) => entry.id === 'ui-effort-slider').config.sliderStyle, 'ripple')
  const { dialog: rippleSettingsDialog, settingsPage: rippleSettingsPage } = await openStyleSettings()
  const darkPreviewAccent = await rippleSettingsPage.locator('[data-effort-style-option="ripple"] [aria-hidden="true"]')
    .evaluate((preview) => getComputedStyle(preview).getPropertyValue('--preview-ripple-accent').trim())
  assert.equal(darkPreviewAccent, '#e29075', 'Ripple settings preview uses the fixed Claude coral accent in dark theme')
  {
    const darkFooter = rippleSettingsPage.locator('[data-effort-support-footer="true"]')
    await darkFooter.scrollIntoViewIfNeeded()
    const darkFooterWeight = await darkFooter.evaluate((element) => getComputedStyle(element).fontWeight)
    assert.equal(darkFooterWeight, '360', 'dark theme footer applies the 360 dark font-weight compensation')
    await darkFooter.screenshot({ path: join(runRoot, 'settings-footer-dark.png') })
  }
  await page.keyboard.press('Escape')
  await rippleSettingsDialog.waitFor({ state: 'detached' })
  const rootMenu = page.getByRole('menuitem', { name: /^(推理等级|Effort)/ })
  if (!await rootMenu.isVisible().catch(() => false)) await modelTrigger.click({ timeout: 60000 })
  await rootMenu.click()
  await panel.waitFor({ state: 'visible' })
  await readySlider.waitFor({ state: 'visible' })
  assert.equal(await panel.getAttribute('data-slider-style'), 'ripple', 'the live client mounts the persisted Ripple matrix style')
  assert.equal(await panel.locator('[data-effort-matrix="true"]').count(), 0, 'a non-MAX ripple tier does not mount the apex canvas')
  assert.equal(await panel.locator('[data-effort-ripple="true"]').count(), 1, 'Ripple matrix mounts its isolated animation host')
  assert.ok(await page.locator('[data-effort-ripple="true"]').evaluate((host) => host.shadowRoot !== null),
    'ripple animation host exposes its open shadow root')
  assert.equal(Number(await slider.inputValue()), 0, 'ripple style opens with the persisted off state')
  assert.equal((await readRipplePalette()).surface, 'rgb(35, 35, 35)', 'Ripple card uses the sampled charcoal surface in dark theme')
  assert.equal((await readRipplePalette()).groove, 'rgb(52, 52, 52)', 'Ripple groove uses the sampled dark neutral')
  assert.equal((await readRipplePalette()).label, 'rgb(190, 182, 184)', 'Ripple label uses its local light-on-dark ink')
  await page.screenshot({ path: join(runRoot, 'ripple-rest.png') })

  // Click a new middle rung. This is a real mouse press/release, not a
  // synthetic input event, and the selected effort must reach the profile.
  let rippleBounds = await slider.boundingBox()
  assert.ok(rippleBounds, 'ripple track has visible bounds for a real click')
  await page.mouse.click(rippleBounds.x + rippleBounds.width * 0.48, rippleBounds.y + rippleBounds.height / 2)
  await rippleWaitForPlay()
  await page.waitForFunction(() => {
    const host = document.querySelector('[data-effort-ripple="true"]')
    const wash = host?.shadowRoot?.querySelector('.wash')
    const halo = host?.shadowRoot?.querySelector('.halo')
    return wash && halo && Number.parseFloat(getComputedStyle(wash).opacity) > 0.25
      && Number.parseFloat(getComputedStyle(halo).opacity) > 0.25
  }, undefined, { timeout: 500 })
  const clickFx = await rippleFx()
  assert.ok(clickFx && ['spark', 'pulse', 'surge', 'apex'].includes(clickFx.tier),
    `a changed ripple tier plays its live animation: ${JSON.stringify(clickFx)}`)
  assert.ok(clickFx && clickFx.animated >= 6 && clickFx.sparks === 8,
    `ripple click activates real WAAPI keyframes and eight sparks: ${JSON.stringify(clickFx)}`)
  assert.ok(clickFx && clickFx.washOpacity > 0.25 && clickFx.haloOpacity > 0.25,
    `ripple click reaches visible peak opacity in the real browser: ${JSON.stringify(clickFx)}`)
  await page.screenshot({ path: join(runRoot, 'ripple-click.png') })
  console.log(`ok: real pointer click plays ${clickFx.tier} ripple (${clickFx.animated} animations): ${JSON.stringify(clickFx)}`)
  await waitProfile((value) => {
    const effort = defaultOf(value).reasoningEffort
    return effort !== undefined && effort !== 'off' && effort !== 'max'
  }, 'Real ripple pointer click did not persist a middle effort')
  await rippleWaitForClear()

  // Drag from OFF to MAX and inspect the apex BEFORE release, then the burst
  // AFTER release. Preview must animate the matrix without burning a burst on
  // every move, while committing MAX plays the apex animation.
  rippleBounds = await slider.boundingBox()
  assert.ok(rippleBounds, 'ripple track remains measurable for drag-to-MAX')
  await page.mouse.move(rippleBounds.x + 14, rippleBounds.y + rippleBounds.height / 2)
  await page.mouse.down()
  await page.mouse.move(rippleBounds.x + rippleBounds.width - 12, rippleBounds.y + rippleBounds.height / 2, { steps: 24 })
  await page.waitForFunction(() => {
    const panel = document.querySelector('[data-effort-panel="true"]')
    return panel?.getAttribute('data-apex') === 'true' && panel.querySelector('[data-effort-matrix="true"] canvas') !== null
  }, undefined, { timeout: 2000 })
  const dragFx = await rippleFx()
  assert.equal(dragFx?.play, null, 'moving to MAX animates the preview matrix without prematurely releasing an apex burst')
  await rippleWaitForPaint()
  const beforeRelease = await rippleMatrix()
  assert.ok(beforeRelease && beforeRelease.lit > 100 && beforeRelease.colours > 1,
    `ripple drag-to-MAX paints an animated matrix while the pointer is held: ${JSON.stringify(beforeRelease)}`)
  await page.waitForTimeout(120)
  const beforeReleaseAgain = await rippleMatrix()
  assert.notEqual(beforeReleaseAgain?.hash, beforeRelease.hash, 'apex matrix frames change while dragging, before release')
  await page.screenshot({ path: join(runRoot, 'ripple-drag-apex.png') })
  // The release burst is transient. Observe and snapshot it before waiting
  // for the host round-trip, which can outlast the burst on a slow profile.
  const apexPlay = rippleWaitForPlay('apex')
  await page.mouse.up()
  await waitProfile((value) => defaultOf(value).reasoningEffort === 'max', 'Real ripple drag did not persist max')
  const apexFx = await (await apexPlay).jsonValue()
  assert.ok(apexFx && apexFx.animated >= 10,
    `releasing at MAX plays the apex halo, second halo and eight spark trails: ${JSON.stringify(apexFx)}`)
  assert.ok(Number(await slider.inputValue()) >= 99, 'real ripple drag snaps its visible range to MAX')
  await page.screenshot({ path: join(runRoot, 'ripple-apex.png') })
  await rippleWaitForPaint()
  const afterRelease = await rippleMatrix()
  assert.ok(afterRelease && afterRelease.lit > 100 && afterRelease.colours > 1,
    `apex energy matrix stays painted after the real release: ${JSON.stringify(afterRelease)}`)
  await page.waitForTimeout(160)
  const afterReleaseAgain = await rippleMatrix()
  assert.notEqual(afterReleaseAgain?.hash, afterRelease.hash, 'apex matrix keeps animating after release')
  const darkRipplePalette = await readRipplePalette()
  assert.deepEqual(darkRipplePalette, {
    isDark: true,
    surface: 'rgb(35, 35, 35)', border: 'rgba(255, 255, 255, 0.09)',
    label: 'rgb(190, 182, 184)', value: 'rgb(255, 178, 157)', ends: 'rgb(190, 182, 184)',
    groove: 'rgb(52, 52, 52)', knob: 'rgb(249, 231, 225)',
    matrix: 'rgb(226, 144, 117)', flash: 'rgb(235, 184, 168)',
  }, `dark Ripple palette matches the reference: ${JSON.stringify(darkRipplePalette)}`)
  assert.ok(afterRelease.coral > 40, `real dark matrix pixels stay coral: ${JSON.stringify(afterRelease)}`)
  assert.ok(afterRelease.ramp > 40, `real dark matrix pixels follow the reference coral-to-flash ramp: ${JSON.stringify(afterRelease)}`)
  console.log(`ok: drag-to-MAX previews the energy matrix and release plays apex ripple (${apexFx.animated} animations)`)
  await rippleWaitForClear()
  const restingApexShadow = await panel.locator('[data-effort-knob="true"]').evaluate((knob) => getComputedStyle(knob).boxShadow)
  assert.match(restingApexShadow, /10px/, 'MAX keeps the coral glow after its transient burst clears')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await slider.press('ArrowLeft')
  await waitProfile((value) => defaultOf(value).reasoningEffort !== 'max', 'Reduced-motion arrow press did not persist a lower rung')
  await readySlider.waitFor({ state: 'visible' })
  // Keep the preference active across later frames. A missing guard could set
  // data-play on the next animation frame after an immediate sample returns.
  await page.waitForTimeout(120)
  const reducedFx = await rippleFx()
  assert.equal(reducedFx?.tier, null, 'reduced motion leaves no pending tier effect on its host')
  assert.equal(reducedFx?.play, null, 'reduced motion still selects and persists but suppresses the burst overlay')
  assert.equal(reducedFx?.animated, 0, 'reduced motion starts no WAAPI animations after the preference change')
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await slider.press('End')
  await waitProfile((value) => defaultOf(value).reasoningEffort === 'max', 'Ripple MAX did not persist after reduced-motion check')
  await readySlider.waitFor({ state: 'visible' })
  await page.reload({ waitUntil: 'domcontentloaded' })
  await modelTrigger.click({ timeout: 60000 })
  await rootMenu.click()
  await panel.waitFor({ state: 'visible' })
  await readySlider.waitFor({ state: 'visible' })
  assert.equal(await panel.getAttribute('data-slider-style'), 'ripple', 'persisted ripple style survives a full real DSH reload')
  assert.equal(Number(await slider.inputValue()), 100, 'ripple MAX selection survives the reload')
  await page.waitForFunction(() => document.querySelector('[data-effort-matrix="true"] canvas') !== null, undefined, { timeout: 2500 })
  console.log('ok: ripple setting and MAX survive a real DSH reload')

  await slider.press('Escape')
  await panel.waitFor({ state: 'detached' })
  const lightThemeDialog = await openSettingsDialog()
  await lightThemeDialog.getByRole('button', { name: /^(浅色|Light)$/ }).click()
  await waitProfile((value) => value.find((entry) => entry.id === 'ui-theme')?.config.preference === 'light',
    'Light theme preference did not persist through the real Appearance setting')
  await page.keyboard.press('Escape')
  await lightThemeDialog.waitFor({ state: 'detached' })
  await page.reload({ waitUntil: 'domcontentloaded' })
  await modelTrigger.click({ timeout: 60000 })
  await rootMenu.click()
  await panel.waitFor({ state: 'visible' })
  await readySlider.waitFor({ state: 'visible' })
  await page.waitForFunction(() => document.querySelector('[data-effort-matrix="true"] canvas') !== null, undefined, { timeout: 2500 })
  await rippleWaitForPaint()
  const lightRipplePalette = await readRipplePalette()
  assert.deepEqual(lightRipplePalette, {
    isDark: false,
    surface: 'rgb(255, 255, 255)', border: 'rgb(233, 233, 233)',
    label: 'rgb(112, 105, 107)', value: 'rgb(159, 74, 52)', ends: 'rgb(112, 105, 107)',
    groove: 'rgb(235, 235, 235)', knob: 'rgb(249, 231, 225)',
    matrix: 'rgb(178, 100, 75)', flash: 'rgb(235, 184, 168)',
  }, `light Ripple palette keeps coral and readable ink: ${JSON.stringify(lightRipplePalette)}`)
  const lightRipplePixels = await rippleMatrix()
  assert.ok(lightRipplePixels?.coral > 40, `real light matrix pixels stay coral: ${JSON.stringify(lightRipplePixels)}`)
  assert.ok(lightRipplePixels?.ramp > 40, `real light matrix pixels follow the reference coral-to-flash ramp: ${JSON.stringify(lightRipplePixels)}`)
  await page.screenshot({ path: join(runRoot, 'ripple-light-apex.png') })
  await slider.press('Escape')
  await panel.waitFor({ state: 'detached' })
  const { dialog: lightRippleSettingsDialog, settingsPage: lightRippleSettingsPage } = await openStyleSettings()
  const lightPreviewAccent = await lightRippleSettingsPage.locator('[data-effort-style-option="ripple"] [aria-hidden="true"]')
    .evaluate((preview) => getComputedStyle(preview).getPropertyValue('--preview-ripple-accent').trim())
  assert.equal(lightPreviewAccent, '#b2644b', 'Ripple settings preview uses the derived coral accent in light theme')
  await page.keyboard.press('Escape')
  await lightRippleSettingsDialog.waitFor({ state: 'detached' })
  console.log('ok: Ripple card, control, matrix and Settings preview follow distinct Claude palettes in both real host themes')

  // ---- Codex 流光: isolated appearance, real pointer preview, keyboard, reset, themes and reload ----
  await styleConfig('codex')
  console.log('ok: the real Settings form saves and activates the Codex glow slider live')
  assert.equal(defaultOf(await profile()).reasoningEffort, 'max',
    'MAX selected through Ripple remains persisted when switching to Codex')
  const openCodexPanel = async () => {
    if (!(await panel.isVisible().catch(() => false))) {
      const row = page.getByRole('menuitem', { name: /^(?:推理等级|Effort)/ })
      if (!(await row.isVisible().catch(() => false))) await modelTrigger.click({ timeout: 60000 })
      await row.click()
    }
    await panel.waitFor({ state: 'visible' })
    await page.waitForFunction(() => document.querySelector('[data-codex-panel="true"] [role="slider"]')
      ?.getAttribute('aria-disabled') === 'false')
  }
  const codexState = () => page.evaluate(() => {
    const root = document.querySelector('[data-codex-panel="true"] [data-effort-codex="true"]')
    if (root === null) return null
    const card = root.closest('[data-effort-codex-card="true"]')
    const title = root.querySelector('[data-effort-value="true"]')
    const fill = root.querySelector('[data-effort-fill="true"]')
    const track = root.querySelector('[data-effort-codex-track="true"]')
    const max = root.querySelector('[data-effort-codex-max="true"]')
    const stars = root.querySelector('[data-effort-stars="true"]')
    const slider = root.querySelector('[role="slider"]')
    const reset = root.querySelector('button[aria-label="重置为默认推理强度"]')
    const thumb = root.querySelector('[data-effort-knob="true"]')
    const modelButton = root.querySelector('button[aria-label^="更改模型"]')
    const thumbPosition = thumb?.parentElement ?? null
    if (card === null || title === null || fill === null || track === null || max === null || stars === null
      || slider === null || reset === null || thumb === null || modelButton === null || thumbPosition === null) return null
    const maxBefore = getComputedStyle(max, '::before')
    const maxAfter = getComputedStyle(max, '::after')
    const star = stars.querySelector('i')
    const starStyle = star === null ? null : getComputedStyle(star)
    const cardStyle = getComputedStyle(card)
    const fillStyle = getComputedStyle(fill)
    const resetStyle = getComputedStyle(reset)
    const thumbStyle = getComputedStyle(thumb)
    const cardBox = card.getBoundingClientRect()
    const resetBox = reset.getBoundingClientRect()
    return {
      isDark: document.body.hasAttribute('data-ds-dark-theme'),
      title: title.textContent,
      valueNow: slider.getAttribute('aria-valuenow'),
      valueMax: slider.getAttribute('aria-valuemax'),
      valueText: slider.getAttribute('aria-valuetext'),
      dragging: root.hasAttribute('data-dragging'),
      isMax: root.hasAttribute('data-max'),
      fillTransform: fill.style.transform,
      surface: cardStyle.backgroundColor,
      borderColor: cardStyle.borderTopColor,
      cardRadius: cardStyle.borderTopLeftRadius,
      cardShadow: cardStyle.boxShadow,
      titleColor: getComputedStyle(title).color,
      modelColor: getComputedStyle(modelButton).color,
      mutedColor: resetStyle.color,
      fillColor: fillStyle.backgroundColor,
      trackColor: getComputedStyle(track).backgroundColor,
      thumbBackground: thumbStyle.backgroundColor,
      thumbShadow: thumbStyle.boxShadow,
      fillTiming: fillStyle.transitionTimingFunction,
      positionTiming: getComputedStyle(thumbPosition).transitionTimingFunction,
      thumbTiming: thumbStyle.transitionTimingFunction,
      resetRadius: resetStyle.borderRadius,
      resetWidth: resetBox.width,
      resetHeight: resetBox.height,
      resetTopGap: resetBox.top - cardBox.top,
      resetRightGap: cardBox.right - resetBox.right,
      maxOpacity: getComputedStyle(max).opacity,
      maxFlowName: maxBefore.animationName,
      maxFlowState: maxBefore.animationPlayState,
      maxBloomName: maxAfter.animationName,
      maxBloomState: maxAfter.animationPlayState,
      starCount: stars.children.length,
      starName: starStyle?.animationName ?? null,
      starState: starStyle?.animationPlayState ?? null,
      starOpacity: getComputedStyle(stars).opacity,
      fillDuration: fillStyle.transitionDuration,
    }
  })
  await openCodexPanel()
  assert.equal(await panel.getAttribute('data-slider-style'), 'codex',
    'the live client mounts the persisted Codex glow style')
  assert.equal(await panel.locator('canvas, input[type="range"]').count(), 0,
    'Codex glow uses neither the fire canvas nor a native range input')
  const codexRoot = panel.locator('[data-effort-codex="true"]')
  const codexSlider = codexRoot.locator('[role="slider"]')
  assert.equal(await codexRoot.getAttribute('data-max'), 'true', 'persisted MAX opens with the active Codex apex')
  assert.equal(await codexRoot.locator('[data-effort-value="true"]').textContent(), 'Max')
  const codexMaxIndex = Number(await codexSlider.getAttribute('aria-valuemax'))
  assert.ok(codexMaxIndex >= 4, 'Codex exposes every effort rung in the real model directory')
  assert.equal(Number(await codexSlider.getAttribute('aria-valuenow')), codexMaxIndex,
    'Codex initial selection matches the persisted MAX effort')
  await page.waitForTimeout(260)
  const codexLightPalette = await codexState()
  assert.ok(codexLightPalette !== null && codexLightPalette.isDark === false, 'read the Codex light palette in the real host')
  await panel.screenshot({ path: join(runRoot, 'codex-light-max.png') })
  await page.screenshot({ path: join(runRoot, 'codex-light-max-page.png') })
  assert.equal(codexLightPalette.surface, 'rgb(255, 255, 255)', 'Codex light card uses the reference white popover surface')
  assert.equal(codexLightPalette.borderColor, 'rgba(0, 0, 0, 0.12)', 'Codex light card uses the reference border token')
  assert.equal(codexLightPalette.cardRadius, '16px', 'Codex card follows the reference 2xl corner radius')
  assert.match(codexLightPalette.cardShadow, /rgba\(0, 0, 0, 0\.1\) 0px 8px 24px 0px/,
    'Codex light card uses the reference ambient shadow')
  assert.equal(codexLightPalette.titleColor, 'rgb(119, 68, 196)', 'Codex MAX uses the violet light title ink')
  assert.equal(codexLightPalette.modelColor, 'rgb(119, 119, 119)', 'Codex light model row keeps its quiet neutral ink')
  assert.equal(codexLightPalette.mutedColor, 'rgb(137, 137, 137)', 'Codex light reset icon uses the muted reference ink')
  assert.equal(codexLightPalette.fillColor, 'rgb(43, 104, 203)', 'Codex base fill keeps the reference light blue')
  assert.equal(codexLightPalette.trackColor, 'rgb(229, 228, 228)', 'Codex light empty track keeps the reference neutral groove')
  assert.equal(codexLightPalette.thumbBackground, 'rgb(255, 255, 255)', 'Codex knob is white in both themes')
  assert.match(codexLightPalette.thumbShadow, /rgba\(0, 0, 0, 0\.47\) 0px 1px 4px 0px/,
    'Codex knob uses the reference layered shadow instead of a blue outline')
  assert.equal(codexLightPalette.fillTiming, 'cubic-bezier(0.22, 1, 0.36, 1)',
    'Codex fill uses the reference scroll easing')
  assert.equal(codexLightPalette.positionTiming, 'cubic-bezier(0.22, 1, 0.36, 1)',
    'Codex knob travel uses the reference scroll easing')
  assert.equal(codexLightPalette.thumbTiming, 'cubic-bezier(0.2, 0.8, 0.2, 1), ease',
    'Codex thumb hover uses the reference out easing and ease for its shadow')
  assert.equal(codexLightPalette.resetRadius, '6px', 'Codex reset control uses the small reference radius')
  assert.deepEqual([codexLightPalette.resetWidth, codexLightPalette.resetHeight], [22, 22],
    'Codex reset control uses the reference 22px hit target')
  assert.ok(Math.abs(codexLightPalette.resetTopGap - 9) < 0.6 && Math.abs(codexLightPalette.resetRightGap - 9) < 0.6,
    `Codex reset sits in the reference upper-right inset (top ${codexLightPalette.resetTopGap}, right ${codexLightPalette.resetRightGap})`)
  assert.equal(codexLightPalette.starCount, 18, 'Codex MAX paints eighteen drifting stars')
  assert.match(codexLightPalette.maxFlowName, /codex-max-flow$/)
  assert.match(codexLightPalette.maxBloomName, /codex-max-bloom$/)
  assert.match(codexLightPalette.starName ?? '', /codex-star-drift$/)
  assert.deepEqual([codexLightPalette.maxFlowState, codexLightPalette.maxBloomState, codexLightPalette.starState],
    ['running', 'running', 'running'], 'Codex MAX glow and star animations run in the real browser')
  assert.equal(codexLightPalette.maxOpacity, '1', 'the violet gradient overlay fades in at MAX')
  assert.equal(codexLightPalette.starOpacity, '1', 'the star field becomes visible at MAX')

  // Half-way along the rail is the Medium rung for both the five- and six-stop variants.
  let codexBounds = await codexSlider.boundingBox()
  assert.ok(codexBounds, 'the Codex slider has visible bounds for a real drag')
  const codexY = codexBounds.y + codexBounds.height / 2
  const codexMidX = codexBounds.x + 14 + (codexBounds.width - 28) / 2
  const codexMediumIndex = Math.round(codexMaxIndex / 2)
  assert.equal(await codexSlider.getAttribute('aria-valuetext'), 'Max')
  await page.mouse.move(codexBounds.x + codexBounds.width - 14, codexY)
  await page.mouse.down()
  await page.mouse.move(codexMidX, codexY, { steps: 18 })
  await page.waitForTimeout(320)
  const codexDrag = await codexState()
  assert.ok(codexDrag !== null && codexDrag.dragging === true, 'holding the Codex knob keeps a live pointer gesture')
  assert.equal(codexDrag.title, 'Medium')
  assert.equal(codexDrag.valueText, 'Medium')
  assert.equal(Number(codexDrag.valueNow), codexMediumIndex)
  assert.equal(codexDrag.isMax, false)
  assert.equal(codexDrag.fillTransform, 'scaleX(0.5305)', 'pointer travel previews the blue Medium fill')
  assert.equal(defaultOf(await profile()).reasoningEffort, 'max',
    'dragging through Codex rungs previews optimistically without persisting an intermediate effort')
  await panel.screenshot({ path: join(runRoot, 'codex-light-drag-medium.png') })
  await page.mouse.up()
  await waitProfile((value) => defaultOf(value).reasoningEffort === 'medium', 'Real Codex pointer drag did not persist medium')
  await page.waitForFunction(() => document.querySelector('[data-effort-codex="true"]')?.getAttribute('data-dragging') !== 'true')
  const codexLightMedium = await codexState()
  assert.ok(codexLightMedium !== null && codexLightMedium.title === 'Medium'
    && codexLightMedium.valueText === 'Medium' && codexLightMedium.isMax === false
    && codexLightMedium.dragging === false, 'Codex releases on Medium and returns from the apex to the blue state')
  assert.equal(codexLightMedium.maxOpacity, '0')
  assert.equal(codexLightMedium.starOpacity, '0')
  await panel.screenshot({ path: join(runRoot, 'codex-light-medium.png') })
  console.log('ok: a real Codex pointer drag previews Medium without writing, then commits only on release')

  await codexSlider.press('ArrowRight')
  await waitProfile((value) => defaultOf(value).reasoningEffort === 'high', 'Codex ArrowRight did not persist high')
  assert.equal((await codexState())?.title, 'High')
  await codexSlider.press('End')
  await waitProfile((value) => defaultOf(value).reasoningEffort === 'max', 'Codex End did not persist max')
  assert.equal((await codexState())?.title, 'Max')
  assert.equal(await codexRoot.getAttribute('data-max'), 'true')
  const codexReset = panel.getByRole('button', { name: '重置为默认推理强度' })
  await codexReset.click()
  await waitProfile((value) => defaultOf(value).reasoningEffort === 'off', 'Codex reset did not restore the model default off')
  await page.waitForFunction(() => document.querySelector('[data-effort-codex="true"]')?.getAttribute('data-level') === 'off')
  const codexResetState = await codexState()
  assert.ok(codexResetState !== null && codexResetState.title === 'OFF'
    && codexResetState.valueText === 'OFF' && codexResetState.valueNow === '0'
    && codexResetState.isMax === false && codexResetState.maxOpacity === '0',
    'the real Codex reset control returns the declared default to OFF and clears the apex glow')
  console.log('ok: Codex keyboard selection and its reset control persist the expected efforts')

  await codexSlider.press('Escape')
  await panel.waitFor({ state: 'detached' })
  const codexThemeDialog = await openSettingsDialog()
  await codexThemeDialog.getByRole('button', { name: /^(深色|Dark)$/ }).click()
  await page.waitForFunction(() => document.body.hasAttribute('data-ds-dark-theme'))
  await waitProfile((value) => value.find((entry) => entry.id === 'ui-theme')?.config.preference === 'dark',
    'Dark theme preference did not persist before the Codex appearance check')
  await page.keyboard.press('Escape')
  await codexThemeDialog.waitFor({ state: 'detached' })
  await openCodexPanel()
  await codexSlider.press('End')
  await waitProfile((value) => defaultOf(value).reasoningEffort === 'max', 'Codex End in dark theme did not persist max')
  await page.waitForTimeout(300)
  const codexDarkPalette = await codexState()
  assert.ok(codexDarkPalette !== null && codexDarkPalette.isDark === true, 'dark theme is active for the Codex visual check')
  await panel.screenshot({ path: join(runRoot, 'codex-dark-max.png') })
  await page.screenshot({ path: join(runRoot, 'codex-dark-max-page.png') })
  assert.equal(codexDarkPalette.surface, 'rgb(45, 45, 45)', 'Codex dark card uses the reference charcoal popover surface')
  assert.equal(codexDarkPalette.borderColor, 'rgba(255, 255, 255, 0.08)', 'Codex dark card uses the reference border token')
  assert.equal(codexDarkPalette.cardRadius, '16px')
  assert.match(codexDarkPalette.cardShadow, /rgba\(0, 0, 0, 0\.19\) 0px 16px 32px -8px/,
    'Codex dark card uses the reference elevated shadow')
  assert.equal(codexDarkPalette.titleColor, 'rgb(185, 140, 255)', 'Codex MAX uses the violet title ink in dark mode')
  assert.equal(codexDarkPalette.modelColor, 'rgba(255, 255, 255, 0.62)', 'Codex dark model row uses the reference 62% white ink')
  assert.equal(codexDarkPalette.mutedColor, 'rgba(255, 255, 255, 0.5)', 'Codex dark reset icon uses 50% white ink')
  assert.equal(codexDarkPalette.fillColor, 'rgb(76, 155, 254)', 'Codex base fill uses the brighter dark-theme blue')
  assert.equal(codexDarkPalette.trackColor, 'rgb(62, 62, 62)', 'Codex dark empty track uses the dark neutral groove')
  assert.equal(codexDarkPalette.fillTiming, 'cubic-bezier(0.22, 1, 0.36, 1)')
  assert.equal(codexDarkPalette.positionTiming, 'cubic-bezier(0.22, 1, 0.36, 1)')
  assert.equal(codexDarkPalette.thumbTiming, 'cubic-bezier(0.2, 0.8, 0.2, 1), ease')
  assert.equal(codexDarkPalette.resetRadius, '6px')
  assert.deepEqual([codexDarkPalette.resetWidth, codexDarkPalette.resetHeight], [22, 22])
  assert.ok(Math.abs(codexDarkPalette.resetTopGap - 9) < 0.6 && Math.abs(codexDarkPalette.resetRightGap - 9) < 0.6)
  assert.match(codexDarkPalette.thumbShadow, /rgba\(0, 0, 0, 0\.47\) 0px 1px 4px 0px/,
    'Codex dark knob keeps the same reference layered shadow')
  assert.deepEqual([codexDarkPalette.maxFlowState, codexDarkPalette.maxBloomState, codexDarkPalette.starState],
    ['running', 'running', 'running'], 'Codex MAX animations run in the dark theme')
  assert.equal(codexDarkPalette.isMax, true)

  await page.emulateMedia({ reducedMotion: 'reduce' })
  const codexReducedMotion = await codexState()
  assert.ok(codexReducedMotion !== null, 'read the reduced-motion Codex MAX state')
  assert.deepEqual([codexReducedMotion.maxFlowName, codexReducedMotion.maxBloomName, codexReducedMotion.starName],
    ['none', 'none', 'none'], 'Codex prefers-reduced-motion disables its glow and star keyframes in the real host')
  assert.equal(codexReducedMotion.fillDuration, '0s', 'Codex transitions are disabled under reduced motion')
  assert.equal(codexReducedMotion.isMax, true, 'Codex keeps its violet static MAX track under reduced motion')
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.waitForFunction(() => {
    const max = document.querySelector('[data-effort-codex-max="true"]')
    return max !== null && getComputedStyle(max, '::before').animationPlayState === 'running'
  })
  console.log('ok: Codex reference light/dark tokens, easing, geometry and reduced-motion all hold in the real host')

  await page.reload({ waitUntil: 'domcontentloaded' })
  await openCodexPanel()
  const codexReloaded = await codexState()
  assert.ok(codexReloaded !== null && codexReloaded.isDark === true && codexReloaded.isMax === true
    && codexReloaded.title === 'Max' && Number(codexReloaded.valueNow) === codexMaxIndex,
    'the persisted Codex style, dark theme and MAX selection survive a full real DSH reload')
  console.log('ok: Codex appearance and MAX survive a full real DSH reload')
  await codexSlider.press('Escape')
  await panel.waitFor({ state: 'detached' })
  const restoreLightDialog = await openSettingsDialog()
  await restoreLightDialog.getByRole('button', { name: /^(浅色|Light)$/ }).click()
  await waitProfile((value) => value.find((entry) => entry.id === 'ui-theme')?.config.preference === 'light',
    'Light theme preference did not persist after the Codex visual check')
  await page.keyboard.press('Escape')
  await restoreLightDialog.waitFor({ state: 'detached' })
  await page.waitForFunction(() => !document.body.hasAttribute('data-ds-dark-theme'))

  // ---- Big Fat Fish（大肥鱼）: real long-press grabbed sticker, drag tracking, keyboard hold, themes, reduced motion ----
  await styleConfig('fish')
  console.log('ok: the real Settings form saves and activates the Big Fat Fish slider live')
  const openFishPanel = async () => {
    if (!(await panel.isVisible().catch(() => false))) {
      const row = page.getByRole('menuitem', { name: /^(?:推理等级|Effort)/ })
      if (!(await row.isVisible().catch(() => false))) await modelTrigger.click({ timeout: 60000 })
      await row.click()
    }
    await panel.waitFor({ state: 'visible' })
    await page.waitForFunction(() => document.querySelector('[data-fish-panel="true"] [role="slider"]')
      ?.getAttribute('aria-disabled') === 'false', null, { timeout: 30000 })
  }
  const fishState = () => page.evaluate(() => {
    const panelEl = document.querySelector('[data-fish-panel="true"]')
    const card = panelEl?.querySelector('[data-effort-fish-card="true"]')
    const root = panelEl?.querySelector('[data-effort-fish="true"]')
    const slider = root?.querySelector('[role="slider"]')
    if (!panelEl || !card || !root || !slider) return null
    const title = root.querySelector('[data-effort-value="true"]')
    const knob = root.querySelector('[data-effort-knob="true"]')
    const img = knob?.querySelector('img')
    const pop = root.querySelector('[data-effort-fish-pop="true"]')
    const popLayer = pop?.querySelector('[data-effort-fish-strip="true"]')
    const fill = root.querySelector('[data-effort-fill="true"]')
    const hint = root.querySelector('[data-effort-fish-hint="true"]')
    const tilt = root.querySelector('[data-effort-fish-tilt="true"]')
    const rig = root.querySelector('[data-effort-fish-rig="true"]')
    const sparks = root.querySelector('[data-effort-fish-sparks="true"]')
    const tail = root.querySelector('[data-effort-fish-tail="true"]')
    const bubbles = [...root.querySelectorAll('[data-effort-fish-bubble="true"]')]
    const track = root.querySelector('[data-effort-fish-track="true"]')
    const status = root.querySelector('[data-effort-fish-status="true"]')
    const sliderBox = slider.getBoundingClientRect()
    const knobBox = knob?.getBoundingClientRect() ?? null
    const trackBox = track?.getBoundingClientRect() ?? null
    const labelCenters = [...root.querySelectorAll('[data-effort-fish-label="true"]')].map((label) => {
      const box = label.getBoundingClientRect()
      return { text: label.textContent, x: box.x + box.width / 2 }
    })
    const cardBox = card.getBoundingClientRect()
    const cardStyle = getComputedStyle(card)
    const popLayerStyle = popLayer ? getComputedStyle(popLayer) : null
    const sheenStyle = fill ? getComputedStyle(fill, '::after') : null
    return {
      isDark: document.body.hasAttribute('data-ds-dark-theme'),
      style: panelEl.getAttribute('data-slider-style'),
      state: root.getAttribute('data-fish-state'),
      level: root.getAttribute('data-level'),
      isMax: root.hasAttribute('data-max'),
      title: title?.textContent ?? null,
      valueNow: slider.getAttribute('aria-valuenow'),
      valueMax: slider.getAttribute('aria-valuemax'),
      valueText: slider.getAttribute('aria-valuetext'),
      sliderBox: { x: sliderBox.x, y: sliderBox.y, width: sliderBox.width, height: sliderBox.height },
      knobCenter: knobBox ? { x: knobBox.x + knobBox.width / 2, y: knobBox.y + knobBox.height / 2 } : null,
      knobWidth: knobBox?.width ?? null,
      knobHeight: knobBox?.height ?? null,
      knobOverflowTop: knobBox && trackBox ? trackBox.top - knobBox.top : null,
      knobOverflowBottom: knobBox && trackBox ? knobBox.bottom - trackBox.bottom : null,
      labelCenters,
      cardWidth: cardBox.width,
      cardHeight: cardBox.height,
      cardBackground: cardStyle.backgroundImage,
      cardColor: cardStyle.color,
      cardRadius: cardStyle.borderTopLeftRadius,
      titleColor: title ? getComputedStyle(title).color : null,
      titleWeight: title ? getComputedStyle(title).fontWeight : null,
      imgSrcPrefix: img?.getAttribute('src')?.slice(0, 23) ?? null,
      ratio: slider.style.getPropertyValue('--fish-ratio'),
      fillWidth: fill ? getComputedStyle(fill).width : null,
      fillTransition: fill ? getComputedStyle(fill).transitionDuration : null,
      fillSheen: sheenStyle?.animationName ?? null,
      trackBorderColor: track ? getComputedStyle(track).borderTopColor : null,
      thumbAnimation: rig ? getComputedStyle(rig).animationName : null,
      sparksAnimation: sparks ? getComputedStyle(sparks).animationName : null,
      tailAnimation: tail ? getComputedStyle(tail).animationName : null,
      bubbleCount: bubbles.length,
      bubbleAnimations: bubbles.map((bubble) => getComputedStyle(bubble).animationName),
      hint: hint?.textContent ?? null,
      hintActive: hint?.hasAttribute('data-active') ?? false,
      tiltX: tilt?.style.getPropertyValue('--grab-x') ?? null,
      tiltRotate: tilt?.style.getPropertyValue('--grab-tilt') ?? null,
      status: status?.textContent ?? null,
      popOpacity: pop ? getComputedStyle(pop).opacity : null,
      popBackgroundSize: popLayerStyle?.backgroundSize ?? null,
      popAnimation: popLayerStyle?.animationName ?? null,
      popPosition: popLayerStyle?.backgroundPosition ?? null,
      sliderOutlineStyle: getComputedStyle(slider).outlineStyle,
      sliderOutlineWidth: getComputedStyle(slider).outlineWidth,
      keyboardFocus: slider.hasAttribute('data-keyboard-focus'),
      canvases: panelEl.querySelectorAll('canvas').length,
      ranges: panelEl.querySelectorAll('input[type="range"]').length,
    }
  })

  await openFishPanel()
  await page.waitForTimeout(360)
  const fishInitial = await fishState()
  assert.ok(fishInitial !== null && fishInitial.style === 'fish',
    'the live client mounts the persisted Big Fat Fish style')
  assert.deepEqual([fishInitial.canvases, fishInitial.ranges], [0, 0],
    'Big Fat Fish uses its own slider component instead of the fire canvas or native range input')
  assert.equal(fishInitial.level, 'max', 'the persisted MAX effort opens the fish knob at its max stop')
  assert.equal(fishInitial.title, 'Ultracode', 'the fish card uses the shared effort display name')
  assert.equal(fishInitial.ratio, '1.0000', 'the fish knob starts at the applied max ratio')
  assert.ok(/fish-sheen$/.test(fishInitial.fillSheen ?? ''),
    'the fish rail runs its single soft sheen sweep instead of the removed scallop waves')
  assert.ok(/fish-breathe$/.test(fishInitial.thumbAnimation ?? '')
    && /fish-sparks-bob$/.test(fishInitial.sparksAnimation ?? '')
    && /fish-tail-drift$/.test(fishInitial.tailAnimation ?? '')
    && fishInitial.bubbleCount === 3
    && fishInitial.bubbleAnimations.every((name) => /fish-bubble-rise$/.test(name)),
    'the fish card runs its idle motion: sticker breathing, bouncing blue sparks, a drifting whale-tail watermark and three rising bubbles')
  assert.ok(Math.abs(fishInitial.knobWidth - 84) < 1.5 && Math.abs(fishInitial.knobHeight - 64) < 1.5
    && fishInitial.knobOverflowTop > 8 && fishInitial.knobOverflowBottom > 8,
    `the 84x64 sticker portrait overflows the outlined rail above and below (${fishInitial.knobWidth}x${fishInitial.knobHeight}, overflow ${fishInitial.knobOverflowTop}/${fishInitial.knobOverflowBottom})`)
  assert.ok(fishInitial.labelCenters.length === 5 && fishInitial.labelCenters[4].text === 'MAX'
    && Math.abs(fishInitial.labelCenters[4].x - fishInitial.knobCenter.x) < 2,
    'the MAX label and the 84px sticker share the same right-end inset so the portrait sits under its stop label')
  assert.equal(fishInitial.trackBorderColor, 'rgb(63, 120, 232)', 'the light fish rail paints its blue outlined capsule')
  assert.equal(fishInitial.imgSrcPrefix, 'data:image/webp;base64,', 'the fish knob renders the inlined portrait asset')
  assert.equal(fishInitial.popBackgroundSize, '1280px 80px', 'the grabbed sticker is a 16-frame 80px sprite strip')
  assert.ok(Math.abs(fishInitial.cardWidth - 288) < 0.6, `the fish card keeps its 288px compact width (${fishInitial.cardWidth})`)
  assert.ok(fishInitial.cardHeight > 175 && fishInitial.cardHeight < 200,
    `the fish card grows to leave grazing room for the large sticker and the lifted grabbed card (${fishInitial.cardHeight})`)
  assert.equal(fishInitial.cardRadius, '18px', 'the fish card uses its rounded ocean surface')
  assert.match(fishInitial.cardBackground, /linear-gradient/, 'the light fish card paints its ocean gradient')
  assert.equal(fishInitial.cardColor, 'rgb(22, 50, 77)', 'the light fish card uses the deep blue text ink')
  assert.equal(fishInitial.titleColor, 'rgb(14, 127, 158)', 'the light fish MAX title uses the teal apex ink')
  assert.equal(fishInitial.titleWeight, '600', 'the light fish title keeps its 600 weight')
  assert.match(fishInitial.hint ?? '', /长按大肥鱼，把它拎起来/, 'the fish card teaches the long-press gesture in its hint')
  await panel.screenshot({ path: join(runRoot, 'fish-light-max.png') })
  await page.screenshot({ path: join(runRoot, 'fish-light-max-page.png') })

  const fishSlider = panel.locator('[role="slider"]')
  await fishSlider.press('ArrowLeft')
  await waitProfile((value) => defaultOf(value).reasoningEffort === 'high', 'Fish ArrowLeft did not persist high')
  await fishSlider.press('ArrowLeft')
  await waitProfile((value) => defaultOf(value).reasoningEffort === 'medium', 'Fish ArrowLeft did not persist medium')
  await page.waitForTimeout(320)
  const fishLightMedium = await fishState()
  assert.ok(fishLightMedium !== null && fishLightMedium.title === 'Medium' && fishLightMedium.valueText === 'Medium'
    && fishLightMedium.isMax === false && fishLightMedium.state === 'idle',
    'fish keyboard navigation commits Medium and clears the apex teal ink')
  assert.equal(fishLightMedium.titleColor, 'rgb(44, 114, 196)', 'Medium uses the fish blue title ink')
  assert.notEqual(fishLightMedium.ratio, '1.0000', 'the fish knob moved to the applied Medium stop')
  // The fill lives inside the 2px-bordered rail, so its percentage basis is slider width - 4px.
  const expectedFishFill = (fishLightMedium.sliderBox.width - 4 - 42) * (Number(fishLightMedium.valueNow) / Number(fishLightMedium.valueMax))
  assert.ok(Math.abs(parseFloat(fishLightMedium.fillWidth) - expectedFishFill) < 1.5,
    `at Medium the blue fill reaches from the left end into the sticker (${fishLightMedium.fillWidth} vs ${expectedFishFill}px)`)
  assert.ok(Math.abs(fishLightMedium.labelCenters[2].x - fishLightMedium.knobCenter.x) < 2,
    'at Medium the sticker is centered under the Medium label')
  await panel.screenshot({ path: join(runRoot, 'fish-light-medium.png') })

  // Long-press the real fish knob: pressing -> grabbed sticker -> pointer swing -> release drop, never writing.
  const fishLightCenter = fishLightMedium.knobCenter
  await page.mouse.move(fishLightCenter.x, fishLightCenter.y)
  await page.mouse.down()
  await page.waitForFunction(() => document.querySelector('[data-effort-fish="true"]')?.getAttribute('data-fish-state') === 'pressing',
    null, { timeout: 2000 })
  const fishPressing = await fishState()
  assert.ok(fishPressing !== null && fishPressing.state === 'pressing' && fishPressing.hintActive === true
    && fishPressing.ratio === fishLightMedium.ratio && fishPressing.valueNow === fishLightMedium.valueNow
    && fishPressing.popOpacity === '0' && defaultOf(await profile()).reasoningEffort === 'medium',
    'pressing the fish knob shows the hold ring/hint without moving the knob, writing, or showing the sticker yet')
  await panel.screenshot({ path: join(runRoot, 'fish-light-pressing.png') })
  await page.waitForFunction(() => document.querySelector('[data-effort-fish="true"]')?.getAttribute('data-fish-state') === 'grabbed',
    null, { timeout: 2500 })
  await page.waitForTimeout(240)
  const fishLightGrabbed = await fishState()
  assert.ok(fishLightGrabbed !== null && fishLightGrabbed.state === 'grabbed'
    && fishLightGrabbed.status === '大肥鱼被拎起来了'
    && /被拎起来啦 · 松手放回原位/.test(fishLightGrabbed.hint ?? '')
    && fishLightGrabbed.title === 'Medium' && fishLightGrabbed.valueNow === fishLightMedium.valueNow
    && fishLightGrabbed.ratio === fishLightMedium.ratio
    && fishLightGrabbed.popOpacity === '1'
    && /fish-grab-play$/.test(fishLightGrabbed.popAnimation ?? '')
    && defaultOf(await profile()).reasoningEffort === 'medium',
    'holding past the threshold swaps the round knob for the real 大肥鱼 grabbed sticker animation while keeping Medium')
  const fishSpriteA = fishLightGrabbed.popPosition
  await page.waitForTimeout(190)
  const fishSpriteB = await fishState()
  assert.notEqual(fishSpriteA, fishSpriteB?.popPosition, 'the 16-frame grabbed sticker advances in the real host')
  await panel.screenshot({ path: join(runRoot, 'fish-light-grabbed.png') })
  await page.screenshot({ path: join(runRoot, 'fish-light-grabbed-page.png') })

  await page.mouse.move(fishLightCenter.x - 20, fishLightCenter.y + 4, { steps: 4 })
  await page.waitForTimeout(90)
  const fishLightSwing = await fishState()
  assert.ok(fishLightSwing !== null && fishLightSwing.state === 'grabbed'
    && fishLightSwing.tiltX === '-12.0px' && fishLightSwing.tiltRotate === '-16.0deg'
    && fishLightSwing.valueNow === fishLightMedium.valueNow && fishLightSwing.ratio === fishLightMedium.ratio
    && defaultOf(await profile()).reasoningEffort === 'medium',
    'moving the pointer while grabbed swings the sticker with clamped tilt and keeps the level unchanged')
  await panel.screenshot({ path: join(runRoot, 'fish-light-swing.png') })

  await page.mouse.up()
  await page.waitForFunction(() => document.querySelector('[data-effort-fish="true"]')?.getAttribute('data-fish-state') === 'dropping',
    null, { timeout: 2000 })
  const fishDropping = await fishState()
  assert.ok(fishDropping !== null && fishDropping.state === 'dropping'
    && fishDropping.title === 'Medium' && fishDropping.valueNow === fishLightMedium.valueNow
    && defaultOf(await profile()).reasoningEffort === 'medium',
    'releasing the grabbed fish starts the drop-back animation without committing anything')
  await page.waitForFunction(() => document.querySelector('[data-effort-fish="true"]')?.getAttribute('data-fish-state') === 'idle',
    null, { timeout: 3000 })
  const fishSettled = await fishState()
  assert.ok(fishSettled !== null && fishSettled.state === 'idle' && fishSettled.title === 'Medium'
    && fishSettled.valueNow === fishLightMedium.valueNow && fishSettled.ratio === fishLightMedium.ratio
    && fishSettled.popOpacity === '0' && fishSettled.tiltX === '0px'
    && defaultOf(await profile()).reasoningEffort === 'medium',
    'the fish settles back to idle with the Medium knob and zero accidental effort writes')
  await panel.screenshot({ path: join(runRoot, 'fish-light-settled.png') })
  console.log('ok: real host long-press shows the grabbed 大肥鱼 animation, swings with the pointer and never changes Medium')

  // Real pointer drag from the fish knob: live ratio preview, commit only on release.
  const fishDragFrom = fishSettled.knobCenter
  await page.mouse.move(fishDragFrom.x, fishDragFrom.y)
  await page.mouse.down()
  await page.mouse.move(fishSettled.sliderBox.x + fishSettled.sliderBox.width - 18, fishSettled.sliderBox.y + fishSettled.sliderBox.height / 2,
    { steps: 14 })
  await page.waitForFunction(() => document.querySelector('[data-effort-fish="true"]')?.getAttribute('data-fish-state') === 'dragging',
    null, { timeout: 2000 })
  await page.waitForTimeout(80)
  const fishDragging = await fishState()
  assert.ok(fishDragging !== null && fishDragging.state === 'dragging'
    && fishDragging.title === 'Ultracode' && fishDragging.ratio === '1.0000'
    && fishDragging.valueText === 'Ultracode' && fishDragging.isMax === true
    && defaultOf(await profile()).reasoningEffort === 'medium',
    'dragging the fish past the hold slop tracks the pointer continuously to the max stop without writing')
  await panel.screenshot({ path: join(runRoot, 'fish-light-dragging.png') })
  await page.mouse.up()
  await waitProfile((value) => defaultOf(value).reasoningEffort === 'max', 'Real fish pointer drag did not persist max')
  await page.waitForFunction(() => document.querySelector('[data-effort-fish="true"]')?.getAttribute('data-fish-state') === 'idle')
  const fishDraggedMax = await fishState()
  assert.ok(fishDraggedMax !== null && fishDraggedMax.title === 'Ultracode'
    && fishDraggedMax.valueNow === fishInitial.valueNow && fishDraggedMax.ratio === '1.0000',
    'releasing the fish drag commits max and settles at the far stop')
  console.log('ok: real fish pointer drag previews the ratio continuously and commits only max on release')

  // Keyboard: focused outline, Space hold picks her up without changing the value.
  await fishSlider.press('ArrowLeft')
  await waitProfile((value) => defaultOf(value).reasoningEffort === 'high', 'Fish ArrowLeft did not persist high after drag')
  await page.waitForTimeout(260)
  const fishHigh = await fishState()
  assert.ok(fishHigh !== null && fishHigh.title === 'High' && fishHigh.valueText === 'High'
    && fishHigh.keyboardFocus === true && fishHigh.sliderOutlineStyle === 'solid' && fishHigh.sliderOutlineWidth === '2px',
    'keyboard interaction gives the fish slider a visible 2px focus outline without showing it for pointer input')
  await panel.screenshot({ path: join(runRoot, 'fish-light-keyboard-focus.png') })
  const fishHighValue = fishHigh.valueNow
  await page.keyboard.down('Space')
  await page.waitForFunction(() => document.querySelector('[data-effort-fish="true"]')?.getAttribute('data-fish-state') === 'grabbed',
    null, { timeout: 2500 })
  await page.waitForTimeout(180)
  const fishKeyboardGrabbed = await fishState()
  assert.ok(fishKeyboardGrabbed !== null && fishKeyboardGrabbed.state === 'grabbed'
    && fishKeyboardGrabbed.title === 'High' && fishKeyboardGrabbed.valueNow === fishHighValue
    && fishKeyboardGrabbed.tiltX === '0px' && /fish-grab-play$/.test(fishKeyboardGrabbed.popAnimation ?? '')
    && defaultOf(await profile()).reasoningEffort === 'high',
    'holding Space on the focused fish slider shows the grabbed sticker without changing High')
  await page.keyboard.up('Space')
  await page.waitForFunction(() => document.querySelector('[data-effort-fish="true"]')?.getAttribute('data-fish-state') === 'idle',
    null, { timeout: 3000 })
  const fishKeyboardAfter = await fishState()
  assert.ok(fishKeyboardAfter !== null && fishKeyboardAfter.valueNow === fishHighValue
    && fishKeyboardAfter.title === 'High' && defaultOf(await profile()).reasoningEffort === 'high',
    'releasing Space drops the fish back without any accidental effort write')

  // Reset returns to OFF through the shared directory.
  await panel.getByRole('button', { name: '重置为默认推理强度' }).click()
  await waitProfile((value) => defaultOf(value).reasoningEffort === 'off', 'Fish reset did not restore off')
  await page.waitForFunction(() => document.querySelector('[data-effort-fish="true"]')?.getAttribute('data-level') === 'off')
  const fishReset = await fishState()
  assert.ok(fishReset !== null && fishReset.title === 'OFF' && fishReset.valueText === 'OFF'
    && fishReset.ratio === '0.0000' && fishReset.state === 'idle'
    && parseFloat(fishReset.fillWidth) < 0.5,
    'the fish reset control returns the sticker to OFF at the left end with an empty rail and no stray blue cap')

  // Reduced motion: static grabbed frame, no sprite playback, no transitions.
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await fishSlider.press('End')
  await waitProfile((value) => defaultOf(value).reasoningEffort === 'max', 'Fish End under reduced motion did not persist max')
  await page.waitForTimeout(260)
  const fishReducedReady = await fishState()
  await page.mouse.move(fishReducedReady.knobCenter.x, fishReducedReady.knobCenter.y)
  await page.mouse.down()
  await page.waitForFunction(() => document.querySelector('[data-effort-fish="true"]')?.getAttribute('data-fish-state') === 'grabbed',
    null, { timeout: 2500 })
  await page.waitForTimeout(80)
  const fishReducedGrabbed = await fishState()
  assert.ok(fishReducedGrabbed !== null && fishReducedGrabbed.state === 'grabbed'
    && fishReducedGrabbed.popAnimation === 'none' && /^0(%|px) 0(%|px)$/.test(fishReducedGrabbed.popPosition ?? '')
    && fishReducedGrabbed.fillTransition === '0s' && fishReducedGrabbed.fillSheen === 'none'
    && fishReducedGrabbed.thumbAnimation === 'none' && fishReducedGrabbed.sparksAnimation === 'none'
    && fishReducedGrabbed.tailAnimation === 'none'
    && fishReducedGrabbed.bubbleCount === 3
    && fishReducedGrabbed.bubbleAnimations.every((name) => name === 'none')
    && fishReducedGrabbed.popOpacity === '1'
    && fishReducedGrabbed.title === 'Ultracode' && fishReducedGrabbed.valueNow === fishInitial.valueNow,
    'prefers-reduced-motion freezes the grabbed sticker on frame 0, stops the sheen, breathing, sparks, tail drift and bubbles and disables transitions while keeping the grabbed feedback')
  await panel.screenshot({ path: join(runRoot, 'fish-reduced-grabbed.png') })
  await page.mouse.up()
  await page.waitForFunction(() => document.querySelector('[data-effort-fish="true"]')?.getAttribute('data-fish-state') === 'idle',
    null, { timeout: 3000 })
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await fishSlider.press('Escape')
  await panel.waitFor({ state: 'detached' })
  console.log('ok: fish reduced-motion keeps the static grabbed frame and clear feedback without sprite playback')

  // Dark theme: palette, dark-theme weight compensation, grabbed sticker, reload persistence & preference cleanup.
  const fishDarkDialog = await openSettingsDialog()
  await fishDarkDialog.getByRole('button', { name: /^(深色|Dark)$/ }).click()
  await page.waitForFunction(() => document.body.hasAttribute('data-ds-dark-theme'))
  await waitProfile((value) => value.find((entry) => entry.id === 'ui-theme')?.config.preference === 'dark',
    'Dark theme preference did not persist before the fish appearance check')
  await page.keyboard.press('Escape')
  await fishDarkDialog.waitFor({ state: 'detached' })
  await openFishPanel()
  await fishSlider.press('ArrowLeft')
  await waitProfile((value) => defaultOf(value).reasoningEffort === 'high', 'Fish dark ArrowLeft did not persist high')
  await fishSlider.press('ArrowLeft')
  await waitProfile((value) => defaultOf(value).reasoningEffort === 'medium', 'Fish dark ArrowLeft did not persist medium')
  await page.waitForTimeout(320)
  const fishDarkMedium = await fishState()
  assert.ok(fishDarkMedium !== null && fishDarkMedium.isDark === true && fishDarkMedium.title === 'Medium',
    'dark theme is active for the fish visual check')
  assert.match(fishDarkMedium.cardBackground, /rgb\(21, 41, 59\)/, 'the dark fish card paints its deep-sea gradient')
  assert.equal(fishDarkMedium.cardColor, 'rgb(233, 244, 255)', 'the dark fish card uses its pale sea-foam text ink')
  assert.equal(fishDarkMedium.titleColor, 'rgb(126, 203, 255)', 'dark Medium uses the bright fish-blue title ink')
  assert.equal(fishDarkMedium.titleWeight, '560', 'the dark fish title compensates weight 600 to 560')
  assert.equal(fishDarkMedium.cardRadius, '18px')
  await panel.screenshot({ path: join(runRoot, 'fish-dark-medium.png') })
  await page.screenshot({ path: join(runRoot, 'fish-dark-medium-page.png') })
  const fishDarkCenter = fishDarkMedium.knobCenter
  await page.mouse.move(fishDarkCenter.x, fishDarkCenter.y)
  await page.mouse.down()
  await page.waitForFunction(() => document.querySelector('[data-effort-fish="true"]')?.getAttribute('data-fish-state') === 'grabbed',
    null, { timeout: 2500 })
  await page.waitForTimeout(240)
  const fishDarkGrabbed = await fishState()
  assert.ok(fishDarkGrabbed !== null && fishDarkGrabbed.state === 'grabbed'
    && fishDarkGrabbed.title === 'Medium' && fishDarkGrabbed.valueNow === fishDarkMedium.valueNow
    && fishDarkGrabbed.popOpacity === '1' && /fish-grab-play$/.test(fishDarkGrabbed.popAnimation ?? '')
    && defaultOf(await profile()).reasoningEffort === 'medium',
    'the dark fish card shows the grabbed sticker while keeping Medium')
  await panel.screenshot({ path: join(runRoot, 'fish-dark-grabbed.png') })
  await page.mouse.up()
  await page.waitForFunction(() => document.querySelector('[data-effort-fish="true"]')?.getAttribute('data-fish-state') === 'idle',
    null, { timeout: 3000 })
  await fishSlider.press('Escape')
  await panel.waitFor({ state: 'detached' })

  await page.reload({ waitUntil: 'domcontentloaded' })
  await openFishPanel()
  await page.waitForTimeout(300)
  const fishReloaded = await fishState()
  assert.ok(fishReloaded !== null && fishReloaded.style === 'fish' && fishReloaded.isDark === true
    && fishReloaded.title === 'Medium' && fishReloaded.valueNow === fishDarkMedium.valueNow
    && fishReloaded.ratio === fishDarkMedium.ratio && fishReloaded.state === 'idle',
    'the persisted fish style, dark theme and Medium selection survive a full real DSH reload')
  console.log('ok: fish light/dark tokens, dark-weight compensation, grabbed sticker and reload persistence hold in the real host')
  await fishSlider.press('Escape')
  await panel.waitFor({ state: 'detached' })
  const fishRestoreLight = await openSettingsDialog()
  await fishRestoreLight.getByRole('button', { name: /^(浅色|Light)$/ }).click()
  await page.waitForFunction(() => !document.body.hasAttribute('data-ds-dark-theme'))
  await waitProfile((value) => value.find((entry) => entry.id === 'ui-theme')?.config.preference === 'light',
    'Light theme preference did not persist after the fish appearance check')
  await page.keyboard.press('Escape')
  await fishRestoreLight.waitFor({ state: 'detached' })

  // ---- Little Whale（小鲸鱼）: reference rail, pointer drag, keyboard, reset, themes and reduced motion ----
  await styleConfig('whale')
  console.log('ok: the real Settings form saves and activates the Little Whale slider live')
  const openWhalePanel = async () => {
    if (!(await panel.isVisible().catch(() => false))) {
      const row = page.getByRole('menuitem', { name: /^(?:推理等级|Effort)/ })
      if (!(await row.isVisible().catch(() => false))) await modelTrigger.click({ timeout: 60000 })
      await row.click()
    }
    await panel.waitFor({ state: 'visible' })
    await page.waitForFunction(() => document.querySelector('[data-whale-panel="true"] [role="slider"]')
      ?.getAttribute('aria-disabled') === 'false', null, { timeout: 30000 })
  }
  const whaleState = () => page.evaluate(() => {
    const panelEl = document.querySelector('[data-whale-panel="true"]')
    const card = panelEl?.querySelector('[data-effort-whale-card="true"]')
    const root = panelEl?.querySelector('[data-effort-whale="true"]')
    const slider = root?.querySelector('[role="slider"]')
    if (!panelEl || !card || !root || !slider) return null
    const title = root.querySelector('[data-effort-value="true"]')
    const head = root.querySelector('[data-effort-whale-head="true"]')
    const headFloat = head?.parentElement ?? null
    const tail = root.querySelector('[data-effort-whale-tail="true"]')
    const fill = root.querySelector('[data-effort-fill="true"]')
    const fillArt = root.querySelector('[data-effort-whale-fill="true"]')
    const track = root.querySelector('[data-effort-whale-track="true"]')
    const hint = root.querySelector('[data-effort-whale-hint="true"]')
    const sliderBox = slider.getBoundingClientRect()
    const cardBox = card.getBoundingClientRect()
    const cardStyle = getComputedStyle(card)
    const labelCenters = [...root.querySelectorAll('[data-effort-whale-label="true"]')].map((label) => {
      const box = label.getBoundingClientRect()
      return { text: label.textContent, x: box.x + box.width / 2 }
    })
    return {
      isDark: document.body.hasAttribute('data-ds-dark-theme'),
      style: panelEl.getAttribute('data-slider-style'),
      state: root.getAttribute('data-whale-state'),
      level: root.getAttribute('data-level'),
      isMax: root.hasAttribute('data-max'),
      active: root.getAttribute('data-active'),
      title: title?.textContent ?? null,
      valueNow: slider.getAttribute('aria-valuenow'),
      valueMax: slider.getAttribute('aria-valuemax'),
      valueText: slider.getAttribute('aria-valuetext'),
      ratio: slider.style.getPropertyValue('--whale-ratio'),
      sliderBox: { x: sliderBox.x, y: sliderBox.y, width: sliderBox.width, height: sliderBox.height },
      cardWidth: cardBox.width,
      cardHeight: cardBox.height,
      cardBackground: cardStyle.backgroundImage,
      cardBorderWidth: cardStyle.borderTopWidth,
      cardColor: cardStyle.color,
      cardRadius: cardStyle.borderTopLeftRadius,
      titleColor: title ? getComputedStyle(title).color : null,
      titleWeight: title ? getComputedStyle(title).fontWeight : null,
      headInlined: head?.getAttribute('src')?.startsWith('data:image/webp;base64,') ?? false,
      tailInlined: tail?.getAttribute('style')?.includes('data:image/webp;base64,') ?? false,
      fillInlined: fillArt?.getAttribute('style')?.includes('data:image/webp;base64,') ?? false,
      fillWidth: fill ? getComputedStyle(fill).width : null,
      fillTransition: fill ? getComputedStyle(fill).transitionDuration : null,
      fillSheen: fill ? getComputedStyle(fill, '::after').animationName : null,
      headAnimation: headFloat ? getComputedStyle(headFloat).animationName : null,
      trackBackground: track ? getComputedStyle(track).backgroundImage : null,
      trackGlow: track ? getComputedStyle(track).boxShadow : null,
      labelCenters,
      hint: hint?.textContent ?? null,
      hintActive: hint?.hasAttribute('data-active') ?? false,
      sliderOutlineStyle: getComputedStyle(slider).outlineStyle,
      sliderOutlineWidth: getComputedStyle(slider).outlineWidth,
      keyboardFocus: slider.hasAttribute('data-keyboard-focus'),
      canvases: panelEl.querySelectorAll('canvas').length,
      ranges: panelEl.querySelectorAll('input[type="range"]').length,
    }
  })

  await openWhalePanel()
  await page.waitForTimeout(360)
  const whaleInitial = await whaleState()
  assert.ok(whaleInitial !== null && whaleInitial.style === 'whale',
    'the live client mounts the persisted Little Whale style')
  assert.deepEqual([whaleInitial.canvases, whaleInitial.ranges], [0, 0],
    'Little Whale uses its own slider component instead of the fire canvas or native range input')
  assert.equal(whaleInitial.title, 'Medium', 'the whale card opens on the persisted Medium effort')
  assert.equal(whaleInitial.ratio, '0.5000', 'the whale fill starts at the Medium ratio')
  assert.ok(whaleInitial.headInlined && whaleInitial.tailInlined && whaleInitial.fillInlined,
    'the real host renders the inlined whale head, bow-tied tail and wave fill')
  assert.ok(/whale-sheen$/.test(whaleInitial.fillSheen ?? '') && /whale-float$/.test(whaleInitial.headAnimation ?? ''),
    'the whale card runs its idle float and rail sheen in the real host')
  assert.equal(whaleInitial.labelCenters.length, 5, 'the whale rail renders OFF through MAX labels')
  assert.equal(whaleInitial.labelCenters[4].text, 'MAX')
  assert.match(whaleInitial.hint ?? '', /拖动小鲸鱼/, 'the whale card teaches the rail drag in its hint')
  assert.equal(whaleInitial.cardRadius, '18px', 'the whale card uses its rounded ocean surface')
  assert.equal(whaleInitial.cardBorderWidth, '0px', 'the whale card separates itself by surface and shadow without a decorative border')
  assert.match(whaleInitial.cardBackground, /linear-gradient/, 'the whale card paints its light ocean gradient')
  assert.equal(whaleInitial.cardColor, 'rgb(23, 50, 78)', 'the light whale card uses deep blue ink')
  assert.equal(whaleInitial.titleColor, 'rgb(44, 114, 196)', 'the light Medium title uses the whale blue accent')
  assert.equal(whaleInitial.titleWeight, '600', 'the light whale title keeps weight 600')
  assert.ok(Math.abs(whaleInitial.cardWidth - 320) < 0.6, `the whale card keeps its 320px compact width (${whaleInitial.cardWidth})`)
  assert.ok(whaleInitial.cardHeight > 155 && whaleInitial.cardHeight < 195,
    `the whale card fits its 3.78:1 rail artwork and hint (${whaleInitial.cardHeight})`)
  await panel.screenshot({ path: join(runRoot, 'whale-light-medium.png') })

  const whaleSlider = panel.locator('[role="slider"]')
  const whaleInitialX = (ratio) => whaleInitial.sliderBox.x + whaleInitial.sliderBox.width
    * (279 / 1188 + ratio * (1049 - 279) / 1188)
  const whaleClickY = whaleInitial.sliderBox.y + whaleInitial.sliderBox.height * 0.64
  // A real click near the right cap commits MAX without a keyboard focus ring,
  // giving the README capture the same clean treatment as the other styles.
  await page.mouse.click(whaleInitialX(1), whaleClickY)
  await waitProfile((value) => defaultOf(value).reasoningEffort === 'max', 'Whale pointer click did not persist max')
  await page.waitForTimeout(320)
  const whaleMax = await whaleState()
  assert.ok(whaleMax !== null && whaleMax.title === 'Ultracode' && whaleMax.valueText === 'Ultracode'
    && whaleMax.isMax === true && whaleMax.ratio === '1.0000' && whaleMax.state === 'idle'
    && whaleMax.active === 'true' && whaleMax.keyboardFocus === false && whaleMax.sliderOutlineStyle === 'none',
    'a real rail click reaches MAX, shows the apex state and leaves no keyboard-only focus ring')
  assert.equal(whaleMax.titleColor, 'rgb(12, 125, 182)', 'the light whale MAX title uses the bright blue-teal apex ink')
  await panel.screenshot({ path: join(runRoot, 'whale-light-max.png') })
  await whaleSlider.press('End')
  await page.waitForTimeout(100)
  const whaleMaxFocused = await whaleState()
  assert.ok(whaleMaxFocused !== null && whaleMaxFocused.keyboardFocus === true
    && whaleMaxFocused.sliderOutlineStyle === 'solid' && whaleMaxFocused.sliderOutlineWidth === '2px'
    && whaleMaxFocused.valueNow === whaleMax.valueNow,
    'keyboard focus on the whale rail shows a visible 2px outline without changing MAX')
  await panel.screenshot({ path: join(runRoot, 'whale-light-keyboard-focus.png') })

  // Pointer drag: continuous preview, no writes while moving, one commit on release.
  const whaleDragY = whaleMax.sliderBox.y + whaleMax.sliderBox.height * 0.64
  const whaleX = (ratio) => whaleMax.sliderBox.x + whaleMax.sliderBox.width
    * (279 / 1188 + ratio * (1049 - 279) / 1188)
  await page.mouse.move(whaleX(1), whaleDragY)
  await page.mouse.down()
  await page.mouse.move(whaleX(0.75), whaleDragY, { steps: 10 })
  await page.waitForTimeout(80)
  const whaleDragging = await whaleState()
  assert.ok(whaleDragging !== null && whaleDragging.state === 'dragging'
    && whaleDragging.title === 'High' && whaleDragging.ratio === '0.7500' && whaleDragging.hintActive === true
    && defaultOf(await profile()).reasoningEffort === 'max',
    'dragging the whale rail previews High continuously without writing before release')
  await panel.screenshot({ path: join(runRoot, 'whale-light-dragging.png') })
  await page.mouse.up()
  await waitProfile((value) => defaultOf(value).reasoningEffort === 'high', 'Whale pointer drag did not persist high')
  await page.waitForTimeout(260)
  const whaleDragged = await whaleState()
  assert.ok(whaleDragged !== null && whaleDragged.state === 'idle' && whaleDragged.title === 'High'
    && whaleDragged.ratio === '0.7500',
    'releasing the whale drag snaps to High and commits it once')

  await whaleSlider.press('ArrowLeft')
  await waitProfile((value) => defaultOf(value).reasoningEffort === 'medium', 'Whale ArrowLeft did not persist medium')
  await whaleSlider.press('ArrowLeft')
  await waitProfile((value) => defaultOf(value).reasoningEffort === 'low', 'Whale ArrowLeft did not persist low')
  await whaleSlider.press('Home')
  await waitProfile((value) => defaultOf(value).reasoningEffort === 'off', 'Whale Home did not persist off')
  await page.waitForTimeout(260)
  const whaleOff = await whaleState()
  assert.ok(whaleOff !== null && whaleOff.title === 'OFF' && whaleOff.ratio === '0.0000'
    && whaleOff.active === null && parseFloat(whaleOff.fillWidth) < 0.5,
    'the whale rail collapses to a zero-width fill at OFF with no stray blue cap')

  await whaleSlider.press('End')
  await waitProfile((value) => defaultOf(value).reasoningEffort === 'max', 'Whale End before reset did not persist max')
  await panel.getByRole('button', { name: '重置为默认推理强度' }).click()
  await waitProfile((value) => defaultOf(value).reasoningEffort === 'off', 'Whale reset did not restore off')
  await page.waitForTimeout(260)
  const whaleReset = await whaleState()
  assert.ok(whaleReset !== null && whaleReset.title === 'OFF' && whaleReset.ratio === '0.0000'
    && parseFloat(whaleReset.fillWidth) < 0.5,
    'the whale reset button restores OFF and retracts the fill')

  // Reduced motion: static fill, no float/sheen, no fill transition.
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await whaleSlider.press('End')
  await waitProfile((value) => defaultOf(value).reasoningEffort === 'max', 'Whale End under reduced motion did not persist max')
  await page.waitForTimeout(260)
  const whaleReduced = await whaleState()
  assert.ok(whaleReduced !== null && whaleReduced.fillSheen === 'none' && whaleReduced.headAnimation === 'none'
    && whaleReduced.fillTransition === '0s' && whaleReduced.title === 'Ultracode'
    && whaleReduced.fillInlined && whaleReduced.active === 'true',
    'prefers-reduced-motion stops the whale float and sheen and disables fill transitions while keeping the static artwork')
  await panel.screenshot({ path: join(runRoot, 'whale-reduced-max.png') })
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await whaleSlider.press('Escape')
  await panel.waitFor({ state: 'detached' })
  console.log('ok: whale drag, keyboard, reset and reduced motion work in the real host')

  // Dark theme, weight compensation and reload persistence.
  const whaleDarkDialog = await openSettingsDialog()
  await whaleDarkDialog.getByRole('button', { name: /^(深色|Dark)$/ }).click()
  await page.waitForFunction(() => document.body.hasAttribute('data-ds-dark-theme'))
  await waitProfile((value) => value.find((entry) => entry.id === 'ui-theme')?.config.preference === 'dark',
    'Dark theme preference did not persist before the whale appearance check')
  await page.keyboard.press('Escape')
  await whaleDarkDialog.waitFor({ state: 'detached' })
  await openWhalePanel()
  await whaleSlider.press('ArrowLeft')
  await waitProfile((value) => defaultOf(value).reasoningEffort === 'high', 'Whale dark ArrowLeft did not persist high')
  await whaleSlider.press('ArrowLeft')
  await waitProfile((value) => defaultOf(value).reasoningEffort === 'medium', 'Whale dark ArrowLeft did not persist medium')
  await page.waitForTimeout(320)
  await page.mouse.click(whaleInitialX(0.5), whaleClickY)
  await page.waitForTimeout(160)
  const whaleDarkMedium = await whaleState()
  assert.ok(whaleDarkMedium !== null && whaleDarkMedium.isDark === true && whaleDarkMedium.title === 'Medium'
    && whaleDarkMedium.keyboardFocus === false,
    'dark theme is active for the whale visual check without a keyboard-only focus ring')
  assert.match(whaleDarkMedium.cardBackground, /rgb\(22, 43, 62\)/, 'the dark whale card paints its deep-sea gradient')
  assert.equal(whaleDarkMedium.cardColor, 'rgb(233, 244, 255)', 'the dark whale card uses pale sea-foam ink')
  assert.equal(whaleDarkMedium.titleColor, 'rgb(126, 203, 255)', 'dark Medium uses the bright whale-blue title ink')
  assert.equal(whaleDarkMedium.titleWeight, '560', 'the dark whale title compensates weight 600 to 560')
  assert.equal(whaleDarkMedium.cardRadius, '18px')
  await panel.screenshot({ path: join(runRoot, 'whale-dark-medium.png') })
  await whaleSlider.press('Escape')
  await panel.waitFor({ state: 'detached' })

  await page.reload({ waitUntil: 'domcontentloaded' })
  await openWhalePanel()
  await page.waitForTimeout(300)
  const whaleReloaded = await whaleState()
  assert.ok(whaleReloaded !== null && whaleReloaded.style === 'whale' && whaleReloaded.isDark === true
    && whaleReloaded.title === 'Medium' && whaleReloaded.valueNow === whaleDarkMedium.valueNow
    && whaleReloaded.ratio === '0.5000' && whaleReloaded.state === 'idle',
    'the persisted whale style, dark theme and Medium selection survive a full real DSH reload')
  await whaleSlider.press('Escape')
  await panel.waitFor({ state: 'detached' })
  const whaleRestoreLight = await openSettingsDialog()
  await whaleRestoreLight.getByRole('button', { name: /^(浅色|Light)$/ }).click()
  await page.waitForFunction(() => !document.body.hasAttribute('data-ds-dark-theme'))
  await waitProfile((value) => value.find((entry) => entry.id === 'ui-theme')?.config.preference === 'light',
    'Light theme preference did not persist after the whale appearance check')
  await page.keyboard.press('Escape')
  await whaleRestoreLight.waitFor({ state: 'detached' })
  console.log('ok: whale light/dark tokens, dark-weight compensation and reload persistence hold in the real host')

  // ---- Ten added appearances: real settings round-trip, keyboard commit, theme surfaces, motion and reduced motion ----
  const openCompactPanel = async (style) => {
    if (!(await panel.isVisible().catch(() => false))) {
      const row = page.getByRole('menuitem', { name: /^(?:推理等级|Effort)/ })
      if (!(await row.isVisible().catch(() => false))) await modelTrigger.click({ timeout: 60000 })
      await row.click()
    }
    await panel.waitFor({ state: 'visible' })
    await panel.locator('input[type=range]:enabled').waitFor({ state: 'visible', timeout: 30000 })
    assert.equal(await panel.getAttribute('data-slider-style'), style)
  }
  const readCompactVisual = (style) => panel.evaluate((root) => {
    const surface = root.querySelector('[data-effort-surface="true"]')
    const fill = root.querySelector('[data-effort-variant-fill="true"]')
    const decor = root.querySelector('[data-effort-variant-decor="true"]')
    const wave = decor.querySelector('[data-effort-variant="wave"] i')
    const orbit = decor.querySelector('[data-effort-variant="orbit"]')
    const sweep = decor.querySelector('[data-effort-variant="sweep"]')
    const ink = decor.querySelector('[data-effort-variant="ink"]')
    const tide = decor.querySelector('[data-effort-variant="tide"]')
    const tideBubble = tide?.querySelector('i') ?? null
    const computed = getComputedStyle(root)
    const surfaceStyle = getComputedStyle(surface)
    const fillStyle = getComputedStyle(fill)
    const running = root.getAnimations({ subtree: true })
      .filter((animation) => animation.playState === 'running')
      .map((animation) => animation.animationName ?? animation.transitionProperty ?? 'unknown')
    return {
      style: root.getAttribute('data-slider-style'),
      stage: root.getAttribute('data-effort-stage'),
      isDark: document.body.hasAttribute('data-ds-dark-theme'),
      canvases: root.querySelectorAll('canvas').length,
      fillWidth: fill.style.width,
      fillBackground: fillStyle.backgroundImage,
      fillScanAnimation: getComputedStyle(fill, '::before').animationName,
      sweepCount: decor.querySelectorAll('[data-effort-variant="sweep"]').length,
      sweepAnimation: sweep === null ? null : getComputedStyle(sweep).animationName,
      sweepPlayState: sweep === null ? null : sweep.getAnimations()[0]?.playState ?? null,
      waveCount: decor.querySelectorAll('[data-effort-variant="wave"] i').length,
      waveAnimation: wave === null ? null : getComputedStyle(wave).animationName,
      orbitCount: decor.querySelectorAll('[data-effort-variant="orbit"]').length,
      orbitAnimation: orbit === null ? null : getComputedStyle(orbit).animationName,
      glintAnimation: getComputedStyle(fill, '::after').animationName,
      inkCount: decor.querySelectorAll('[data-effort-variant="ink"]').length,
      inkAnimation: ink === null ? null : getComputedStyle(ink).animationName,
      tideCount: decor.querySelectorAll('[data-effort-variant="tide"]').length,
      tideBubbles: tide?.querySelectorAll('i').length ?? 0,
      tideAnimation: tideBubble === null ? null : getComputedStyle(tideBubble).animationName,
      surfaceColor: surfaceStyle.backgroundColor,
      surfaceBackground: surfaceStyle.backgroundImage,
      surfaceBorderRadius: surfaceStyle.borderRadius,
      surfaceShadow: surfaceStyle.boxShadow,
      surfaceBackdrop: surfaceStyle.backdropFilter,
      knobRadius: computed.getPropertyValue('--v-knob-radius').trim(),
      running,
      reducedPreference: matchMedia('(prefers-reduced-motion: reduce)').matches,
      animations: root.getAnimations({ subtree: true }).map((animation) => ({
        name: animation.animationName ?? null,
        playState: animation.playState,
        currentTime: animation.currentTime,
        target: animation.effect?.target?.getAttribute?.('data-effort-variant') ?? animation.effect?.target?.className ?? null,
      })),
    }
  })
  const newStyles = ['aurora', 'pixel', 'coral', 'inset', 'orbit', 'glass', 'vinyl', 'ink', 'tide', 'origami']
  const newStyleVisuals = []
  const replayApex = async (style) => {
    const range = panel.locator('input[type=range]:enabled')
    // Re-enter MAX through the real keyboard control so finite sweep/ripple
    // effects start during this observation rather than before a slow reload.
    await range.press('Home')
    await waitProfile((value) => defaultOf(value).reasoningEffort === 'off', `${style} Home did not persist off`)
    await page.waitForFunction((wanted) => {
      const root = document.querySelector('[data-effort-panel="true"]')
      return root?.getAttribute('data-slider-style') === wanted && root?.getAttribute('data-effort-stage') === 'low'
        && root.querySelector('[data-effort-variant="sweep"]') === null
    }, style)
    await range.press('End')
    await page.waitForFunction((wanted) => {
      const root = document.querySelector('[data-effort-panel="true"]')
      return root?.getAttribute('data-slider-style') === wanted && root?.getAttribute('data-effort-stage') === 'apex'
    }, style)
    await page.waitForTimeout(240)
  }
  const captureNewStyle = async (style, theme) => {
    const before = await readCompactVisual(style)
    assert.equal(before.style, style, `${theme} ${style} is the rendered panel style`)
    assert.equal(before.stage, 'apex', `${theme} ${style} shows its maximum-tier state`)
    assert.equal(before.isDark, theme === 'dark', `${theme} ${style} follows the selected host theme`)
    assert.equal(before.canvases, 0, `${style} reuses the DOM range instead of mounting Fire WebGL`)
    assert.match(before.fillWidth, /^calc\((?:1(?:\.0+)? \* )?\(?100% - 28px\)?\)$/,
      `${theme} ${style} fill reaches the far thumb stop`)
    switch (style) {
      case 'aurora':
        assert.equal(before.sweepCount, 1, 'aurora plays its sweep at apex')
        assert.match(before.fillBackground, /linear-gradient/, 'aurora paints a gradient fill')
        assert.ok(before.sweepAnimation.endsWith('effort-aurora-sweep') && before.sweepPlayState === 'running',
          'aurora sweep is running in the real host')
        break
      case 'pixel':
        assert.equal(before.knobRadius, '3px', 'pixel uses the square knob')
        assert.match(before.fillBackground, /repeating-linear-gradient/, 'pixel paints striped blocks')
        assert.ok(before.fillScanAnimation.endsWith('effort-pixel-scan'), 'pixel scanning light runs on the fill')
        assert.ok(before.running.some((name) => name.endsWith('effort-pixel-scan')), 'pixel scan is active in the real host')
        break
      case 'coral':
        assert.equal(before.waveCount, 2, 'coral renders a paired ripple at the committed tier')
        assert.ok(before.waveAnimation.endsWith('effort-coral-ripple'))
        assert.ok(before.running.some((name) => name.endsWith('effort-coral-ripple')),
          'coral ripple is active in the real host')
        break
      case 'inset':
        assert.equal(before.knobRadius, '8px', 'inset uses its machined raised knob geometry')
        assert.match(before.surfaceShadow, /\binset\b/, 'inset surface has real recessed shadow layers')
        break
      case 'orbit':
        assert.equal(before.orbitCount, 1, 'orbit renders its active-node ring')
        assert.ok(before.orbitAnimation.endsWith('effort-orbit-spin'))
        assert.ok(before.running.some((name) => name.endsWith('effort-orbit-spin')),
          'orbit ring rotation is active in the real host')
        assert.match(before.surfaceBackground, /rgb\(15, 23, 42\)/, 'orbit keeps its deep-space card in either theme')
        break
      case 'glass':
        assert.match(before.surfaceBackdrop, /blur\(18px\)/, 'glass blurs the real surface behind it')
        assert.match(before.surfaceColor, /^rgba\(/, 'glass keeps its translucent fill')
        assert.match(before.fillBackground, /linear-gradient/, 'glass paints its blue-violet-pink tube')
        break
      case 'vinyl':
        assert.equal(before.knobRadius, '14px', 'vinyl keeps its round record knob geometry')
        assert.match(before.surfaceBackground, /radial-gradient/, 'vinyl warms its sleeve with a soft lamp glow')
        assert.match(before.fillBackground, /linear-gradient/, 'vinyl paints the brushed amber rail')
        assert.ok(before.glintAnimation.endsWith('effort-vinyl-glint'), 'vinyl runs a light glint across its grooves')
        assert.ok(before.running.some((name) => name.endsWith('effort-vinyl-glint')),
          'vinyl glint is active in the real host')
        break
      case 'ink':
        assert.equal(before.knobRadius, '6px', 'ink uses a carved square seal knob')
        assert.equal(before.inkCount, 1, 'ink renders its breathing wash halo above the default tier')
        assert.match(before.surfaceBackground, /radial-gradient/, 'ink lays down paper grain as a real background')
        assert.match(before.fillBackground, /linear-gradient/, 'ink paints the tapered brush strokes')
        assert.ok(before.inkAnimation.endsWith('effort-ink-breathe'), 'ink breathes its wash halo')
        assert.ok(before.running.some((name) => name.endsWith('effort-ink-breathe')),
          'ink halo is active in the real host')
        break
      case 'tide':
        assert.match(before.knobRadius, /^56% 44% 52% 48% \/ 60%/, 'tide shapes an organic sea-glass pebble')
        assert.equal(before.tideCount, 1, 'tide renders its bubble field above the default tier')
        assert.equal(before.tideBubbles, 3, 'tide shows three rising bubbles')
        assert.match(before.surfaceBackground, /radial-gradient/, 'tide adds light from the surface above')
        assert.match(before.fillBackground, /linear-gradient/, 'tide paints the luminous teal rail')
        assert.ok(before.fillScanAnimation.endsWith('effort-tide-wave'), 'tide streams foam waves along its fill')
        assert.ok(before.tideAnimation.endsWith('effort-tide-bubble'), 'tide bubbles rise around the pebble')
        assert.ok(before.running.some((name) => name.endsWith('effort-tide-wave'))
          && before.running.some((name) => name.endsWith('effort-tide-bubble')),
        'tide waves and bubbles are active in the real host')
        break
      case 'origami':
        assert.equal(before.knobRadius, '4px 15px 4px 15px', 'origami folds a gem-cut kite knob')
        assert.equal(before.sweepCount, 1, 'origami plays an iridescent sweep at apex')
        assert.ok(before.sweepAnimation.endsWith('effort-aurora-sweep') && before.sweepPlayState === 'running',
          'origami reuses the running apex sweep with its own facets')
        assert.match(before.surfaceBackground, /linear-gradient/, 'origami layers folded paper planes')
        assert.match(before.fillBackground, /linear-gradient/, 'origami paints its faceted ribbon')
        assert.ok(before.glintAnimation.endsWith('effort-origami-glint'), 'origami glints diagonally across its folds')
        assert.ok(before.running.some((name) => name.endsWith('effort-origami-glint')),
          'origami glint is active in the real host')
        break
    }
    const file = join(runRoot, `live-style-${style}-${theme}-max.png`)
    await panel.screenshot({ path: file })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    const reduced = await readCompactVisual(style)
    assert.deepEqual(reduced.running, [], `${style} stops decorative animations under prefers-reduced-motion`)
    await page.emulateMedia({ reducedMotion: 'no-preference' })
    newStyleVisuals.push({ style, theme, file, before, reduced })
    console.log(`ok: real host ${theme} ${style} MAX paints its own styled surface and respects reduced motion`)
  }
  for (const style of newStyles) {
    await styleConfig(style)
    await openCompactPanel(style)
    await replayApex(style)
    await captureNewStyle(style, 'light')
    await waitProfile((value) => defaultOf(value).reasoningEffort === 'max', `${style} End did not persist max`)
    await page.keyboard.press('Escape')
    await panel.waitFor({ state: 'detached' })
  }
  const darkNewStylesDialog = await openSettingsDialog()
  await darkNewStylesDialog.getByRole('button', { name: /^(深色|Dark)$/ }).click()
  await page.waitForFunction(() => document.body.hasAttribute('data-ds-dark-theme'))
  await waitProfile((value) => value.find((entry) => entry.id === 'ui-theme')?.config.preference === 'dark',
    'Dark theme preference did not persist before the ten-style appearance check')
  await page.keyboard.press('Escape')
  await darkNewStylesDialog.waitFor({ state: 'detached' })
  for (const style of newStyles) {
    await styleConfig(style)
    await openCompactPanel(style)
    await replayApex(style)
    await captureNewStyle(style, 'dark')
    await waitProfile((value) => defaultOf(value).reasoningEffort === 'max', `${style} dark End did not persist max`)
    await page.keyboard.press('Escape')
    await panel.waitFor({ state: 'detached' })
  }
  const finalLightDialog = await openSettingsDialog()
  await finalLightDialog.getByRole('button', { name: /^(浅色|Light)$/ }).click()
  await waitProfile((value) => value.find((entry) => entry.id === 'ui-theme')?.config.preference === 'light',
    'Light theme preference did not persist after the ten-style appearance check')
  await page.keyboard.press('Escape')
  await finalLightDialog.waitFor({ state: 'detached' })
  await page.waitForFunction(() => !document.body.hasAttribute('data-ds-dark-theme'))

  await styleConfig('native')
  await page.screenshot({ path: join(runRoot, 'settings-after-changing.png') })
  assert.equal(await panel.count(), 0, 'native mode removes the custom panel')
  const nativeEffortRow = page.getByRole('menuitem', { name: /^(推理等级|Effort)/ })
  // The DSH root menu was already open behind the custom panel. Check its
  // state before toggling the trigger, otherwise a second click closes it.
  if (!(await nativeEffortRow.isVisible().catch(() => false))) await modelTrigger.click()
  await nativeEffortRow.waitFor({ state: 'visible' })
  await page.evaluate(() => {
    window.__dshNativeClickReachedDocument = false
    document.addEventListener('click', () => { window.__dshNativeClickReachedDocument = true }, { once: true })
  })
  await nativeEffortRow.click()
  const nativeEvent = await page.evaluate(() => window.__dshNativeClickReachedDocument)
  assert.equal(nativeEvent, true, 'native Effort row click reaches the DSH event path')
  const nativeOptions = page.getByRole('menuitemradio')
  await nativeOptions.first().waitFor({ state: 'visible' })
  assert.ok(await nativeOptions.count() >= 2, 'native DSH Effort pane shows its real selectable levels')
  const nativeHigh = page.getByRole('menuitemradio', { name: /^High$/i })
  await nativeHigh.click()
  await waitProfile((value) => defaultOf(value).reasoningEffort === 'high',
    'Native DSH Effort selection did not persist high')
  assert.equal(await page.locator('[data-effort-panel="true"]').count(), 0,
    'native mode does not replace the DSH-provided Effort control')

  const readFireVisual = () => panel.evaluate((root) => {
    const surface = root.querySelector('[data-effort-surface="true"]')
    const track = root.querySelector('[data-effort-track="true"]')
    const trackBg = track.querySelector('[class*="_trackBg"]')
    const glow = root.firstElementChild
    const label = root.querySelector('[class*="_labelText"]')
    const status = root.querySelector('[class*="_status"]')
    const activeLabel = root.querySelector('[class*="_levelLabelActive"]')
    const activeDot = root.querySelector('[class*="_dotActive"]')
    const help = root.querySelector('[class*="_help"]')
    const surfaceStyle = getComputedStyle(surface)
    const glowStyle = getComputedStyle(glow)
    const statusStyle = getComputedStyle(status)
    const trackStyle = getComputedStyle(track)
    const dotStyle = getComputedStyle(activeDot)
    const helpStyle = getComputedStyle(help)
    return {
      isDark: document.body.hasAttribute('data-ds-dark-theme'),
      style: root.getAttribute('data-slider-style'),
      hasVisualVariant: root.hasAttribute('data-effort-visual-variant'),
      hasVariantFill: root.querySelector('[data-effort-variant-fill="true"]') !== null,
      canvases: root.querySelectorAll('canvas').length,
      surfaceBackgroundImage: surfaceStyle.backgroundImage,
      surfaceBoxShadow: surfaceStyle.boxShadow,
      surfaceBorderRadius: surfaceStyle.borderRadius,
      glowBackgroundImage: glowStyle.backgroundImage,
      glowOpacity: glowStyle.opacity,
      labelColor: getComputedStyle(label).color,
      statusColor: statusStyle.color,
      statusFontFamily: statusStyle.fontFamily,
      statusFontStyle: statusStyle.fontStyle,
      statusTextShadow: statusStyle.textShadow,
      activeLabelColor: getComputedStyle(activeLabel).color,
      trackBackgroundColor: trackStyle.backgroundColor,
      trackBorderColor: trackStyle.borderTopColor,
      trackBorderRadius: trackStyle.borderRadius,
      trackBgImage: getComputedStyle(trackBg).backgroundImage,
      dotBackground: dotStyle.backgroundColor,
      dotBoxShadow: dotStyle.boxShadow,
      helpColor: helpStyle.color,
      helpBackground: helpStyle.backgroundColor,
      helpBorderColor: helpStyle.borderTopColor,
      helpBorderRadius: helpStyle.borderRadius,
    }
  })
  const assertFireStyled = (visual, theme) => {
    assert.equal(visual.style, 'fire', `${theme}: the fire panel is the rendered style`)
    assert.equal(visual.isDark, theme === 'dark', `${theme}: the selected host theme is active for fire`)
    assert.equal(visual.hasVisualVariant, false, `${theme}: fire never opts into the --v-* compact-variant layer`)
    assert.equal(visual.hasVariantFill, false, `${theme}: fire keeps its own track instead of variant fills`)
    assert.equal(visual.canvases, 1, `${theme}: fire still mounts its WebGL renderer`)
    assert.equal(visual.surfaceBackgroundImage,
      'linear-gradient(160deg, rgb(14, 10, 22) 0%, rgb(20, 14, 32) 50%, rgb(12, 8, 24) 100%)',
      `${theme}: fire keeps its own dark-card gradient instead of losing it to undefined --v-* variables`)
    assert.equal(visual.surfaceBorderRadius, '13px', `${theme}: fire keeps its card radius`)
    assert.match(visual.surfaceBoxShadow, /rgba\(0, 0, 0, 0\.5\) 0px 8px 32px 0px/,
      `${theme}: fire keeps its card shadow`)
    assert.match(visual.glowBackgroundImage, /linear-gradient/, `${theme}: fire keeps its purple glow`)
    assert.equal(visual.glowOpacity, '0.6', `${theme}: fire glow keeps its opacity`)
    assert.equal(visual.labelColor, 'rgb(136, 128, 160)', `${theme}: fire label uses its own muted purple ink`)
    assert.equal(visual.statusColor, 'rgb(216, 180, 254)', `${theme}: fire apex status keeps its lavender ink`)
    assert.equal(visual.statusFontStyle, 'italic', `${theme}: fire status keeps its italic display type`)
    assert.match(visual.statusFontFamily, /Georgia/, `${theme}: fire status keeps its serif family`)
    assert.notEqual(visual.statusTextShadow, 'none', `${theme}: fire apex status keeps its glow`)
    assert.equal(visual.activeLabelColor, 'rgb(192, 132, 252)', `${theme}: fire active scale label stays lit`)
    assert.equal(visual.trackBackgroundColor, 'rgb(8, 5, 14)', `${theme}: fire keeps its dark track bed`)
    assert.equal(visual.trackBorderColor, 'rgba(168, 85, 247, 0.08)', `${theme}: fire keeps its track hairline`)
    assert.equal(visual.trackBorderRadius, '8px', `${theme}: fire keeps its rounded track corners`)
    assert.equal(visual.trackBgImage, 'linear-gradient(135deg, rgb(12, 5, 24), rgb(6, 3, 12))',
      `${theme}: fire keeps its track gradient layer`)
    assert.equal(visual.dotBackground, 'rgb(192, 132, 252)', `${theme}: fire active tick stays visible`)
    assert.equal(visual.dotBoxShadow, 'rgba(168, 85, 247, 0.9) 0px 0px 8px 0px',
      `${theme}: fire active tick keeps its glow`)
    assert.equal(visual.helpColor, 'rgb(136, 128, 160)', `${theme}: fire help button keeps its icon ink`)
    assert.equal(visual.helpBackground, 'rgba(168, 85, 247, 0.08)', `${theme}: fire help button keeps its tinted surface`)
    assert.equal(visual.helpBorderColor, 'rgba(168, 85, 247, 0.18)', `${theme}: fire help button keeps its border tint`)
    assert.equal(visual.helpBorderRadius, '50%', `${theme}: fire help button stays circular`)
  }
  await styleConfig('fire')
  await modelTrigger.click()
  await page.getByRole('menuitem', { name: /^(推理等级|Effort)/ }).click()
  await panel.waitFor({ state: 'visible' })
  assert.equal(await panel.getAttribute('data-slider-style'), 'fire', 'live switch restores the original fire panel')
  assert.equal(await panel.locator('canvas').count(), 1, 'fire style mounts the WebGL renderer')
  await page.waitForFunction(() => document.querySelector('[data-effort-panel="true"] input[type=range]:enabled') !== null)
  await panel.locator('input[type=range]').press('End')
  await waitProfile((value) => defaultOf(value).reasoningEffort === 'max', 'fire End did not persist max')
  await page.waitForFunction(() => {
    const root = document.querySelector('[data-effort-panel="true"]')
    return root?.getAttribute('data-slider-style') === 'fire'
      && root.querySelector('[class*="_statusGlow"]') !== null
      && root.querySelector('[class*="_levelLabelActive"]')?.textContent === 'MAX'
      && root.querySelector('[class*="_dotActive"]') !== null
  })
  // The label/tick color transitions take 150–250 ms after the real write lands.
  await page.waitForTimeout(320)
  const fireLightVisual = await readFireVisual()
  assertFireStyled(fireLightVisual, 'light')
  await panel.screenshot({ path: join(runRoot, 'live-style-fire-light-max.png') })
  console.log('ok: real host light theme keeps the fire card, type, track, ticks and controls styled')
  await panel.getByRole('button', { name: /排查帮助|Troubleshooting/ }).click()
  assert.equal(await panel.getByRole('tooltip').isVisible(), true)
  const liveTooltip = await panel.getByRole('tooltip').innerText()
  assert.ok(liveTooltip.includes('生效方言 effort（来源：默认方言）') && liveTooltip.includes('推理供给已开启'),
    'the real panel help shows live provisioning facts from the Host-synced config refs')
  await panel.getByRole('button', { name: /排查帮助|Troubleshooting/ }).click()
  await page.reload({ waitUntil: 'domcontentloaded' })
  await modelTrigger.click({ timeout: 60000 })
  await page.getByRole('menuitem', { name: /^(推理等级|Effort)/ }).click()
  await panel.waitFor({ state: 'visible' })
  assert.equal(await panel.getAttribute('data-slider-style'), 'fire', 'the changed fire style survives a full DSH reload')
  assert.equal(await panel.locator('canvas').count(), 1)
  await panel.locator('input[type=range]:enabled').waitFor({ state: 'visible', timeout: 30000 })
  await page.waitForFunction(() => {
    const root = document.querySelector('[data-effort-panel="true"]')
    return root?.getAttribute('data-slider-style') === 'fire'
      && root.querySelector('[class*="_statusGlow"]') !== null
      && root.querySelector('[class*="_levelLabelActive"]')?.textContent === 'MAX'
  })
  await page.waitForTimeout(320)
  const fireReloadedLight = await readFireVisual()
  assertFireStyled(fireReloadedLight, 'light')
  await panel.locator('input[type=range]').press('Escape')
  await panel.waitFor({ state: 'detached' })
  const fireDarkDialog = await openSettingsDialog()
  await fireDarkDialog.getByRole('button', { name: /^(深色|Dark)$/ }).click()
  await page.waitForFunction(() => document.body.hasAttribute('data-ds-dark-theme'))
  await waitProfile((value) => value.find((entry) => entry.id === 'ui-theme')?.config.preference === 'dark',
    'Dark theme preference did not persist before the fire appearance check')
  await page.keyboard.press('Escape')
  await fireDarkDialog.waitFor({ state: 'detached' })
  await modelTrigger.click({ timeout: 60000 })
  await page.getByRole('menuitem', { name: /^(推理等级|Effort)/ }).click()
  await panel.waitFor({ state: 'visible' })
  await page.waitForFunction(() => document.querySelector('[data-effort-panel="true"] input[type=range]:enabled') !== null)
  await page.waitForFunction(() => {
    const root = document.querySelector('[data-effort-panel="true"]')
    return root?.getAttribute('data-slider-style') === 'fire'
      && root.querySelector('[class*="_statusGlow"]') !== null
      && root.querySelector('[class*="_levelLabelActive"]')?.textContent === 'MAX'
  })
  await page.waitForTimeout(320)
  const fireDarkVisual = await readFireVisual()
  assertFireStyled(fireDarkVisual, 'dark')
  assert.deepEqual(
    Object.fromEntries(Object.entries(fireDarkVisual).filter(([key]) => key !== 'isDark')),
    Object.fromEntries(Object.entries(fireReloadedLight).filter(([key]) => key !== 'isDark')),
    'fire keeps the same self-contained palette in both host themes',
  )
  await panel.screenshot({ path: join(runRoot, 'live-style-fire-dark-max.png') })
  console.log('ok: real host dark theme keeps the same self-contained fire appearance')
  await panel.locator('input[type=range]').press('Escape')
  await panel.waitFor({ state: 'detached' })
  const fireLightAgainDialog = await openSettingsDialog()
  await fireLightAgainDialog.getByRole('button', { name: /^(浅色|Light)$/ }).click()
  await page.waitForFunction(() => !document.body.hasAttribute('data-ds-dark-theme'))
  await waitProfile((value) => value.find((entry) => entry.id === 'ui-theme')?.config.preference === 'light',
    'Light theme preference did not persist after the fire appearance check')
  await page.keyboard.press('Escape')
  await fireLightAgainDialog.waitFor({ state: 'detached' })

  const changed = await profile()
  changed.find((entry) => entry.id === 'ui-effort-slider').config.defaultDialect = 'qwen'
  await writeFile(profilePath, stringify(changed), 'utf8')
  await waitProfile((value) => piAiOf(value).models[0].compat.thinkingFormat === 'qwen', 'Live dialect update did not reach the provider')
  assert.deepEqual(pageErrors, [], 'real app has no uncaught browser errors')
  await writeFile(join(workRoot, process.env.DSH_TEST_COINSTALL === '1' ? 'latest-coinstall.json' : 'latest.json'), JSON.stringify({
    dsh: runtimeManifest.version, package: packageManifest.version, runDirectory: runRoot,
    isolatedWorkspace: true,
    hostProvisioning: true, scopedClientBoot: true, keyboardSelection: true, persistedSelection: true,
    sliderStylePersistence: true, liveSliderStyleSwitch: true, nativeEffortPicker: true,
     claudeStyleReload: true, lightTheme: true, darkTheme: true, ultraNarrowViewport: true,
    rippleStyleReload: true, ripplePointerClick: true, rippleDragApex: true, rippleReducedMotion: true,
    ripplePalette: { dark: darkRipplePalette, light: lightRipplePalette, darkPixels: afterRelease, lightPixels: lightRipplePixels },
    codexStyleReload: true, codexPointerPreview: true, codexKeyboardReset: true, codexReducedMotion: true,
    codexPalette: { lightMax: codexLightPalette, lightMedium: codexLightMedium, darkMax: codexDarkPalette },
    codexReduced: codexReducedMotion,
    fishStyleReload: true, fishLongPressGrabbed: true, fishKeyboardHold: true, fishReducedMotion: true,
    fishPalette: {
      lightMax: fishInitial, lightMedium: fishLightMedium, lightPressing: fishPressing,
      lightGrabbed: fishLightGrabbed, lightSwing: fishLightSwing, lightDragging: fishDragging,
      darkMedium: fishDarkMedium, darkGrabbed: fishDarkGrabbed, reducedGrabbed: fishReducedGrabbed,
    },
    whaleStyleReload: true, whalePointerDrag: true, whaleReducedMotion: true,
    whalePalette: {
      lightMedium: whaleInitial, lightMax: whaleMax, lightDragging: whaleDragging,
      lightDragged: whaleDragged, lightOff: whaleOff, lightReset: whaleReset,
      darkMedium: whaleDarkMedium, reducedMax: whaleReduced, reloaded: whaleReloaded,
    },
    newStyleVisuals,
    fireThemes: { light: fireReloadedLight, dark: fireDarkVisual },
    modelPreserved: true, narrowViewport: true, liveDialectUpdate: true, mouseSelection: true,
    outsideClick: true, coinstalled: process.env.DSH_TEST_COINSTALL === '1', browserErrors: pageErrors,
    scope: 'Plugin configuration, DSH native Effort selection, Fire/Matrix/Ripple/Codex/Big Fat Fish/Little Whale/Aurora/Pixel/Coral/Inset/Orbit/Glass/Vinyl/Ink/Tide/Origami appearance in light and dark themes, theme tokens, model directory and Session selection; no model generation request was sent.',
  }, null, 2), 'utf8')
  console.log(`ALL LIVE DSH ${dshVersion} PROFILE CHECKS PASSED`)
} catch (error) {
  if (page !== undefined && !page.isClosed()) {
    const pointerTrace = await page.evaluate(() => window.__effortPointerTrace ?? [])
    await writeFile(join(runRoot, 'pointer-trace.json'), JSON.stringify(pointerTrace, null, 2), 'utf8')
    await page.screenshot({ path: join(runRoot, 'failure.png') })
    const accessibility = await page.locator('body').ariaSnapshot()
    await writeFile(join(runRoot, 'failure.aria.yml'), accessibility, 'utf8')
    console.error(accessibility)
  }
  console.error('Uncaught browser errors:', pageErrors)
  console.error((await readServerLog()).slice(-12000))
  throw error
} finally {
  await browser?.close()
  if (server.exitCode === null) {
    const stopped = new Promise((resolveStopped) => server.once('exit', resolveStopped))
    server.kill('SIGTERM')
    await Promise.race([stopped, delay(5000)])
    if (server.exitCode === null) server.kill('SIGKILL')
  }
  try {
    const persisted = shellServer ? await readFile(serverLogFile, 'utf8') : serverLog.join('')
    await writeFile(join(runRoot, 'server.log'), persisted, 'utf8')
  } catch (error) {
    // 诊断文件写失败不能掩盖真正的断言失败。
    console.warn('failed to persist server log:', error.message)
  }
}
