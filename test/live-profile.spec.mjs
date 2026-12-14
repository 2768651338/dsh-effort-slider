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
const dshVersion = process.env.DSH_TEST_VERSION ?? '0.3.0-rc.1'
assert.match(dshVersion, /^\d+\.\d+\.\d+(?:-[\w.]+)?$/)
const workRoot = join(testWorkspace, 'live-dsh', dshVersion)
await mkdir(workRoot, { recursive: true })
const runRoot = await mkdtemp(join(workRoot, 'run-'))
const runtimeRoot = join(testWorkspace, 'runtimes', dshVersion)
const runtimeBin = join(runtimeRoot, 'node_modules', '@deepseek-ai', 'dsh', 'lib', 'bin.js')
await mkdir(processTemp, { recursive: true })
const documentsDirectory = join(runRoot, 'documents')
await mkdir(documentsDirectory)
const env = { ...process.env, DSH_HOME: join(runRoot, 'home'), TEMP: processTemp, TMP: processTemp, TMPDIR: processTemp }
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
  { id: 'ui-effort-slider', config: { defaultDialect: 'deepseek', debugReport: true } },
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
    const value = await profile()
    if (predicate(value)) return value
    await delay(100)
  }
  throw new Error(message)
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
  assert.equal(piAiOf(supplied).models[0].compat.thinkingFormat, 'deepseek')
  console.log('ok: real SettingsForms provisioning persists the model effort dictionary and dialect')

  browser = await chromium.launch({ headless: true, env, channel: process.platform === 'win32' ? 'msedge' : undefined })
  page = await browser.newPage({ viewport: { width: 1280, height: 900 }, locale: 'zh-CN' })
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
  const modelTrigger = page.getByRole('button', { name: /(?:选择模型，当前|Select model, current) DeepSeek Chat/ })
  await modelTrigger.click({ timeout: 60000 })
  assert.ok((await stat(join(documentsDirectory, 'deepseek-harness', 'default-workspace'))).isDirectory(),
    'DSH creates its real workspace inside the isolated run directory')
  await page.getByRole('menuitem', { name: /^(推理等级|Effort)/ }).click()
  const panel = page.locator('[data-effort-panel="true"]')
  await panel.waitFor({ state: 'visible' })
  const slider = panel.locator('input[type="range"]')
  const readySlider = panel.locator('input[type="range"]:enabled')
  await readySlider.waitFor({ state: 'visible' })
  assert.equal(await slider.isEnabled(), true)
  await slider.press('End')
  await waitProfile((value) => defaultOf(value).reasoningEffort === 'max', 'Real session.selectModel did not persist max')
  assert.equal(await panel.isVisible(), true, 'native input focus must keep the official menu open')
  assert.equal(defaultOf(await profile()).model, 'deepseek-chat')
  assert.equal(defaultOf(await profile()).provider, 'release-deepseek')
  await readySlider.waitFor({ state: 'visible' })
  assert.equal(Number(await slider.inputValue()), 100, 'directory refresh restores the selected max level')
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
  await writeFile(join(runRoot, 'pointer-trace.json'), JSON.stringify(
    await page.evaluate(() => window.__effortPointerTrace ?? []), null, 2), 'utf8')
  await page.mouse.click(10, 10)
  await panel.waitFor({ state: 'detached' })
  await modelTrigger.click()
  await page.getByRole('menuitem', { name: /^(推理等级|Effort)/ }).click()
  await readySlider.waitFor({ state: 'visible' })
  console.log('ok: outside click closes the panel')
  console.log('ok: real mouse drag persists off and max')
  const colors = await modelTrigger.evaluate((trigger) => [...trigger.children]
    .filter((child) => child.tagName === 'SPAN').map((child) => child.style.color))
  assert.equal(colors[0], '', 'model label keeps its own styling')
  assert.notEqual(colors[1], '', 'effort caption is colored')
  await panel.getByRole('button', { name: /排查帮助|Troubleshooting/ }).click()
  assert.equal(await panel.getByRole('tooltip').isVisible(), true)
  await panel.getByRole('button', { name: /排查帮助|Troubleshooting/ }).click()
  // Moving focus from the slider commits its value once more. Wait for that
  // real directory refresh before recording the completed panel state.
  await readySlider.waitFor({ state: 'visible' })
  await panel.getByText('Ultracode', { exact: true }).waitFor({ state: 'visible' })
  await page.screenshot({ path: join(runRoot, 'desktop.png') })
  console.log('ok: real DSH UI loads the scoped plugin and keyboard selection persists without changing the model')

  await page.reload({ waitUntil: 'domcontentloaded' })
  await modelTrigger.click({ timeout: 60000 })
  await page.getByRole('menuitem', { name: /^(推理等级|Effort)/ }).click()
  await panel.waitFor({ state: 'visible' })
  await readySlider.waitFor({ state: 'visible' })
  assert.equal(Number(await slider.inputValue()), 100, 'reloading the real app retains max')
  await page.setViewportSize({ width: 390, height: 844 })
  await slider.press('Home')
  await waitProfile((value) => defaultOf(value).reasoningEffort === 'off', 'Real session.selectModel did not persist off')
  await readySlider.waitFor({ state: 'visible' })
  assert.equal(Number(await slider.inputValue()), 0, 'directory refresh restores the selected off level')
  const bounds = await panel.boundingBox()
  assert.ok(bounds.x >= 0 && bounds.x + bounds.width <= 390, 'panel stays inside a narrow viewport')
  await page.screenshot({ path: join(runRoot, 'mobile.png') })
  await slider.press('Escape')
  await panel.waitFor({ state: 'detached' })
  console.log('ok: selection survives reload; narrow viewport and Escape work in the real app')

  const changed = await profile()
  changed.find((entry) => entry.id === 'ui-effort-slider').config.defaultDialect = 'qwen'
  await writeFile(profilePath, stringify(changed), 'utf8')
  await waitProfile((value) => piAiOf(value).models[0].compat.thinkingFormat === 'qwen', 'Live dialect update did not reach the provider')
  assert.deepEqual(pageErrors, [], 'real app has no uncaught browser errors')
  await writeFile(join(workRoot, process.env.DSH_TEST_COINSTALL === '1' ? 'latest-coinstall.json' : 'latest.json'), JSON.stringify({
    dsh: runtimeManifest.version, package: packageManifest.version, runDirectory: runRoot,
    isolatedWorkspace: true,
    hostProvisioning: true, scopedClientBoot: true, keyboardSelection: true, persistedSelection: true,
    modelPreserved: true, narrowViewport: true, liveDialectUpdate: true, mouseSelection: true,
    outsideClick: true, coinstalled: process.env.DSH_TEST_COINSTALL === '1', browserErrors: pageErrors,
    scope: 'Configuration, model directory and Session selection; no model generation request was sent.',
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
