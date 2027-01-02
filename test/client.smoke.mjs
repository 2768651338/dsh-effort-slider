/**
 * dsh-effort-slider 客户端冒烟测试（适配 DSH 0.2.0 的 modelDirectories 共享目录
 * 与会话目录新形状：0.2.0 起 SessionListState 移除 current 字段，当前会话
 * 由 retainedBy.mainView > 0 判定）：在 jsdom 中执行 lib/client.js 工厂，
 * 模拟点击模型菜单「推理等级」行，验证 Effort 面板挂载、目录加载、OFF/MAX
 * 刻度、档位状态、拖动节流写入 + 松手吸附，以及关闭/卸载回收。
 * 另覆盖评估报告的异常路径：状态三分支 overlay（P0-1）、写入失败反馈（P1-1）、
 * 未知文案诊断 warn（P1-2①）、着色文本校验（P2-3）、面板跟随/Esc/toggle（P2-2）、
 * 双语文案（P2-4）、刻度对齐公式（P2-5）、aria 标注（P2-6）、双写路径钉测（P2-8）、
 * 不支持提示旁的排查引导（P3-1）、「?」排查提示开合与双语路由点名（P3-2）。
 * 运行：node test/client.smoke.mjs
 */
import { readFileSync } from 'node:fs'
import { JSDOM } from 'jsdom'
import * as React from 'react'
import * as ReactDOMClient from 'react-dom/client'
import * as jsxRuntime from 'react/jsx-runtime'

let failures = 0
function assert(cond, msg) {
  if (!cond) { failures++; console.error('FAIL:', msg) }
  else console.log('ok:', msg)
}

const dom = new JSDOM('<!doctype html><html><body><div id="menu"><button role="menuitem"><span>推理等级</span><span>High</span></button></div><button aria-haspopup="menu" aria-label="选择模型，当前 m，推理等级 High"><span>m</span><span>High</span></button></body></html>', {
  pretendToBeVisual: true,
})
const { window } = dom
globalThis.window = window
globalThis.document = window.document
// P2-4：面板文案按 <html lang> 取语言；锁定中文以匹配下面的中文断言（en 场景单独测）。
document.documentElement.lang = 'zh-CN'
globalThis.HTMLElement = window.HTMLElement
globalThis.HTMLInputElement = window.HTMLInputElement
globalThis.MouseEvent = window.MouseEvent
globalThis.Event = window.Event
globalThis.ResizeObserver = class { observe() {} disconnect() {} }
if (typeof window.MutationObserver !== 'undefined') globalThis.MutationObserver = window.MutationObserver
globalThis.requestAnimationFrame = (cb) => window.setTimeout(() => cb(performance.now()), 16)
globalThis.cancelAnimationFrame = (id) => window.clearTimeout(id)
// react-dom is imported before the jsdom globals exist. Its focus polyfill then
// expects the legacy attachEvent hooks when the ripple range focuses itself.
// jsdom does not implement the IE hook; harmless no-ops keep that path quiet.
window.HTMLElement.prototype.attachEvent = () => {}
window.HTMLElement.prototype.detachEvent = () => {}

// ---- 捕获 __ModuleLoader__ 注册 ----
let registered = null
window.__ModuleLoader__ = { load: (handoff) => { registered = handoff } }

// A co-installed legacy package may leave its own style tag with the old
// unscoped ownership keys. Reproduce that state before loading our factory.
const legacyStyle = document.createElement('style')
legacyStyle.dataset.plugin = 'dsh-effort-slider'
legacyStyle.dataset.pluginCss = 'dsh-effort-slider/effort.module.css'
legacyStyle.textContent = '.legacy-effort-sentinel{color:red}'
document.head.appendChild(legacyStyle)

// ---- 执行构建产物（脚本阶段只注册工厂） ----
const code = readFileSync(new URL('../lib/client.js', import.meta.url), 'utf8')
new Function('window', code)(window)
assert(registered !== null && registered.id === '@txc2768651338/dsh-effort-slider', 'factory registered as @txc2768651338/dsh-effort-slider')

// ---- 材质化工厂（任何超出平台基座的 require 都会抛错：产物不得依赖 DSH 运行时模块）----
const requireStub = (spec) => {
  if (spec === 'react') return React
  if (spec === 'react-dom/client') return ReactDOMClient
  if (spec === 'react/jsx-runtime') return jsxRuntime
  throw new Error('unexpected require: ' + spec)
}
const exportsObj = registered.factory(requireStub)
assert(JSON.stringify(exportsObj.inject) === JSON.stringify(['sessions', 'modelDirectories']), 'inject = [sessions, modelDirectories]')
assert(typeof exportsObj.apply === 'function', 'apply is a function')
const scopedPlugin = '@txc2768651338/dsh-effort-slider'
const scopedCssId = scopedPlugin + '/effort.module.css'
const ownStyle = document.querySelector('style[data-plugin="' + scopedPlugin + '"]')
assert(ownStyle !== null && ownStyle.dataset.pluginCss === scopedCssId, 'CSS injected via scoped <style data-plugin>')
assert(legacyStyle.isConnected && legacyStyle.textContent === '.legacy-effort-sentinel{color:red}', 'legacy unscoped style tag is left for its owner untouched')
const originalCss = ownStyle.textContent
assert(originalCss !== legacyStyle.textContent && originalCss.includes('.'), 'scoped style contains its own stylesheet')
assert(!originalCss.includes('[data-slider-style]')
  && originalCss.includes('[data-effort-visual-variant]'),
  'shared compact-variant --v-* rules are scoped by data-effort-visual-variant, never by bare data-slider-style')
assert(originalCss.includes('data-slider-style=aurora') && originalCss.includes('data-slider-style=origami'),
  'each added appearance keeps its own data-slider-style rules')
ownStyle.textContent = '/* stale HMR copy */'
registered.factory(requireStub)
assert(ownStyle.textContent === originalCss, 'hot reevaluation refreshes the existing scoped style tag')
assert(document.querySelectorAll('style[data-plugin-css="' + scopedCssId + '"]').length === 1, 'scoped CSS injection is idempotent')

// ---- 伪 modelDirectories：一份可观察的每会话共享目录 ----
function createDirectory(initial) {
  let state = initial
  const listeners = new Set()
  const selections = []
  return {
    selections,
    store: {
      getSnapshot: () => state,
      subscribe: (fn) => { listeners.add(fn); return () => listeners.delete(fn) },
    },
    async load() { return state },
    /** 模拟官方 ModelDirectory.select：写入后宿主投影回流到同一份 store。 */
    async select(selection) {
      selections.push(selection)
      state = { ...state, current: { ...selection }, status: 'ready' }
      for (const fn of Array.from(listeners)) fn()
    },
    set(next) {
      state = next
      for (const fn of Array.from(listeners)) fn()
    },
  }
}

const directory = createDirectory({
  current: { provider: 'p1', model: 'm1', reasoningEffort: 'ultra' },
  groups: [{
    id: 'p1',
    models: [{
      id: 'm1',
      reasoning: {
        efforts: [
          { id: 'low', name: 'Low' },
          { id: 'medium', name: 'Medium' },
          { id: 'high', name: 'High' },
          { id: 'ultra', name: 'Ultracode' },
        ],
        defaultEffort: 'low',
      },
    }],
  }],
  status: 'ready',
})

// 0.2.0 会话目录形状：无 current 字段，当前会话 = retainedBy.mainView > 0 的行。
const sessions = { list: { getSnapshot: () => ({ ids: ['sess-1'], byId: { 'sess-1': { id: 'sess-1', retainedBy: { mainView: 1 } } }, phase: 'ready' }) } }
let disposer = null
const ctx = {
  get: (name) => (name === 'sessions' ? sessions : name === 'modelDirectories' ? { directoryFor: () => directory } : undefined),
  effect: (fn) => { disposer = fn() },
}

exportsObj.apply(ctx)
const host = document.querySelector('[data-effort-slider-host]')
assert(host !== null, 'host anchor div attached')
let row = document.querySelector('#menu button')

// ---- 点击「推理等级」行 ----
row.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }))
await new Promise((resolve) => setTimeout(resolve, 120))

const panel = host.querySelector('[data-effort-panel="true"]')
assert(panel !== null, 'panel rendered after intercept click')
assert(window.getComputedStyle(panel).position === 'absolute', 'panel resolves positioned styles from own scoped stylesheet')
const rowSpans = row.querySelectorAll('span')
const valueSpanRef = { current: rowSpans[1] }
const trigger = document.querySelector('button[aria-haspopup="menu"]')
const triggerDirectSpans = Array.from(trigger?.children ?? []).filter((child) => child.tagName === 'SPAN' && (child.textContent ?? '').trim().length > 0)
const triggerEffort = triggerDirectSpans[triggerDirectSpans.length - 1]
if (panel !== null) {
  assert((panel.textContent ?? '').includes('Effort'), 'panel shows Effort label')
  assert((panel.textContent ?? '').includes('Ultracode'), 'status shows current effort Ultracode')
  assert((panel.textContent ?? '').includes('OFF'), 'scale shows OFF label')
  assert((panel.textContent ?? '').includes('MAX'), 'scale shows MAX label')
  assert((panel.textContent ?? '').includes('Medium') && (panel.textContent ?? '').includes('High'), 'middle level names visible')
  const range = panel.querySelector('input[type="range"]')
  assert(range !== null && range.min === '0' && range.max === '100' && range.step === '1' && range.disabled === false, 'slider enabled 0..100 step 1')
  assert(panel.querySelector('canvas') !== null, 'fire canvas mounted')
  // P2-6：读屏可命名 + 档位名播报（而非裸数字）。
  assert(range !== null && range.getAttribute('aria-label') === '思考强度', 'slider has an accessible name (P2-6)')
  assert(range?.getAttribute('aria-valuetext') === 'Ultracode', 'aria-valuetext reports the current effort name (P2-6)')
  // P2-5：刻度点/标签按 thumb 行程布点（起点 = 半 thumb 14px，行程 = 100% - 28px）。
  const calcTicks = Array.from(panel.querySelectorAll('span')).filter((s) => (s.getAttribute('style') ?? '').includes('calc(14px'))
  assert(calcTicks.length === 8, 'tick dots + labels positioned via thumb-travel calc (P2-5)')
  // jsdom 的 CSSOM 会把 0.0000 归一化为 0，这里兼容两种序列化形式。
  assert(/left: calc\(14px \+ 0(\.0+)? \* \(100% - 28px\)\)/.test(calcTicks[0]?.getAttribute('style') ?? ''), 'first tick sits at half-thumb inset (P2-5)')
  assert(rowSpans.length === 2 && valueSpanRef.current !== undefined && (valueSpanRef.current.textContent ?? '').trim() === 'High', 'menu row has label+value spans')
  // P2-3：目录报 ultra 但官方行文本还是 High——行内文本是用户眼前的现实，
  // 颜色跟随文本（high 色），而不是沿用面板上报的 ultra（max 色）。
  assert(valueSpanRef.current?.style.color === 'rgb(192, 132, 252)', 'menu row painted from row text when panel report mismatches (P2-3)')
  assert(valueSpanRef.current?.style.textShadow === '0 0 10px #a855f7b3', 'text-inferred high glow applied to menu row')
  assert(triggerEffort?.style.color === 'rgb(192, 132, 252)', 'trigger painted from its text when panel report mismatches (P2-3)')
  assert(triggerEffort?.style.textShadow === '0 0 10px #a855f7b3', 'text-inferred high glow applied to trigger')

  // ---- P3-2：「?」排查提示——拖动无效时的路径引导（点名当前路由，双语）----
  const helpBtn = panel.querySelector('button[aria-label="排查帮助"]')
  assert(helpBtn !== null, 'help button present in the panel header (P3-2)')
  helpBtn?.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }))
  await new Promise((resolve) => setTimeout(resolve, 30))
  const hintText = panel.querySelector('[role="tooltip"]')?.textContent ?? ''
  assert(hintText.includes('routes.p1') && hintText.includes('方言'), 'help hint names the current route and the dialect config (P3-2)')
  assert(hintText.includes('debugReport'), 'help hint points at the debugReport trace (P3-2)')
  assert(hintText.includes('生效方言 effort（来源：默认方言）') && hintText.includes('推理供给已开启') && hintText.includes('诊断报告已关闭'),
    'help hint appends live provisioning facts from the runtime config refs')
  assert(helpBtn?.getAttribute('aria-expanded') === 'true', 'help button reports expanded state (P3-2)')
  helpBtn?.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }))
  await new Promise((resolve) => setTimeout(resolve, 30))
  assert(panel.querySelector('[role="tooltip"]') === null && helpBtn?.getAttribute('aria-expanded') === 'false', 'help hint toggles closed again (P3-2)')

  // ---- 无极拖动 + 松手吸附 ----
  if (range !== null) {
    const valueSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set
    valueSetter.call(range, '52')
    range.dispatchEvent(new window.Event('input', { bubbles: true }))
    // 写入经由 saveEffort → 目录 load() → select()，至少跨一个微任务；同步断言会误报。
    const writeDeadline = Date.now() + 2000
    while (Date.now() < writeDeadline && directory.selections.length === 0) {
      await new Promise((resolve) => setTimeout(resolve, 10))
    }
    assert(directory.selections.length >= 1 && directory.selections[0].reasoningEffort === 'high', 'drag writes the nearest level through directory.select (high)')
    assert(directory.selections[0]?.provider === 'p1' && directory.selections[0]?.model === 'm1', 'drag write keeps provider/model untouched')
    range.dispatchEvent(new window.MouseEvent('pointerup', { bubbles: true }))
    await new Promise((resolve) => setTimeout(resolve, 60))
    assert((panel.textContent ?? '').includes('High') && !(panel.textContent ?? '').includes('Ultracode'), 'released at 52% snaps to nearest level (High, not Ultra)')
    assert(valueSpanRef.current?.style.color === 'rgb(192, 132, 252)', 'menu row repainted for high after drag')
    assert(valueSpanRef.current?.style.textShadow === '0 0 10px #a855f7b3', 'high glow applied to menu row')
    assert(triggerEffort?.style.color === 'rgb(192, 132, 252)', 'trigger repainted for high after drag')
    assert(range?.getAttribute('aria-valuetext') === 'High', 'aria-valuetext follows the snapped level after drag (P2-6)')
  }
}

// ---- 关闭按钮 ----
const closeBtn = host.querySelector('button[aria-label="关闭"]')
assert(closeBtn !== null, 'close button with aria-label 关闭')
row.focus()
closeBtn?.focus()
closeBtn?.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }))
await new Promise((resolve) => setTimeout(resolve, 30))
assert(host.querySelector('[data-effort-panel="true"]') === null, 'panel unmounted after close')
assert(document.activeElement === row, 'keyboard close restores focus to the Effort menu row')

// ---- 面板关闭后：官方重渲染替换档位文本，observer 重涂时颜色必须跟随新文本（P2-3）----
if (typeof window.MutationObserver !== 'undefined' && valueSpanRef.current !== undefined) {
  valueSpanRef.current.textContent = 'Ultracode'
  await new Promise((resolve) => setTimeout(resolve, 80))
  assert(valueSpanRef.current.style.color === 'rgb(216, 180, 254)', 'observer repaint follows official text change (Ultracode → max color, not stale high)')
  assert(valueSpanRef.current.style.textShadow === '0 0 12px #a855f7', 'max glow applied after official text change')
  assert(valueSpanRef.current.textContent === 'Ultracode', 'observer does not clobber official text')
}

// ---- 面板关闭后：官方菜单整体重挂载（新子树一次挂载），observer 必须按新行文本涂色 ----
if (typeof window.MutationObserver !== 'undefined') {
  // 移除整个旧菜单容器，挂载一棵全新菜单子树（模拟官方 React 原子提交重开菜单）
  const menu = document.querySelector('#menu')
  const fresh = document.createElement('div')
  fresh.id = 'menu'
  fresh.innerHTML = '<button role="menuitem"><span>推理等级</span><span>Ultracode</span></button>'
  menu.replaceWith(fresh)
  await new Promise((resolve) => setTimeout(resolve, 80))
  const freshValue = fresh.querySelectorAll('span')[1]
  assert(freshValue?.style.color === 'rgb(216, 180, 254)', 'observer paints newly mounted subtree by its text (Ultracode → max)')
  triggerEffort.textContent = 'Ultracode'
  await new Promise((resolve) => setTimeout(resolve, 80))
  assert(triggerEffort.style.color === 'rgb(216, 180, 254)', 'trigger follows official text change too (Ultracode → max)')
  // 后续场景改用重挂载后的新行（旧引用已 detached）
  row = fresh.querySelector('button')
  valueSpanRef.current = freshValue
}

// ---- P2-3 补充：文本反推成功/失败的两个分支 ----
if (typeof window.MutationObserver !== 'undefined' && valueSpanRef.current !== undefined) {
  valueSpanRef.current.textContent = 'Low'
  await new Promise((resolve) => setTimeout(resolve, 80))
  assert(valueSpanRef.current.style.color === 'rgb(200, 170, 130)', 'text-inferred low color when official text changes to Low (P2-3)')
  assert(valueSpanRef.current.style.textShadow === 'none', 'low tone has no glow on the text-inferred path')
  valueSpanRef.current.textContent = 'Turbo'
  await new Promise((resolve) => setTimeout(resolve, 80))
  assert(valueSpanRef.current.style.color === '' && valueSpanRef.current.style.textShadow === '', 'unrecognizable custom name clears inline color back to official (P2-3)')
  // 场景收尾：恢复「High」文本与 lastEffortId 一致（后续用例依赖该形状）。
  valueSpanRef.current.textContent = 'High'
  await new Promise((resolve) => setTimeout(resolve, 80))
  assert(valueSpanRef.current.style.color === 'rgb(192, 132, 252)', 'restored matching text repaints with lastEffortId again (P2-3)')
}

// ---- 面板外点击收起 + 再次点击 Effort 行 toggle + Esc 关闭（P2-2） ----
row.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }))
await new Promise((resolve) => setTimeout(resolve, 120))
assert(host.querySelector('[data-effort-panel="true"]') !== null, 'panel reopens on click')
row.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }))
await new Promise((resolve) => setTimeout(resolve, 60))
assert(host.querySelector('[data-effort-panel="true"]') === null, 'clicking the effort row again toggles the panel closed (P2-2)')
row.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }))
await new Promise((resolve) => setTimeout(resolve, 120))
assert(host.querySelector('[data-effort-panel="true"]') !== null, 'panel reopens after toggle close')
row.focus()
document.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }))
await new Promise((resolve) => setTimeout(resolve, 60))
assert(host.querySelector('[data-effort-panel="true"]') === null, 'Escape closes the panel (P2-2)')
assert(document.activeElement === row, 'Escape restores focus to the Effort menu row')
document.body.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }))
await new Promise((resolve) => setTimeout(resolve, 30))
assert(host.querySelector('[data-effort-panel="true"]') === null, 'panel hides on outside click')

// ---- 0.3.0：官方菜单按 pointerdown 判「点在外面」，面板内的按压不能漏到 document ----
row.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }))
await new Promise((resolve) => setTimeout(resolve, 120))
assert(host.querySelector('[data-effort-panel="true"]') !== null, 'panel reopen for the outside-pointerdown guard')
{
  const seen = []
  const spy = (event) => seen.push(event.type)
  document.addEventListener('pointerdown', spy)
  const inside = host.querySelector('[data-effort-panel="true"] input[type="range"]')
  inside?.dispatchEvent(new window.Event('pointerdown', { bubbles: true, cancelable: true }))
  assert(seen.length === 0, 'pointerdown inside the panel never reaches document (0.3.0 menu would close)')
  document.body.dispatchEvent(new window.Event('pointerdown', { bubbles: true, cancelable: true }))
  document.removeEventListener('pointerdown', spy)
  assert(seen.length === 1, 'pointerdown outside the panel still reaches document')
}

// ---- P2-2：锚点行被官方卸载后再滚动 → 面板跟随关闭，而不是悬在原地 ----
const tmpRow = document.createElement('button')
tmpRow.setAttribute('role', 'menuitem')
tmpRow.innerHTML = '<span>推理等级</span><span>High</span>'
document.body.appendChild(tmpRow)
tmpRow.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }))
await new Promise((resolve) => setTimeout(resolve, 120))
assert(host.querySelector('[data-effort-panel="true"]') !== null, 'panel opens from a throwaway anchor row')
tmpRow.remove()
window.dispatchEvent(new window.Event('scroll'))
await new Promise((resolve) => setTimeout(resolve, 60))
assert(host.querySelector('[data-effort-panel="true"]') === null, 'panel closes when its anchor unmounts and a scroll follows (P2-2)')

// ---- 官方入口改档位时面板跟随（不是本面板写出去的变化必须同步） ----
assert(valueSpanRef.current?.style.color !== '', 'the first activation has a painted effort value before disposal')
const queuedPaintMutation = document.createElement('span')
document.body.appendChild(queuedPaintMutation)
await new Promise((resolve) => setTimeout(resolve, 0))
disposer?.()
await new Promise((resolve) => setTimeout(resolve, 40))
assert(valueSpanRef.current?.style.color === '', 'queued repaint does not restore inline tone after disposal')
queuedPaintMutation.remove()
let disposer2 = null
const ctx2 = {
  get: (name) => (name === 'sessions' ? sessions : name === 'modelDirectories' ? { directoryFor: () => directory } : undefined),
  effect: (fn) => { disposer2 = fn() },
}
exportsObj.apply(ctx2)
row.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }))
await new Promise((resolve) => setTimeout(resolve, 120))
const host2 = document.querySelector('[data-effort-slider-host]')
const panel2 = host2.querySelector('[data-effort-panel="true"]')
assert(panel2 !== null, 'panel reopens under a fresh apply')
directory.set({
  ...directory.store.getSnapshot(),
  current: { provider: 'p1', model: 'm1', reasoningEffort: 'medium' },
})
await new Promise((resolve) => setTimeout(resolve, 60))
assert((panel2.textContent ?? '').includes('Medium'), 'panel follows an official-side effort change (medium)')
directory.set({
  ...directory.store.getSnapshot(),
  current: { provider: 'p1', model: 'm1', reasoningEffort: 'high' },
})
await new Promise((resolve) => setTimeout(resolve, 60))
assert((panel2.textContent ?? '').includes('High'), 'panel follows a second official-side change back to a previously written level (high)')
disposer2?.()

// ---- 通用兜底：模型未声明 reasoning 元数据时仍可用 5 档刻度 ----
const universalDirectory = createDirectory({
  current: { provider: 'p2', model: 'custom-x' },
  groups: [{ id: 'p2', models: [{ id: 'custom-x' }] }],
  status: 'ready',
})
let disposer3 = null
const ctx3 = {
  get: (name) => (name === 'sessions' ? sessions : name === 'modelDirectories' ? { directoryFor: () => universalDirectory } : undefined),
  effect: (fn) => { disposer3 = fn() },
}
exportsObj.apply(ctx3)
const host3 = document.querySelector('[data-effort-slider-host]')
assert(host3 !== null, 'third apply attaches a fresh host')
row.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }))
await new Promise((resolve) => setTimeout(resolve, 120))
const panel3 = host3.querySelector('[data-effort-panel="true"]')
assert(panel3 !== null, 'panel opens for a model without reasoning metadata (universal fallback)')
if (panel3 !== null) {
  const text3 = panel3.textContent ?? ''
  assert(text3.includes('OFF') && text3.includes('MAX') && text3.includes('Low') && text3.includes('Medium') && text3.includes('High'), 'universal scale OFF/Low/Medium/High/MAX rendered')
  assert(!text3.includes('不支持思考强度调节'), 'no unavailable overlay for universal fallback')
  const range3 = panel3.querySelector('input[type="range"]')
  assert(range3 !== null && range3.disabled === false, 'slider enabled without declared efforts')
}
disposer3?.()
assert(document.querySelector('[data-effort-slider-host]') === null, 'third host removed by disposer')

// ---- P0-1：目录 status: 'error' 时必须显示「加载失败 + 重试」，而不是「不支持」 ----
let errorLoadCalls = 0
let errorState = { current: null, groups: [], status: 'error', error: 'host directory failed' }
const errorListeners = new Set()
const errorDirectory = {
  store: {
    getSnapshot: () => errorState,
    subscribe: (fn) => { errorListeners.add(fn); return () => errorListeners.delete(fn) },
  },
  load() {
    errorLoadCalls++
    // 面板打开自动触发的第一次 load() 不恢复（模拟宿主装配失败后仍停在 error），
    // 只有重试触发的第二次才让目录就绪。
    if (errorLoadCalls >= 2) {
      errorState = {
        current: { provider: 'p4', model: 'm4', reasoningEffort: 'high' },
        groups: [{ id: 'p4', models: [{ id: 'm4', reasoning: { efforts: [{ id: 'low', name: 'Low' }, { id: 'high', name: 'High' }], defaultEffort: 'low' } }] }],
        status: 'ready',
      }
      for (const fn of Array.from(errorListeners)) fn()
    }
    return Promise.resolve(errorState)
  },
  async select() {},
}
let disposer4 = null
const ctx4 = {
  get: (name) => (name === 'sessions' ? sessions : name === 'modelDirectories' ? { directoryFor: () => errorDirectory } : undefined),
  effect: (fn) => { disposer4 = fn() },
}
exportsObj.apply(ctx4)
row.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }))
await new Promise((resolve) => setTimeout(resolve, 120))
const host4 = document.querySelector('[data-effort-slider-host]')
const panel4 = host4?.querySelector('[data-effort-panel="true"]')
assert(panel4 !== null, 'panel opens even when directory snapshot reports error')
if (panel4 !== null) {
  const text4 = panel4.textContent ?? ''
  assert(text4.includes('模型目录加载失败'), 'error overlay shown for status error directory')
  assert(!text4.includes('不支持思考强度调节'), 'unsupported message NOT shown for error directory')
  const retryBtn = Array.from(panel4.querySelectorAll('button')).find((b) => (b.textContent ?? '').trim() === '重试')
  assert(retryBtn !== undefined, 'retry button rendered in error overlay')
  retryBtn?.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }))
  await new Promise((resolve) => setTimeout(resolve, 120))
  assert(errorLoadCalls === 2, 'retry triggers a second directory.load()')
  const text4b = panel4.textContent ?? ''
  const range4 = panel4.querySelector('input[type="range"]')
  assert(!text4b.includes('模型目录加载失败') && range4 !== null && range4.disabled === false, 'panel recovers to usable after retry load succeeds')
}
disposer4?.()
assert(document.querySelector('[data-effort-slider-host]') === null, 'fourth host removed by disposer')

// ---- P0-1：load() 挂起时显示「加载中」；被拒后走错误分支；重试成功后恢复 ----
let flakyCalls = 0
let flakyResolve = null
let flakyReject = null
let flakyState = { current: null, groups: [], status: 'loading' }
const flakyListeners = new Set()
const flakyDirectory = {
  store: {
    getSnapshot: () => flakyState,
    subscribe: (fn) => { flakyListeners.add(fn); return () => flakyListeners.delete(fn) },
  },
  load() {
    flakyCalls++
    return new Promise((resolve, reject) => {
      flakyResolve = () => {
        flakyState = {
          current: { provider: 'p5', model: 'm5', reasoningEffort: 'low' },
          groups: [{ id: 'p5', models: [{ id: 'm5', reasoning: { efforts: [{ id: 'low', name: 'Low' }, { id: 'high', name: 'High' }] } }] }],
          status: 'ready',
        }
        for (const fn of Array.from(flakyListeners)) fn()
        resolve()
      }
      flakyReject = () => reject(new Error('network blip'))
    })
  },
  async select() {},
}
let disposer5 = null
const ctx5 = {
  get: (name) => (name === 'sessions' ? sessions : name === 'modelDirectories' ? { directoryFor: () => flakyDirectory } : undefined),
  effect: (fn) => { disposer5 = fn() },
}
exportsObj.apply(ctx5)
row.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }))
await new Promise((resolve) => setTimeout(resolve, 120))
const host5 = document.querySelector('[data-effort-slider-host]')
const panel5 = host5?.querySelector('[data-effort-panel="true"]')
assert(panel5 !== null, 'panel opens while directory load pending')
if (panel5 !== null) {
  const text5 = panel5.textContent ?? ''
  assert(text5.includes('模型目录加载中…') && !text5.includes('不支持思考强度调节'), 'loading overlay while directory load pending (not unsupported)')
  flakyReject?.()
  await new Promise((resolve) => setTimeout(resolve, 60))
  const text5b = panel5.textContent ?? ''
  assert(text5b.includes('模型目录加载失败') && !text5b.includes('不支持思考强度调节'), 'rejected load() falls back to error overlay')
  const retryBtn5 = Array.from(panel5.querySelectorAll('button')).find((b) => (b.textContent ?? '').trim() === '重试')
  retryBtn5?.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }))
  await new Promise((resolve) => setTimeout(resolve, 60))
  assert(flakyCalls === 2, 'retry calls load() again after rejection')
  flakyResolve?.()
  await new Promise((resolve) => setTimeout(resolve, 120))
  const text5c = panel5.textContent ?? ''
  const range5 = panel5.querySelector('input[type="range"]')
  assert(!text5c.includes('模型目录加载失败') && range5 !== null && range5.disabled === false, 'panel recovers after retried load resolves')
}
disposer5?.()
assert(document.querySelector('[data-effort-slider-host]') === null, 'fifth host removed by disposer')

// ---- P1-1：select 被拒时 header 状态短暂显示「写入失败」，滑块不被回退 ----
const rejectDirectory = createDirectory({
  current: { provider: 'p6', model: 'm6', reasoningEffort: 'low' },
  groups: [{ id: 'p6', models: [{ id: 'm6', reasoning: { efforts: [{ id: 'low', name: 'Low' }, { id: 'medium', name: 'Medium' }, { id: 'high', name: 'High' }], defaultEffort: 'low' } }] }],
  status: 'ready',
})
let rejectedSelectCalls = 0
rejectDirectory.select = async () => {
  rejectedSelectCalls++
  throw new Error('gateway rate limited')
}
let disposer6 = null
const ctx6 = {
  get: (name) => (name === 'sessions' ? sessions : name === 'modelDirectories' ? { directoryFor: () => rejectDirectory } : undefined),
  effect: (fn) => { disposer6 = fn() },
}
exportsObj.apply(ctx6)
row.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }))
await new Promise((resolve) => setTimeout(resolve, 120))
const host6 = document.querySelector('[data-effort-slider-host]')
const panel6 = host6?.querySelector('[data-effort-panel="true"]')
assert(panel6 !== null, 'panel opens on the write-failure directory')
if (panel6 !== null) {
  const range6 = panel6.querySelector('input[type="range"]')
  const valueSetter6 = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set
  valueSetter6.call(range6, '52')
  range6.dispatchEvent(new window.Event('input', { bubbles: true }))
  range6.dispatchEvent(new window.MouseEvent('pointerup', { bubbles: true }))
  const rejectDeadline = Date.now() + 2000
  while (Date.now() < rejectDeadline && rejectedSelectCalls < 1) {
    await new Promise((resolve) => setTimeout(resolve, 10))
  }
  // v0.5.2 起写入串行化且只保留最新待写值：同值 pointerup 不再重复提交，
  // 因此这里只要求“拖动阶段至少发起过一笔”，不强求两笔。
  assert(rejectedSelectCalls >= 1, 'drag attempts directory.select')
  // P2-8：blur 是补提交路径，但同值写入可能被串行器合并；只要求不回退已发笔数。
  const callsAfterPointerUp = rejectedSelectCalls
  range6.dispatchEvent(new window.FocusEvent('focusout', { bubbles: true }))
  const blurDeadline = Date.now() + 2000
  while (Date.now() < blurDeadline && rejectedSelectCalls < callsAfterPointerUp) {
    await new Promise((resolve) => setTimeout(resolve, 10))
  }
  assert(rejectedSelectCalls >= callsAfterPointerUp, 'blur does not lose the already-attempted write')
  assert((panel6.textContent ?? '').includes('写入失败'), 'failed select surfaces a write-error state in the panel header')
  assert(Number(range6.value) > 40, 'slider position is not reset after a failed write')
  await new Promise((resolve) => setTimeout(resolve, 2300))
  assert(!(panel6.textContent ?? '').includes('写入失败'), 'write-error state clears itself after ~2s')
}
disposer6?.()
assert(document.querySelector('[data-effort-slider-host]') === null, 'sixth host removed by disposer')

// ---- P1-2：菜单行文案不可识别时——不拦截，但留下一次性诊断 warn ----
const warnings = []
const origWarn = console.warn
console.warn = (...args) => { warnings.push(args.map(String).join(' ')); origWarn(...args) }
// 把官方入口换成「未知语言/措辞」：菜单行与触发按钮都不再命中已知文案。
const menuNow = document.querySelector('#menu')
menuNow.innerHTML = '<button role="menuitem"><span>推論レベル</span><span>High</span></button>'
document.querySelector('button[aria-haspopup="menu"]')?.setAttribute('aria-label', 'Select model, current m')
const foreignRow = menuNow.querySelector('button')
let disposer7 = null
const ctx7 = {
  get: (name) => (name === 'sessions' ? sessions : name === 'modelDirectories' ? { directoryFor: () => rejectDirectory } : undefined),
  effect: (fn) => { disposer7 = fn() },
}
exportsObj.apply(ctx7)
foreignRow.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }))
await new Promise((resolve) => setTimeout(resolve, 80))
const host7 = document.querySelector('[data-effort-slider-host]')
assert(host7?.querySelector('[data-effort-panel="true"]') === null, 'unknown-language row is NOT intercepted (panel stays closed)')
assert(warnings.some((w) => w.includes('[effort-slider]') && w.includes('never been recognized')), 'one-time diagnostic warn explains the unrecognized effort row')
const warnCountAfterFirst = warnings.length
foreignRow.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }))
await new Promise((resolve) => setTimeout(resolve, 80))
assert(warnings.length === warnCountAfterFirst, 'diagnostic warn fires only once per apply')
console.warn = origWarn
disposer7?.()

// ---- P2-4：界面语言为英文时，面板文案与 aria 走英文文案表 ----
const enRow = document.createElement('button')
enRow.setAttribute('role', 'menuitem')
enRow.innerHTML = '<span>推理等级</span><span>High</span>'
document.querySelector('#menu').replaceChildren(enRow)
document.documentElement.lang = 'en'
let disposer8 = null
const ctx8 = {
  get: (name) => (name === 'sessions' ? sessions : name === 'modelDirectories' ? { directoryFor: () => directory } : undefined),
  effect: (fn) => { disposer8 = fn() },
}
exportsObj.apply(ctx8)
enRow.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }))
await new Promise((resolve) => setTimeout(resolve, 120))
const host8 = document.querySelector('[data-effort-slider-host]')
const panel8 = host8?.querySelector('[data-effort-panel="true"]')
assert(panel8 !== null, 'panel opens under en UI language')
if (panel8 !== null) {
  assert(panel8.querySelector('button[aria-label="Close"]') !== null, 'close button aria-label is English (P2-4)')
  const range8 = panel8.querySelector('input[type="range"]')
  assert(range8?.getAttribute('aria-label') === 'Reasoning effort', 'slider aria-label is English (P2-4/P2-6)')
  const text8 = panel8.textContent ?? ''
  assert(!text8.includes('关闭') && !text8.includes('不支持') && !text8.includes('加载'), 'no Chinese strings leak into the en panel')
  // P3-2：英文界面下的排查提示也走英文文案表（点名路由，无中文残留）。
  const helpBtn8 = panel8.querySelector('button[aria-label="Troubleshooting"]')
  helpBtn8?.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }))
  await new Promise((resolve) => setTimeout(resolve, 30))
  const hint8 = panel8.querySelector('[role="tooltip"]')?.textContent ?? ''
  assert(hint8.includes('routes.p1') && hint8.includes('dialect') && !/[\u4e00-\u9fff]/.test(hint8), 'en help hint names route + dialect config with no Chinese leak (P3-2)')
  assert(hint8.includes('effective dialect effort (default)') && hint8.includes('provisioning on') && hint8.includes('debugReport off'),
    'en help hint appends live provisioning facts')
}
disposer8?.()
document.documentElement.lang = 'zh-CN'
assert(document.querySelector('[data-effort-slider-host]') === null, 'eighth host removed by disposer')

// ---- P3-1：目录就绪但模型确不支持（声明刻度不足 2 档）→「不支持」提示旁必须有排查引导 ----
const unsupportedDirectory = createDirectory({
  current: { provider: 'p9', model: 'm9', reasoningEffort: 'low' },
  groups: [{ id: 'p9', models: [{ id: 'm9', reasoning: { efforts: [{ id: 'low', name: 'Low' }], defaultEffort: 'low' } }] }],
  status: 'ready',
})
let disposer9 = null
const ctx9 = {
  get: (name) => (name === 'sessions' ? sessions : name === 'modelDirectories' ? { directoryFor: () => unsupportedDirectory } : undefined),
  effect: (fn) => { disposer9 = fn() },
}
exportsObj.apply(ctx9)
enRow.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }))
await new Promise((resolve) => setTimeout(resolve, 120))
const host9 = document.querySelector('[data-effort-slider-host]')
const panel9 = host9?.querySelector('[data-effort-panel="true"]')
assert(panel9 !== null, 'panel opens for a model declaring a single effort level')
if (panel9 !== null) {
  const text9 = panel9.textContent ?? ''
  assert(text9.includes('不支持思考强度调节'), 'unsupported overlay shown for a single-effort declared model')
  assert(text9.includes('enabled') && text9.includes('方言'), 'hint next to the unsupported message points at enabled & dialect config (P3-1)')
  assert(text9.includes('debugReport'), 'hint mentions debugReport for the host-side provisioning report (P3-1)')
}
disposer9?.()
assert(document.querySelector('[data-effort-slider-host]') === null, 'ninth host removed by disposer')

// ---- P0-2：写入后的 catalog refresh 短暂 loading/routable=null 不得闪禁用占位层 ----
// DSH 的真实顺序是 ready → selecting → loading/routable=null（同模型）→ ready。
// 过去只有鼠标仍按住时才保留上一份 ready 快照，松手或键盘改档立刻闪回
// 「Effort — / OFF / 模型目录加载中…」。这里守住同模型刷新不闪、异模型刷新仍显示加载。
const pause10 = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
const flickerBase = {
  current: { provider: 'p10', model: 'm10', reasoningEffort: 'low' },
  groups: [{ id: 'p10', models: [{ id: 'm10', reasoning: {
    efforts: [
      { id: 'off', name: 'Off' },
      { id: 'low', name: 'Low' },
      { id: 'medium', name: 'Medium' },
      { id: 'high', name: 'High' },
      { id: 'max', name: 'Max' },
    ],
    defaultEffort: 'low',
  } }] }],
  status: 'ready',
  routable: true,
  pending: null,
}
const flickerDirectory = createDirectory(flickerBase)
let releaseFlickerSelect
flickerDirectory.select = (selection) => {
  flickerDirectory.selections.push(selection)
  return new Promise((resolve) => { releaseFlickerSelect = resolve })
}
let disposer10 = null
const ctx10 = {
  get: (name) => (name === 'sessions' ? sessions : name === 'modelDirectories' ? { directoryFor: () => flickerDirectory } : undefined),
  effect: (fn) => { disposer10 = fn() },
}
exportsObj.apply(ctx10)
enRow.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }))
await pause10(140)
const host10 = document.querySelector('[data-effort-slider-host]')
const panel10 = host10?.querySelector('[data-effort-panel="true"]')
assert(panel10 !== null, 'panel opens for the catalog-refresh regression')
if (panel10 !== null) {
  const range10 = panel10.querySelector('input[type="range"]')
  const setRange10 = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set
  const expectReadyAt = async (msg) => {
    await pause10(45)
    const texts = Array.from(panel10.querySelectorAll('span')).map((s) => (s.textContent ?? '').trim())
    assert(range10.disabled === false, `${msg}: slider stays enabled`)
    assert(!(panel10.textContent ?? '').includes('模型目录加载中'), `${msg}: no loading placeholder flashes`)
    assert(Number(range10.value) === 75, `${msg}: slider keeps the chosen position`)
    assert(texts.includes('High'), `${msg}: header and ladder keep the chosen effort`)
  }
  setRange10.call(range10, '75')
  range10.dispatchEvent(new window.Event('input', { bubbles: true }))
  const writeDeadline10 = Date.now() + 2000
  while (Date.now() < writeDeadline10 && flickerDirectory.selections.length === 0) await pause10(10)
  assert(flickerDirectory.selections.length === 1 && flickerDirectory.selections[0].reasoningEffort === 'high',
    'the regression switch submits High through the real writer')
  const target10 = flickerDirectory.selections[0]
  // Select RPC in flight: pending is known, projection/catalog still old.
  flickerDirectory.set({ ...flickerBase, status: 'selecting', pending: target10 })
  await expectReadyAt('while selecting')
  // The refresh which caused the screenshot: same model, but routable is null.
  flickerDirectory.set({ ...flickerBase, status: 'loading', routable: null, pending: target10 })
  await expectReadyAt('during same-model refresh starting from the old snapshot')
  // Mid-refresh, the session projection has the new effort while catalog still reloads.
  flickerDirectory.set({ ...flickerBase, current: { ...target10 }, status: 'loading', routable: null, pending: target10 })
  await expectReadyAt('during same-model refresh after the projected effort changes')
  // Settle and let select() resolve; the confirmed snapshot must leave no late flash.
  flickerDirectory.set({ ...flickerBase, current: { ...target10 }, status: 'ready', pending: null })
  releaseFlickerSelect?.()
  await pause10(90)
  await expectReadyAt('after the refreshed catalog becomes ready')

  // Do not paper over a real model switch: pending/current for another model
  // keeps the genuine loading placeholder and disabled slider.
  flickerDirectory.set({ ...flickerBase, status: 'loading', routable: null,
    pending: { provider: 'p10', model: 'other', reasoningEffort: 'high' } })
  await pause10(60)
  assert(range10.disabled === true && (panel10.textContent ?? '').includes('模型目录加载中'),
    'a switch to another model still shows the real loading state')
  flickerDirectory.set({ ...flickerBase, status: 'loading', routable: null,
    current: { provider: 'p10', model: 'other', reasoningEffort: 'high' },
    pending: { provider: 'p10', model: 'other', reasoningEffort: 'high' } })
  await pause10(60)
  assert(range10.disabled === true && (panel10.textContent ?? '').includes('模型目录加载中'),
    'a refresh already projected onto another model is not bridged with the old model')
}
disposer10?.()
await pause10(40)
assert(document.querySelector('[data-effort-slider-host]') === null, 'tenth host removed by disposer')

// ---- persisted synced style: original fire → Claude slider → native DSH → fire ----
const previousMatchMedia = window.matchMedia
let reduceMotion = false
const motionListeners = new Set()
window.matchMedia = (query) => ({
  media: query,
  get matches() { return reduceMotion },
  addEventListener: (_name, listener) => motionListeners.add(listener),
  removeEventListener: (_name, listener) => motionListeners.delete(listener),
  addListener: (listener) => motionListeners.add(listener),
  removeListener: (listener) => motionListeners.delete(listener),
  dispatch: () => { for (const listener of [...motionListeners]) listener({ matches: reduceMotion, media: query }) },
})
const styleListeners = new Set()
let styleValue = 'claude'
const styleRef = {
  get: () => styleValue,
  subscribe: (listener) => { styleListeners.add(listener); return () => styleListeners.delete(listener) },
  set: (next) => { styleValue = next; for (const listener of [...styleListeners]) listener() },
}
let styleDisposer = null
const styleCtx = {
  get: (name) => (name === 'sessions' ? sessions : name === 'modelDirectories' ? { directoryFor: () => directory } : undefined),
  effect: (fn) => { styleDisposer = fn() },
}
exportsObj.apply(styleCtx, { sliderStyle: styleRef })
const styleHost = document.querySelector('[data-effort-slider-host]')
assert(styleHost?.dataset.sliderStyle === 'claude', 'client reads the persisted Host-synced slider style')
enRow.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }))
await pause10(120)
const claudePanel = styleHost?.querySelector('[data-effort-panel="true"]')
assert(claudePanel?.dataset.sliderStyle === 'claude', 'Claude config mounts the reference-inspired slider')
assert(claudePanel?.querySelector('[data-effort-surface="true"]') !== null, 'Claude style uses a compact host-themed card')
assert(claudePanel?.querySelector('button') === null, 'Claude hides the provider-default chip when the model declares a default')
assert(claudePanel?.querySelector('[data-effort-ends="true"]')?.textContent.includes('更快') === true,
  'Claude style renders the separate faster/stronger ends')
assert(claudePanel?.querySelector('[data-effort-knob="true"]') !== null, 'Claude slider renders its custom vertical knob')
assert(claudePanel?.querySelector('[data-effort-fill="true"]') !== null, 'Claude slider renders a level fill')
assert(claudePanel?.querySelector('canvas') === null, 'Claude style unmounts the WebGL fire canvas')
const claudeInput = claudePanel?.querySelector('input[type="range"]')
claudeInput?.dispatchEvent(new window.MouseEvent('pointerdown', { bubbles: true, clientX: 100, clientY: 40 }))
await pause10(20)
assert(claudePanel?.hasAttribute('data-dragging') === false,
  'a pointer press keeps the reference glide enabled before the drag threshold')
claudeInput?.dispatchEvent(new window.MouseEvent('pointermove', { bubbles: true, clientX: 101, clientY: 40 }))
await pause10(20)
assert(claudePanel?.hasAttribute('data-dragging') === false, 'sub-threshold pointer movement does not enter drag mode')
claudeInput?.dispatchEvent(new window.MouseEvent('pointermove', { bubbles: true, clientX: 105, clientY: 40 }))
await pause10(20)
assert(claudePanel?.hasAttribute('data-dragging') === true, 'real pointer movement disables glide while the knob tracks the finger')
claudeInput?.dispatchEvent(new window.MouseEvent('pointerup', { bubbles: true }))
await pause10(20)
assert(claudePanel?.hasAttribute('data-dragging') === false, 'pointer release restores the knob glide')
assert(ownStyle.textContent.includes('var(--dsw-alias-bg-overlay)')
  && ownStyle.textContent.includes('var(--dsw-alias-label-primary)'), 'Claude CSS uses registered DSH theme aliases')

styleRef.set('native')
await pause10(50)
assert(styleHost?.dataset.sliderStyle === 'native', 'volatile style changes reach the running client')
assert(styleHost?.querySelector('[data-effort-panel="true"]') === null, 'native selection closes the custom panel')
assert(valueSpanRef.current?.style.color === '' && valueSpanRef.current?.style.textShadow === '',
  'native selection restores the menu value styling owned before custom painting')
const nativeClick = new window.MouseEvent('click', { bubbles: true, cancelable: true })
enRow.dispatchEvent(nativeClick)
await pause10(30)
assert(!nativeClick.defaultPrevented && styleHost?.querySelector('[data-effort-panel="true"]') === null,
  'native selection leaves the Effort row event to DSH')

styleRef.set('fire')
await pause10(30)
assert(styleHost?.dataset.sliderStyle === 'fire', 'fire style switches live')
enRow.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }))
await pause10(120)
const firePanel = styleHost?.querySelector('[data-effort-panel="true"]')
assert(firePanel?.dataset.sliderStyle === 'fire' && firePanel.querySelector('canvas') !== null,
  'default fire style restores its original renderer')
assert(firePanel?.hasAttribute('data-effort-visual-variant') === false
  && firePanel?.hasAttribute('data-effort-stage') === false
  && firePanel?.querySelector('[data-effort-variant-fill="true"]') === null,
  'fire does not opt into the shared --v-* compact-variant layer')
// ---- visual compact variants share native range input, ARIA, directory writes and tier feedback ----
const visualVariants = ['aurora', 'pixel', 'coral', 'inset', 'orbit', 'glass', 'vinyl', 'ink', 'tide', 'origami']
const setNativeRangeValue = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set
const waitForDirectoryEffort = async (expected) => {
  const deadline = Date.now() + 2000
  while (directory.store.getSnapshot().current?.reasoningEffort !== expected && Date.now() < deadline) {
    await pause10(10)
  }
  return directory.store.getSnapshot().current?.reasoningEffort === expected
}
const initialVariantInput = firePanel?.querySelector('input[type="range"]')
if (initialVariantInput !== null && initialVariantInput !== undefined) {
  setNativeRangeValue.call(initialVariantInput, '0')
  initialVariantInput.dispatchEvent(new window.Event('input', { bubbles: true }))
  await pause10(100)
}
for (const variant of visualVariants) {
  styleRef.set(variant)
  await pause10(100)
  const variantPanel = styleHost?.querySelector('[data-effort-panel="true"]')
  assert(variantPanel?.dataset.sliderStyle === variant && variantPanel.dataset.effortVisualVariant === variant
    && variantPanel.querySelector('[data-effort-surface="true"]')?.dataset.effortVisual === variant,
    `${variant} live-switches the open panel to its own visual surface`)
  assert(variantPanel?.querySelector('canvas') === null,
    `${variant} never mounts the WebGL fire canvas`)
  const variantInput = variantPanel?.querySelector('input[type="range"]')
  assert(variantInput?.min === '0' && variantInput.max === '100' && variantInput.step === '1'
    && variantInput.disabled === false && variantInput.getAttribute('aria-label') === '思考强度'
    && variantInput.getAttribute('aria-valuetext') === 'Low',
    `${variant} keeps the native accessible range input and current tier announcement`)
  assert(variantPanel?.dataset.effortStage === 'low' && variantPanel?.dataset.effortLevel === '0',
    `${variant} marks the starting tier as low`)
  const lowFill = variantPanel?.querySelector('[data-effort-variant-fill="true"]')
  const lowDecor = variantPanel?.querySelector('[data-effort-variant-decor="true"]')
  assert(lowFill !== null && lowFill !== undefined && lowDecor !== null && lowDecor !== undefined
    && /\d+(?:\.\d+)? \* \(100% - 28px\)/.test(lowFill.getAttribute('style') ?? ''),
    `${variant} renders a decorative fill aligned to the native 28px thumb travel (${lowFill?.getAttribute('style')})`)
  assert((lowDecor?.querySelector('[data-effort-variant="orbit"]') !== null) === (variant === 'orbit'),
    `${variant} renders the orbit ring only for the orbit style`)
  const lowWaves = lowDecor?.querySelectorAll('[data-effort-variant="wave"]') ?? []
  assert((lowWaves.length === 1) === (variant === 'coral')
    && (variant !== 'coral' || lowWaves[0].querySelectorAll('i').length === 2),
    `${variant} renders the paired coral ripple only for the coral style`)
  assert((lowDecor?.querySelector('[data-effort-variant="ink"]') !== null) === (variant === 'ink'),
    `${variant} renders the ink halo only for the ink style`)
  const lowTides = lowDecor?.querySelectorAll('[data-effort-variant="tide"]') ?? []
  assert((lowTides.length === 1) === (variant === 'tide')
    && (variant !== 'tide' || lowTides[0].querySelectorAll('i').length === 3),
    `${variant} renders three tide bubbles only for the tide style`)
  assert(lowDecor?.querySelector('[data-effort-variant="sweep"]') === null,
    `${variant} does not sweep at a non-maximum tier`)
  assert(ownStyle.textContent.includes(`data-slider-style=${variant}`),
    `${variant} has its own scoped style rules`)
  const selectionsBefore = directory.selections.length
  if (variantInput !== null && variantInput !== undefined) {
    setNativeRangeValue.call(variantInput, '100')
    variantInput.dispatchEvent(new window.Event('input', { bubbles: true }))
  }
  assert(await waitForDirectoryEffort('ultra') && directory.selections.length > selectionsBefore
    && directory.selections.at(-1)?.provider === 'p1' && directory.selections.at(-1)?.model === 'm1'
    && directory.selections.at(-1)?.reasoningEffort === 'ultra',
    `${variant} native input writes the maximum tier through the shared directory`)
  await pause10(120)
  const maxPanel = styleHost?.querySelector('[data-effort-panel="true"]')
  assert(maxPanel?.dataset.effortStage === 'apex' && maxPanel?.dataset.effortLevel === '3',
    `${variant} marks the maximum tier as apex`)
  assert(/calc\(1(?:\.0+)? \* \(100% - 28px\)\)/.test(
    maxPanel?.querySelector('[data-effort-variant-fill="true"]')?.getAttribute('style') ?? '',
  ),
    `${variant} fill reaches the far end of the native thumb travel at maximum`)
  assert((maxPanel?.querySelector('[data-effort-variant="sweep"]') !== null) === (variant === 'aurora' || variant === 'origami'),
    `${variant} plays the short sweep only for aurora and origami at maximum`)
  assert((maxPanel?.querySelector('[data-effort-variant="orbit"]') !== null) === (variant === 'orbit'),
    `${variant} keeps its orbit indicator at maximum only for orbit`)
  const maxWaves = maxPanel?.querySelectorAll('[data-effort-variant="wave"]') ?? []
  assert((maxWaves.length === 1) === (variant === 'coral'),
    `${variant} keeps the coral ripple at maximum only for coral`)
  assert((maxPanel?.querySelector('[data-effort-variant="ink"]') !== null) === (variant === 'ink'),
    `${variant} keeps its ink halo at maximum only for ink`)
  const maxTides = maxPanel?.querySelectorAll('[data-effort-variant="tide"]') ?? []
  assert((maxTides.length === 1) === (variant === 'tide')
    && (variant !== 'tide' || maxTides[0].querySelectorAll('i').length === 3),
    `${variant} keeps its rising bubbles at maximum only for tide`)
  assert(maxPanel?.querySelector('input[type="range"]')?.getAttribute('aria-valuetext') === 'Ultracode',
    `${variant} announces the committed maximum tier name`)
  if (variant === 'coral' && maxPanel !== null && maxPanel !== undefined) {
    const coralInput = maxPanel.querySelector('input[type="range"]')
    coralInput?.dispatchEvent(new window.MouseEvent('pointerdown', { bubbles: true, clientX: 100, clientY: 40 }))
    coralInput?.dispatchEvent(new window.MouseEvent('pointermove', { bubbles: true, clientX: 105, clientY: 40 }))
    await pause10(30)
    assert(maxPanel.hasAttribute('data-dragging') && maxPanel.querySelector('[data-effort-variant="wave"]') === null,
      'coral ripple is suppressed while dragging')
    coralInput?.dispatchEvent(new window.MouseEvent('pointerup', { bubbles: true }))
    await pause10(100)
    assert(!maxPanel.hasAttribute('data-dragging')
      && maxPanel.querySelector('[data-effort-variant="wave"]')?.querySelectorAll('i').length === 2,
      'coral ripple restarts its paired rings when the maximum is committed')
  }
  const resetInput = styleHost?.querySelector('[data-effort-panel="true"] input[type="range"]')
  if (resetInput !== null && resetInput !== undefined) {
    setNativeRangeValue.call(resetInput, '0')
    resetInput.dispatchEvent(new window.Event('input', { bubbles: true }))
  }
  assert(await waitForDirectoryEffort('low'), `${variant} can be moved back to the low tier for the next style`)
  await pause10(120)
}
// ---- upstream-faithful ripple matrix remains an independent fourth style ----
directory.set({ ...directory.store.getSnapshot(), current: {
  provider: 'p1', model: 'm1', reasoningEffort: 'low',
} })
await pause10(50)
styleRef.set('ripple')
await pause10(120)
assert(styleHost?.dataset.sliderStyle === 'ripple', 'the new ripple style switches live without changing the default')
const ripplePanel = styleHost?.querySelector('[data-effort-panel="true"]')
assert(ripplePanel?.dataset.sliderStyle === 'ripple' && ripplePanel.className.includes('ripple'),
  'ripple style live-switches the open panel to its isolated matrix slider surface')
assert(ripplePanel?.querySelector('canvas') === null, 'ripple matrix style never mounts WebGL fire')
assert(ripplePanel?.querySelector('[data-effort-ripple="true"]') !== null,
  'ripple slider mounts its own accessible-hidden tier effect layer')
const rippleInput = ripplePanel?.querySelector('input[type="range"]')
let apexFx = undefined
if (rippleInput !== null && rippleInput !== undefined) {
  rippleInput.getBoundingClientRect = () => ({ x: 10, y: 20, left: 10, top: 20, right: 210, bottom: 50, width: 200, height: 30, toJSON() {} })
  Object.defineProperty(rippleInput, 'clientWidth', { configurable: true, value: 200 })
  const pointerEvent = (type, x, pointerId = 17) => {
    const event = new window.MouseEvent(type, { bubbles: true, cancelable: true, clientX: x, clientY: 35, button: 0 })
    Object.defineProperties(event, { pointerId: { value: pointerId }, isPrimary: { value: true } })
    return event
  }
  rippleInput.dispatchEvent(pointerEvent('pointerdown', 202))
  rippleInput.dispatchEvent(pointerEvent('pointermove', 202))
  rippleInput.dispatchEvent(pointerEvent('pointerup', 202))
  await pause10(60)
  assert(directory.selections.at(-1)?.reasoningEffort === 'ultra', 'ripple max selection still writes through the shared model directory')
  assert(ripplePanel?.hasAttribute('data-apex') === true && ripplePanel.querySelector('[data-effort-matrix="true"]') !== null,
    'committing the maximum rung keeps the matrix visible')
  apexFx = ripplePanel?.querySelector('[data-effort-ripple="true"]')
  assert(apexFx?.shadowRoot?.querySelector('.stage')?.getAttribute('data-play') === 'apex'
    && apexFx.shadowRoot.querySelectorAll('.spark').length === 8,
  'committing MAX starts the paired apex rings and eight-particle burst')
  assert(apexFx?.style.getPropertyValue('--bx') === '192px', 'apex burst is centred on the knob at the maximum stop')

  rippleInput.dispatchEvent(pointerEvent('pointerdown', 146, 18))
  rippleInput.dispatchEvent(pointerEvent('pointerup', 146, 18))
  await pause10(60)
  assert(directory.selections.at(-1)?.reasoningEffort === 'high', 'ripple selection continues to use the shared directory writer')
  assert(apexFx?.shadowRoot?.querySelector('.stage')?.getAttribute('data-play') === 'surge',
    'selecting a non-maximum high tier replays the tier-specific beam and ring burst')

  await pause10(1100)
  assert(apexFx?.shadowRoot?.querySelector('.stage')?.hasAttribute('data-play') === false,
    'the first high-tier burst clears after its real lifetime')
  const selectionsBeforeReselect = directory.selections.length
  rippleInput.dispatchEvent(pointerEvent('pointerdown', 146, 19))
  rippleInput.dispatchEvent(pointerEvent('pointerup', 146, 19))
  await pause10(60)
  assert(apexFx?.shadowRoot?.querySelector('.stage')?.hasAttribute('data-play') === false
    && directory.selections.length === selectionsBeforeReselect,
  'reselecting the committed rung after its burst cleared neither writes nor restarts the animation')

  const rippleSnapshot = directory.store.getSnapshot()
  const rippleGroup = rippleSnapshot.groups.find((group) => group.id === 'p1')
  const rippleModel = rippleGroup?.models.find((model) => model.id === 'm1')
  assert(Number(rippleInput.value) >= 60 && rippleInput.getAttribute('aria-valuetext') === 'High',
    'the ripple knob rests at the committed high tier before cancellation checks')
  if (rippleGroup !== undefined && rippleModel !== undefined) {
    const rangeState = () => `value=${rippleInput.value}, aria=${rippleInput.getAttribute('aria-valuetext')}, disabled=${rippleInput.disabled}, applied=${JSON.stringify(directory.store.getSnapshot().current)}`
    const parallelModel = { ...rippleModel, id: 'm2' }
    const switchedSnapshot = {
      ...rippleSnapshot,
      current: { provider: 'p1', model: 'm2', reasoningEffort: 'high' },
      groups: rippleSnapshot.groups.map((group) => group.id === 'p1'
        ? { ...group, models: [rippleModel, parallelModel] } : group),
    }
    // Hold a low-tier preview, then switch to another model with the same
    // effort id. The stale raw position must not leak into the new ladder.
    rippleInput.dispatchEvent(pointerEvent('pointerdown', 146, 20))
    rippleInput.dispatchEvent(pointerEvent('pointermove', 18, 20))
    await pause10(60)
    assert(Number(rippleInput.value) < 15, 'the held ripple pointer previews the low tier without writing it')
    directory.set(switchedSnapshot)
    await pause10(100)
    assert(Number(rippleInput.value) >= 60 && rippleInput.getAttribute('aria-valuetext') === 'High',
      `changing models mid-drag cancels the ripple preview and shows the new model applied tier (${rangeState()})`)
    directory.set(rippleSnapshot)
    await pause10(80)
    assert(Number(rippleInput.value) >= 60 && rippleInput.getAttribute('aria-valuetext') === 'High',
      `restoring the original model after a cancelled ripple gesture keeps the committed knob position (${rangeState()})`)

    // Same model, temporarily unavailable catalog: recovery must resync even
    // though the applied effort id never changed.
    rippleInput.dispatchEvent(pointerEvent('pointerdown', 146, 21))
    rippleInput.dispatchEvent(pointerEvent('pointermove', 18, 21))
    await pause10(60)
    assert(Number(rippleInput.value) < 15, 'a second held ripple drag reaches the low preview')
    directory.set({ ...rippleSnapshot, groups: [] })
    await pause10(80)
    assert(rippleInput.disabled === true, 'losing the catalog disables the ripple range mid-gesture')
    directory.set(rippleSnapshot)
    await pause10(100)
    assert(rippleInput.disabled === false && Number(rippleInput.value) >= 60
      && rippleInput.getAttribute('aria-valuetext') === 'High',
    `catalog recovery snaps the cancelled ripple gesture back to the actually applied high tier (${rangeState()})`)

    // Rejected commits must not poison the same rung: the user can retry it
    // from the currently applied tier without requiring an intermediate move.
    const selectBeforeRetry = directory.select.bind(directory)
    let retrySelectCalls = 0
    directory.select = async (selection) => {
      retrySelectCalls++
      if (retrySelectCalls === 1) throw new Error('temporary selection failure')
      return selectBeforeRetry(selection)
    }
    rippleInput.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true }))
    await pause10(80)
    assert(retrySelectCalls === 1 && directory.store.getSnapshot().current.reasoningEffort === 'high',
      'a rejected Ripple selection leaves the previously applied effort unchanged')
    assert(rippleInput.getAttribute('aria-valuetext') === 'High' && Number(rippleInput.value) >= 60
      && Number(rippleInput.value) < 90,
    `a rejected Ripple selection restores the applied tier in the visible and announced range (${rangeState()})`)
    rippleInput.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true, cancelable: true }))
    await pause10(80)
    assert(retrySelectCalls === 2 && directory.store.getSnapshot().current.reasoningEffort === 'medium'
      && rippleInput.getAttribute('aria-valuetext') === 'Medium',
    `reverse keyboard movement starts from the restored visible/applied tier (${rangeState()})`)
    rippleInput.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true }))
    await pause10(80)
    assert(retrySelectCalls === 3 && directory.store.getSnapshot().current.reasoningEffort === 'high',
      'keyboard can move back to the prior high tier after the failed write')
    rippleInput.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true }))
    await pause10(80)
    assert(retrySelectCalls === 4 && directory.store.getSnapshot().current.reasoningEffort === 'ultra',
      `the same Ripple rung can be retried after the host rejects its first commit (calls=${retrySelectCalls}, range=${rangeState()}, writes=${JSON.stringify(directory.selections.slice(-4))})`)
    directory.select = selectBeforeRetry
    rippleInput.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true, cancelable: true }))
    await pause10(80)
    assert(directory.store.getSnapshot().current.reasoningEffort === 'high',
      'retry regression fixture restores the original committed rung')
  }

  const leftKey = new window.KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true, cancelable: true })
  rippleInput.dispatchEvent(leftKey)
  await pause10(60)
  assert(leftKey.defaultPrevented && directory.selections.at(-1)?.reasoningEffort === 'medium',
    `keyboard selection moves one rung and writes through the shared model directory (selections=${JSON.stringify(directory.selections.slice(-3))}, current=${JSON.stringify(directory.store.getSnapshot().current)})`)
  assert(apexFx?.shadowRoot?.querySelector('.stage')?.getAttribute('data-play') === 'pulse'
    && ripplePanel?.hasAttribute('data-keyboard') === true,
  'keyboard selection plays its own tier burst and keeps feedback immediate while the key is held')
  rippleInput.dispatchEvent(new window.KeyboardEvent('keyup', { key: 'ArrowLeft', bubbles: true }))
  await pause10(20)
  assert(ripplePanel?.hasAttribute('data-keyboard') === false, 'keyboard release restores the knob glide')

  reduceMotion = true
  for (const listener of [...motionListeners]) listener({ matches: true, media: '(prefers-reduced-motion: reduce)' })
  await pause10(40)
  assert(apexFx?.shadowRoot?.querySelector('.stage')?.hasAttribute('data-play') === false
    && apexFx?.hasAttribute('data-effort-fx') === false,
  'enabling reduced motion clears a burst already in flight')
  const quietKey = new window.KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true, cancelable: true })
  rippleInput.dispatchEvent(quietKey)
  await pause10(60)
  assert(directory.selections.at(-1)?.reasoningEffort === 'low'
    && apexFx?.shadowRoot?.querySelector('.stage')?.hasAttribute('data-play') === false,
  'keyboard selection still writes while reduced motion suppresses decorative feedback')
  reduceMotion = false
  for (const listener of [...motionListeners]) listener({ matches: false, media: '(prefers-reduced-motion: reduce)' })
  await pause10(60)
  assert(apexFx?.shadowRoot?.querySelector('.stage')?.hasAttribute('data-play') === false,
    'restoring motion after a reduced-motion selection does not replay the burst')
  const resumeKey = new window.KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true })
  rippleInput.dispatchEvent(resumeKey)
  await pause10(60)
  assert(apexFx?.shadowRoot?.querySelector('.stage')?.getAttribute('data-play') === 'pulse',
    'a later keyboard selection resumes tier feedback once motion is restored')
  rippleInput.dispatchEvent(new window.KeyboardEvent('keyup', { key: 'ArrowRight', bubbles: true }))
}
const rippleFxCss = apexFx?.shadowRoot?.querySelector('style')?.textContent ?? ''
assert(rippleFxCss.includes('@keyframes fx-ring-lg') && rippleFxCss.includes('@keyframes fx-spark'),
  'ripple effect keeps the upstream ring and spark animation primitives in its isolated stylesheet')
styleRef.set('native')
await pause10(50)
assert(ripplePanel?.querySelector('[data-effort-ripple="true"]') === null,
  'switching from ripple to native disposes the shadow animation layer')
styleRef.set('fire')
await pause10(30)
enRow.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }))
await pause10(120)
const firePanelAfterRipple = styleHost?.querySelector('[data-effort-panel="true"]')
assert(firePanelAfterRipple?.dataset.sliderStyle === 'fire' && firePanelAfterRipple.querySelector('canvas') !== null,
  'switching from ripple back to fire mounts a fresh original renderer')
reduceMotion = true
for (const listener of [...motionListeners]) listener({ matches: true, media: '(prefers-reduced-motion: reduce)' })
await pause10(40)
assert(firePanelAfterRipple.querySelector('canvas') === null, 'reduced-motion unmounts the fire renderer instead of hiding an active WebGL loop')
reduceMotion = false
for (const listener of [...motionListeners]) listener({ matches: false, media: '(prefers-reduced-motion: reduce)' })
await pause10(40)
assert(firePanelAfterRipple.querySelector('canvas') !== null, 'disabling reduced-motion restores the fire renderer')
assert(firePanelAfterRipple?.querySelector('input[type="range"]')?.getAttribute('aria-label') === '思考强度',
  'style switching keeps the shared accessible effort control')
styleDisposer?.()
await pause10(40)
assert(styleListeners.size === 0 && document.querySelector('[data-effort-slider-host]') === null,
  'synced style watcher and panel resources are released on dispose')
assert(motionListeners.size === 0, 'reduced-motion media listener is released on panel dispose')
if (previousMatchMedia === undefined) delete window.matchMedia
else window.matchMedia = previousMatchMedia

// ---- Codex 流光: continuous pointer preview, end-only commit, reset and error recovery ----
const codexDirectory = createDirectory({
  current: { provider: 'p12', model: 'm12', reasoningEffort: 'medium' },
  groups: [{ id: 'p12', models: [{ id: 'm12', name: 'Codex Test', reasoning: {
    efforts: [
      { id: 'off', name: 'Off' },
      { id: 'low', name: 'Low' },
      { id: 'medium', name: 'Medium' },
      { id: 'high', name: 'High' },
      { id: 'max', name: 'Ultracode' },
    ],
  } }] }],
  status: 'ready',
  routable: true,
})
let codexDispose = null
const codexContext = {
  get: (name) => (name === 'sessions' ? sessions : name === 'modelDirectories' ? { directoryFor: () => codexDirectory } : undefined),
  effect: (fn) => { codexDispose = fn() },
}
styleRef.set('codex')
exportsObj.apply(codexContext, { sliderStyle: styleRef })
const codexHost = document.querySelector('[data-effort-slider-host]')
enRow.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }))
await pause10(120)
const codexPanel = codexHost?.querySelector('[data-effort-panel="true"]')
const codexRoot = codexPanel?.querySelector('[data-effort-codex="true"]')
const codexSlider = codexPanel?.querySelector('[role="slider"]')
const codexReset = codexPanel?.querySelector('button[aria-label="重置为默认推理强度"]')
assert(codexPanel?.dataset.sliderStyle === 'codex' && codexRoot !== null && codexPanel?.hasAttribute('data-codex-panel')
  && codexPanel?.querySelector('canvas') === null && codexPanel?.querySelector('input[type="range"]') === null,
  'codex style mounts its own compact card without WebGL, native range markup or legacy sliding styles')
assert(codexSlider?.getAttribute('aria-label') === '思考强度' && codexSlider?.getAttribute('aria-valuemin') === '0'
  && codexSlider?.getAttribute('aria-valuemax') === '5' && codexSlider?.getAttribute('aria-valuenow') === '3'
  && codexSlider?.getAttribute('aria-valuetext') === 'Medium' && codexSlider?.getAttribute('aria-orientation') === 'horizontal',
  'codex slider exposes a valid accessible value range including its provider-default stop')
assert(codexRoot?.querySelector('[data-effort-value="true"]')?.textContent === 'Medium'
  && codexRoot?.querySelector('button[aria-label="更改模型: Codex Test"]') !== null
  && codexReset instanceof window.HTMLButtonElement && codexReset.disabled === false,
  'codex card renders the current level, model switcher and enabled reset control')
const codexFill = codexRoot?.querySelector('[data-effort-fill="true"]')
assert(codexFill?.style.transform === 'scaleX(0.6244)' && codexRoot?.hasAttribute('data-max') === false,
  'a non-maximum codex level shows blue fill without the violet max layer')
assert(codexRoot?.querySelectorAll('[data-effort-stars="true"] i').length === 18
  && codexRoot?.querySelector('[data-effort-codex-max="true"]') !== null,
  'codex track paints the star field and max-gradient layer')

const codexKey = (key) => new window.KeyboardEvent('keydown', { key, bubbles: true, cancelable: true })
if (codexSlider !== null && codexSlider !== undefined) {
  codexSlider.getBoundingClientRect = () => ({ x: 10, y: 20, left: 10, top: 20, right: 230, bottom: 52, width: 220, height: 32, toJSON() {} })
  const codexPointer = (type, x, pointerId = 31) => {
    const event = new window.MouseEvent(type, { bubbles: true, cancelable: true, clientX: x, clientY: 36, button: 0 })
    Object.defineProperties(event, { pointerId: { value: pointerId }, isPrimary: { value: true } })
    return event
  }
  const codexX = (index) => 10 + 14 + (index / 5) * 192
  codexSlider.dispatchEvent(codexPointer('pointerdown', codexX(3)))
  await pause10(30)
  assert(codexRoot?.hasAttribute('data-dragging') === true && codexDirectory.selections.length === 0,
    'pressing the codex slider enters dragging without writing')
  codexSlider.dispatchEvent(codexPointer('pointermove', codexX(5)))
  await pause10(30)
  assert(codexRoot?.querySelector('[data-effort-value="true"]')?.textContent === 'Max'
    && codexRoot?.hasAttribute('data-max') === true && codexSlider.getAttribute('aria-valuenow') === '5'
    && codexDirectory.selections.length === 0,
    'dragging to the last codex stop previews Max optimistically without a network write')
  assert(codexRoot?.querySelectorAll('[data-effort-burst="true"] i').length === 12,
    'entering the codex maximum stop creates the 12-particle radial burst')
  codexSlider.dispatchEvent(codexPointer('pointerup', codexX(5)))
  await pause10(80)
  assert(codexDirectory.selections.length === 1 && codexDirectory.selections[0].reasoningEffort === 'max'
    && codexSlider.getAttribute('aria-valuetext') === 'Max'
    && codexRoot?.querySelector('[data-effort-value="true"]')?.textContent === 'Max'
    && codexRoot?.hasAttribute('data-dragging') === false,
    'releasing the pointer commits Max once through the shared model directory')

  codexSlider.dispatchEvent(codexPointer('pointerdown', codexX(4), 32))
  await pause10(30)
  assert(codexRoot?.querySelector('[data-effort-value="true"]')?.textContent === 'High'
    && codexRoot?.hasAttribute('data-max') === false,
    'a second drag previews moving down from Max')
  codexSlider.dispatchEvent(codexPointer('pointercancel', codexX(4), 32))
  await pause10(50)
  assert(codexRoot?.querySelector('[data-effort-value="true"]')?.textContent === 'Max'
    && codexRoot?.hasAttribute('data-max') === true && codexDirectory.selections.length === 1,
    'pointer cancellation snaps the codex preview back to the applied Max without writing')

  codexSlider.dispatchEvent(codexKey('Home'))
  await pause10(80)
  assert(codexDirectory.selections.length === 2
    && codexDirectory.selections[1].provider === 'p12' && codexDirectory.selections[1].model === 'm12'
    && !Object.hasOwn(codexDirectory.selections[1], 'reasoningEffort')
    && codexRoot?.querySelector('[data-effort-value="true"]')?.textContent === '默认'
    && codexSlider.getAttribute('aria-valuetext') === '默认' && codexRoot?.hasAttribute('data-max') === false,
    'Home commits the provider-default stop without an explicit reasoningEffort')
  codexSlider.dispatchEvent(codexKey('ArrowRight'))
  await pause10(80)
  assert(codexDirectory.selections.length === 3 && codexDirectory.selections[2].reasoningEffort === 'off'
    && codexRoot?.querySelector('[data-effort-value="true"]')?.textContent === 'OFF'
    && codexSlider.getAttribute('aria-valuetext') === 'OFF',
    'ArrowRight selects the next codex level and announces it')
  codexReset?.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }))
  await pause10(100)
  assert(codexDirectory.selections.length === 4 && !Object.hasOwn(codexDirectory.selections[3], 'reasoningEffort')
    && codexRoot?.querySelector('[data-effort-value="true"]')?.textContent === '默认'
    && codexSlider.getAttribute('aria-valuenow') === '0',
    'the Codex reset button restores provider default from an explicit level')
  const writesBeforeIdleReset = codexDirectory.selections.length
  codexReset?.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }))
  await pause10(50)
  assert(codexDirectory.selections.length === writesBeforeIdleReset,
    'pressing Codex reset while already at default does not write again')
  codexSlider.dispatchEvent(codexKey('End'))
  await pause10(80)
  assert(codexDirectory.selections.at(-1)?.reasoningEffort === 'max'
    && codexRoot?.querySelector('[data-effort-value="true"]')?.textContent === 'Max',
    'End commits the maximum codex level')
  codexSlider.dispatchEvent(codexKey('ArrowLeft'))
  await pause10(80)
  assert(codexDirectory.selections.at(-1)?.reasoningEffort === 'high'
    && codexSlider.getAttribute('aria-valuetext') === 'High'
    && codexRoot?.querySelector('[data-effort-value="true"]')?.textContent === 'High'
    && codexRoot?.hasAttribute('data-max') === false,
    'ArrowLeft commits High and clears the violet max presentation')
}

const codexState = codexDirectory.store.getSnapshot()
const codexModel = codexState.groups[0].models[0]
codexDirectory.set({
  ...codexState,
  current: { provider: 'p12', model: 'm12', reasoningEffort: 'high' },
  groups: [{ ...codexState.groups[0], models: [{ ...codexModel, reasoning: { ...codexModel.reasoning, defaultEffort: 'low' } }] }],
})
await pause10(80)
const declaredReset = codexPanel?.querySelector('button[aria-label="重置为默认推理强度"]')
assert(codexRoot?.querySelector('[data-effort-value="true"]')?.textContent === 'High'
  && codexSlider?.getAttribute('aria-valuenow') === '3'
  && declaredReset instanceof window.HTMLButtonElement && declaredReset.disabled === false,
  'a model with declared defaultEffort removes the extra Default stop and maps its level to the declared index')
declaredReset?.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }))
await pause10(100)
assert(codexDirectory.selections.at(-1)?.reasoningEffort === 'low'
  && codexRoot?.querySelector('[data-effort-value="true"]')?.textContent === 'Low'
  && codexSlider?.getAttribute('aria-valuenow') === '1',
  'Codex reset on a declared-default model writes that declared default level explicitly')
const writesAtDeclaredDefault = codexDirectory.selections.length
declaredReset?.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }))
await pause10(50)
assert(codexDirectory.selections.length === writesAtDeclaredDefault,
  'declared-default Codex reset is idempotent when already at the default rung')

if (codexSlider !== null && codexSlider !== undefined) {
  const originalSelect = codexDirectory.select
  codexDirectory.select = async () => { throw new Error('simulated Codex write rejection') }
  codexSlider.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'End', bubbles: true, cancelable: true }))
  await pause10(100)
  assert(codexRoot?.querySelector('[data-effort-value="true"]')?.textContent === '写入失败'
    && codexRoot?.querySelector('[data-effort-value="true"]')?.hasAttribute('data-error')
    && codexRoot?.hasAttribute('data-max') === false
    && codexSlider.getAttribute('aria-valuenow') === '1' && codexSlider.getAttribute('aria-valuetext') === 'Low'
    && codexDirectory.selections.length === writesAtDeclaredDefault,
    'a rejected Codex write shows the error, reverts the optimistic Max preview and leaves the applied Low rung intact')
  codexDirectory.select = originalSelect
  codexSlider.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true }))
  await pause10(100)
  assert(codexDirectory.selections.at(-1)?.reasoningEffort === 'medium'
    && codexRoot?.querySelector('[data-effort-value="true"]')?.textContent === 'Medium'
    && codexRoot?.querySelector('[data-effort-value="true"]')?.hasAttribute('data-error') === false,
    'a later successful Codex interaction commits Medium and clears the transient write error')
}
if (codexSlider !== null && codexSlider !== undefined) {
  const orderedState = codexDirectory.store.getSnapshot()
  const orderedModel = orderedState.groups[0].models[0]
  codexDirectory.set({
    ...orderedState,
    current: { provider: 'p12', model: 'm12', reasoningEffort: 'low' },
    groups: [{ ...orderedState.groups[0], models: [{ ...orderedModel, reasoning: { defaultEffort: 'low', efforts: [
      { id: 'off', name: 'Off' },
      { id: 'low', name: 'Low' },
      { id: 'max', name: 'Max' },
      { id: 'high', name: 'High' },
    ] } }] }],
  })
  await pause10(120)
  assert(codexRoot?.querySelector('[data-effort-value="true"]')?.textContent === 'Low'
    && codexSlider.getAttribute('aria-valuenow') === '1' && codexRoot?.hasAttribute('data-max') === false,
    'a catalog reorder follows the applied Low rung without inheriting max styling from the old catalog')
  codexSlider.dispatchEvent(codexKey('ArrowRight'))
  await pause10(80)
  assert(codexDirectory.selections.at(-1)?.reasoningEffort === 'max'
    && codexRoot?.querySelector('[data-effort-value="true"]')?.textContent === 'Max'
    && codexRoot?.hasAttribute('data-max') === true
    && codexRoot?.querySelectorAll('[data-effort-burst="true"] i').length === 12,
    'entering a middle rung whose id is max activates violet styling and the twelve-particle burst')
  codexSlider.dispatchEvent(codexKey('ArrowRight'))
  await pause10(80)
  assert(codexDirectory.selections.at(-1)?.reasoningEffort === 'high'
    && codexRoot?.querySelector('[data-effort-value="true"]')?.textContent === 'High'
    && codexSlider.getAttribute('aria-valuenow') === '3'
    && codexRoot?.hasAttribute('data-max') === false
    && codexRoot?.querySelector('[data-effort-burst="true"]') === null,
    'a non-max id on the final rung keeps the ordinary rail without a violet overlay or burst')
  codexSlider.dispatchEvent(codexKey('Home'))
  await pause10(80)
  const writesBeforeTopRung = codexDirectory.selections.length
  codexSlider.dispatchEvent(codexKey('End'))
  await pause10(80)
  assert(codexDirectory.selections.length === writesBeforeTopRung + 1
    && codexDirectory.selections.at(-1)?.reasoningEffort === 'high'
    && codexRoot?.hasAttribute('data-max') === false
    && codexRoot?.querySelector('[data-effort-burst="true"]') === null,
    'jumping to the final non-max rung neither paints the apex nor creates burst particles')
}
const codexStyle = document.querySelector('style[data-plugin-css="' + scopedPlugin + '/codex.module.css"]')
const builtCodexCss = codexStyle?.textContent ?? ''
const compactCodexCss = builtCodexCss.replace(/\s+/g, '')
assert(/@keyframes [\w-]*codex-max-flow\{/.test(builtCodexCss)
  && /@keyframes [\w-]*codex-max-bloom\{/.test(builtCodexCss)
  && /@keyframes [\w-]*codex-burst\{/.test(builtCodexCss)
  && /@keyframes [\w-]*codex-star-drift\{/.test(builtCodexCss)
  && /@media\s*\(prefers-reduced-motion:reduce\)/.test(builtCodexCss),
  'the built client ships Codex keyframe motion plus reduced-motion fallbacks')
assert(compactCodexCss.includes('--codex-surface:#fff') && compactCodexCss.includes('--codex-surface:#2d2d2d')
  && compactCodexCss.includes('--codex-focus:#339cff')
  && compactCodexCss.includes('--codex-ease-out:cubic-bezier(.2,.8,.2,1)')
  && compactCodexCss.includes('--codex-ease-scroll:cubic-bezier(.22,1,.36,1)')
  && ['width:22px;height:22px', 'border-radius:6px', 'top:-4px;right:-4px'].every((rule) => compactCodexCss.includes(rule)),
  'the built Codex stylesheet carries the reference light/dark palette, easing tokens and reset geometry')
codexDispose?.()
await pause10(50)
assert(document.querySelector('[data-effort-slider-host]') === null && styleListeners.size === 0,
  'disposing the Codex host releases its panel and synced style listener')

// ---- Big Fat Fish（大肥鱼）: fish knob drag, hold-to-grab sticker, release without commit ----
const fishDirectory = createDirectory({
  current: { provider: 'p13', model: 'm13', reasoningEffort: 'medium' },
  groups: [{ id: 'p13', models: [{ id: 'm13', name: 'Fish Test', reasoning: {
    defaultEffort: 'off',
    efforts: [
      { id: 'off', name: 'Off' },
      { id: 'low', name: 'Low' },
      { id: 'medium', name: 'Medium' },
      { id: 'high', name: 'High' },
      { id: 'max', name: 'Ultracode' },
    ],
  } }] }],
  status: 'ready',
  routable: true,
})
let fishDispose = null
const fishContext = {
  get: (name) => (name === 'sessions' ? sessions : name === 'modelDirectories' ? { directoryFor: () => fishDirectory } : undefined),
  effect: (fn) => { fishDispose = fn() },
}
styleRef.set('fish')
exportsObj.apply(fishContext, { sliderStyle: styleRef })
const fishHost = document.querySelector('[data-effort-slider-host]')
enRow.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }))
await pause10(140)
const fishPanel = fishHost?.querySelector('[data-effort-panel="true"]')
const fishRoot = fishPanel?.querySelector('[data-effort-fish="true"]')
const fishSlider = fishPanel?.querySelector('[role="slider"]')
const fishTilt = fishPanel?.querySelector('[data-effort-fish-tilt="true"]')
const fishReset = fishPanel?.querySelector('button[aria-label="重置为默认推理强度"]')
assert(fishPanel?.dataset.sliderStyle === 'fish' && fishPanel?.hasAttribute('data-fish-panel')
  && fishRoot !== null && fishSlider !== null
  && fishPanel?.querySelector('input[type="range"]') === null && fishPanel?.querySelector('canvas') === null,
  'fish style mounts its own ocean card without WebGL, native range markup or legacy sliding styles')
assert(fishPanel?.querySelector('[data-effort-fish-card="true"]') !== null
  && fishRoot?.querySelector('[data-effort-knob="true"] img')?.getAttribute('src')?.startsWith('data:image/webp;base64,')
  && fishRoot?.querySelector('[data-effort-fish-strip="true"]')?.getAttribute('style')?.includes('data:image/webp;base64,'),
  'the fish knob renders the inlined 大肥鱼 portrait and the grabbed state preloads the inlined sticker strip')
assert(fishRoot?.querySelector('[data-effort-fish-tail="true"]')?.getAttribute('style')?.includes('data:image/webp;base64,')
  && fishRoot?.querySelector('[data-effort-fish-sparks="true"]')?.getAttribute('style')?.includes('data:image/webp;base64,')
  && fishRoot?.querySelectorAll('[data-effort-fish-bubble="true"]').length === 3
  && fishRoot?.querySelectorAll('[data-tick]').length === 0,
  'the filled rail carries the inlined whale-tail watermark and three rising bubbles, the sticker carries its inlined blue sparks, and the old bead ticks are gone')
assert(fishRoot?.querySelector('[data-effort-value="true"]')?.textContent === 'Medium'
  && fishPanel?.querySelector('[data-effort-fish-hint="true"]')?.textContent?.includes('长按大肥鱼，把它拎起来')
  && fishRoot?.querySelector('button[aria-label="更改模型: Fish Test"]') !== null
  && fishReset instanceof window.HTMLButtonElement && fishReset.disabled === false,
  'fish card renders the current level, model switcher, reset control and the long-press hint')
assert(fishSlider?.getAttribute('aria-label') === '思考强度' && fishSlider?.getAttribute('aria-valuemin') === '0'
  && fishSlider?.getAttribute('aria-valuemax') === '4' && fishSlider?.getAttribute('aria-valuenow') === '2'
  && fishSlider?.getAttribute('aria-valuetext') === 'Medium' && fishSlider?.getAttribute('aria-describedby') !== null,
  'fish slider exposes accessible value semantics and is described by the hold hint')
assert(fishSlider?.style.getPropertyValue('--fish-ratio') === '0.5000'
  && fishRoot?.querySelectorAll('[data-effort-fish-track="true"] span').length > 0
  && fishRoot?.getAttribute('data-fish-state') === 'idle',
  'the fish knob starts at the applied medium ratio and the track paints its scale')
assert(fishRoot?.querySelectorAll('[data-effort-fish-label="true"]').length === 5
  && fishRoot?.querySelectorAll('[data-effort-fish-label="true"]')[4]?.textContent === 'MAX',
  'the fish rail renders one label per stop from OFF through MAX')

const fishKey = (key, options = {}) => new window.KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, ...options })
const fishKeyUp = (key) => new window.KeyboardEvent('keyup', { key, bubbles: true, cancelable: true })
if (fishSlider !== null && fishSlider !== undefined) {
  fishSlider.getBoundingClientRect = () => ({ x: 10, y: 20, left: 10, top: 20, right: 268, bottom: 88, width: 258, height: 68, toJSON() {} })
  const fishPointer = (type, x, y = 54, pointerId = 41) => {
    const event = new window.MouseEvent(type, { bubbles: true, cancelable: true, clientX: x, clientY: y, button: 0 })
    Object.defineProperties(event, { pointerId: { value: pointerId }, isPrimary: { value: true } })
    return event
  }
  const knobCenter = (index) => 10 + 42 + (index / 4) * (258 - 84)

  // A quick tap on the fish changes nothing and must not commit.
  fishSlider.dispatchEvent(fishPointer('pointerdown', knobCenter(2)))
  await pause10(40)
  assert(fishRoot?.getAttribute('data-fish-state') === 'pressing' && fishDirectory.selections.length === 0
    && fishRoot?.querySelector('[data-effort-fish-hint="true"]')?.hasAttribute('data-active') === true,
    'pressing the fish knob enters the pressing state with an active hint and no write')
  fishSlider.dispatchEvent(fishPointer('pointerup', knobCenter(2)))
  await pause10(50)
  assert(fishRoot?.getAttribute('data-fish-state') === 'idle' && fishDirectory.selections.length === 0
    && fishRoot?.querySelector('[data-effort-value="true"]')?.textContent === 'Medium',
    'a quick tap on the fish knob commits nothing and keeps the applied level')

  // Long press: hold still for the threshold, then wiggle the pointer and release.
  fishSlider.dispatchEvent(fishPointer('pointerdown', knobCenter(2), 45, 42))
  await pause10(150)
  assert(fishRoot?.getAttribute('data-fish-state') === 'pressing' && fishDirectory.selections.length === 0,
    'the fish knob stays pressed before the hold threshold, keeping its applied level')
  await pause10(330)
  assert(fishRoot?.getAttribute('data-fish-state') === 'grabbed' && fishRoot?.hasAttribute('data-grabbed') === true
    && fishRoot?.getAttribute('data-level') === 'medium'
    && fishPanel?.querySelector('[data-effort-fish-status="true"]')?.textContent === '大肥鱼被拎起来了'
    && fishPanel?.querySelector('[data-effort-fish-hint="true"]')?.textContent?.includes('被拎起来啦 · 松手放回原位')
    && fishDirectory.selections.length === 0 && fishSlider.getAttribute('aria-valuenow') === '2',
    'holding the fish past the threshold lifts it into the grabbed sticker state without changing the level')
  fishSlider.dispatchEvent(fishPointer('pointermove', knobCenter(2) + 20, 47, 42))
  await pause10(40)
  assert(fishRoot?.getAttribute('data-fish-state') === 'grabbed'
    && fishTilt?.style.getPropertyValue('--grab-x') === '12.0px'
    && fishTilt?.style.getPropertyValue('--grab-tilt') === '16.0deg'
    && fishDirectory.selections.length === 0,
    'moving the pointer while grabbed swings the sticker with a clamped offset and tilt, still without a write')
  fishSlider.dispatchEvent(fishPointer('pointerup', knobCenter(2) + 20, 47, 42))
  await pause10(40)
  assert(fishRoot?.getAttribute('data-fish-state') === 'dropping' && fishDirectory.selections.length === 0
    && fishTilt?.style.getPropertyValue('--grab-x') === '0px'
    && fishTilt?.style.getPropertyValue('--grab-tilt') === '0deg'
    && fishRoot?.querySelector('[data-effort-value="true"]')?.textContent === 'Medium'
    && fishSlider.getAttribute('aria-valuenow') === '2',
    'releasing a grabbed fish drops it back with zero writes and unchanged Medium value')
  await pause10(600)
  assert(fishRoot?.getAttribute('data-fish-state') === 'idle' && fishDirectory.selections.length === 0,
    'the dropping animation settles back to idle without committing anything')

  // Dragging from the fish: continuous ratio then a single commit on release.
  fishSlider.dispatchEvent(fishPointer('pointerdown', knobCenter(2), 45, 43))
  await pause10(30)
  fishSlider.dispatchEvent(fishPointer('pointermove', knobCenter(4) + 10, 45, 43))
  await pause10(50)
  assert(fishRoot?.getAttribute('data-fish-state') === 'dragging'
    && fishSlider.style.getPropertyValue('--fish-ratio') === '1.0000'
    && fishRoot?.querySelector('[data-effort-value="true"]')?.textContent === 'Ultracode'
    && fishRoot?.hasAttribute('data-max') === true
    && fishDirectory.selections.length === 0,
    'dragging past the slop cancels the hold and tracks the pointer continuously to the maximum stop without writing')
  fishSlider.dispatchEvent(fishPointer('pointerup', knobCenter(4) + 10, 45, 43))
  await pause10(120)
  assert(fishDirectory.selections.length === 1 && fishDirectory.selections[0].reasoningEffort === 'max'
    && fishSlider.getAttribute('aria-valuetext') === 'Ultracode'
    && fishRoot?.getAttribute('data-fish-state') === 'idle',
    'releasing a fish drag commits the previewed maximum exactly once through the shared directory')

  // Dragging from the track and cancelling snaps back without writing.
  const selectionsAfterDrag = fishDirectory.selections.length
  fishSlider.dispatchEvent(fishPointer('pointerdown', knobCenter(2), 45, 44))
  await pause10(40)
  assert(fishRoot?.getAttribute('data-fish-state') === 'dragging'
    && fishRoot?.querySelector('[data-effort-value="true"]')?.textContent === 'Medium'
    && fishSlider.style.getPropertyValue('--fish-ratio') === '0.5000',
    'pressing the empty track jumps the fish to that ratio and starts a drag')
  fishSlider.dispatchEvent(fishPointer('pointercancel', knobCenter(2), 45, 44))
  await pause10(50)
  assert(fishRoot?.getAttribute('data-fish-state') === 'idle' && fishDirectory.selections.length === selectionsAfterDrag
    && fishRoot?.querySelector('[data-effort-value="true"]')?.textContent === 'Ultracode'
    && fishSlider.style.getPropertyValue('--fish-ratio') === '1.0000',
    'pointer cancellation snaps the fish back to the applied maximum without writing')

  // Keyboard: arrows commit, Space/Enter hold grabs without committing, Escape cancels.
  fishSlider.dispatchEvent(fishKey('ArrowLeft'))
  await pause10(100)
  assert(fishDirectory.selections.length === selectionsAfterDrag + 1
    && fishDirectory.selections.at(-1).reasoningEffort === 'high'
    && fishRoot?.querySelector('[data-effort-value="true"]')?.textContent === 'High'
    && fishSlider.style.getPropertyValue('--fish-ratio') === '0.7500',
    'ArrowLeft moves the fish to High and commits it')
  const selectionsBeforeSpace = fishDirectory.selections.length
  fishSlider.dispatchEvent(fishKey(' '))
  await pause10(40)
  assert(fishRoot?.getAttribute('data-fish-state') === 'grabbed'
    && fishPanel?.querySelector('[data-effort-fish-status="true"]')?.textContent === '大肥鱼被拎起来了',
    'holding Space on the focused fish slider starts the grabbed state')
  fishSlider.dispatchEvent(fishKey(' ', { repeat: true }))
  await pause10(30)
  assert(fishRoot?.getAttribute('data-fish-state') === 'grabbed' && fishDirectory.selections.length === selectionsBeforeSpace,
    'auto-repeated Space keydowns neither restart nor commit the grabbed state')
  fishSlider.dispatchEvent(fishKeyUp(' '))
  await pause10(40)
  assert(fishRoot?.getAttribute('data-fish-state') === 'dropping'
    && fishDirectory.selections.length === selectionsBeforeSpace
    && fishSlider.getAttribute('aria-valuetext') === 'High',
    'releasing Space drops the fish back without changing High')
  await pause10(600)
  fishSlider.dispatchEvent(fishKey('Enter'))
  await pause10(40)
  assert(fishRoot?.getAttribute('data-fish-state') === 'grabbed', 'holding Enter also picks the fish up')
  fishSlider.dispatchEvent(fishKey('Escape'))
  await pause10(40)
  assert(fishRoot?.getAttribute('data-fish-state') === 'dropping' && fishDirectory.selections.length === selectionsBeforeSpace,
    'Escape cancels a keyboard grab without changing the value')
  fishSlider.dispatchEvent(fishKeyUp('Enter'))
  await pause10(600)
  assert(fishRoot?.getAttribute('data-fish-state') === 'idle', 'keyboard grab settles back to idle')

  // Reset returns to the declared default, and failure reverts an optimistic preview.
  fishReset?.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }))
  await pause10(120)
  assert(fishDirectory.selections.at(-1)?.reasoningEffort === 'off'
    && fishRoot?.querySelector('[data-effort-value="true"]')?.textContent === 'OFF'
    && fishSlider.getAttribute('aria-valuenow') === '0'
    && fishSlider.style.getPropertyValue('--fish-ratio') === '0.0000',
    'the fish reset control writes the declared default OFF and returns the knob to the left end')
  const writesBeforeFailure = fishDirectory.selections.length
  const originalFishSelect = fishDirectory.select
  fishDirectory.select = async () => { throw new Error('simulated fish write rejection') }
  fishSlider.dispatchEvent(fishKey('End'))
  await pause10(120)
  assert(fishRoot?.querySelector('[data-effort-value="true"]')?.textContent === '写入失败'
    && fishRoot?.querySelector('[data-effort-value="true"]')?.hasAttribute('data-error')
    && fishSlider.getAttribute('aria-valuenow') === '0' && fishSlider.getAttribute('aria-valuetext') === 'OFF'
    && fishSlider.style.getPropertyValue('--fish-ratio') === '0.0000'
    && fishDirectory.selections.length === writesBeforeFailure,
    'a rejected fish write shows the error and snaps the optimistic End preview back to the applied OFF rung')
  fishDirectory.select = originalFishSelect
  fishSlider.dispatchEvent(fishKey('ArrowRight'))
  await pause10(120)
  assert(fishDirectory.selections.at(-1)?.reasoningEffort === 'low'
    && fishRoot?.querySelector('[data-effort-value="true"]')?.textContent === 'Low'
    && fishRoot?.querySelector('[data-effort-value="true"]')?.hasAttribute('data-error') === false,
    'a later fish interaction commits Low and clears the transient write error')

  // Window blur during a hold cancels the pending timer for good.
  fishSlider.dispatchEvent(fishPointer('pointerdown', knobCenter(1), 45, 45))
  await pause10(90)
  window.dispatchEvent(new window.Event('blur'))
  await pause10(60)
  const selectionsAfterBlur = fishDirectory.selections.length
  await pause10(420)
  assert(fishRoot?.getAttribute('data-fish-state') === 'idle' && fishDirectory.selections.length === selectionsAfterBlur,
    'window blur cancels a pending hold so the fish never gets stuck grabbed and nothing is written')

  // Pointer that wanders past the slop before the threshold becomes a drag, not a grab.
  fishSlider.dispatchEvent(fishPointer('pointerdown', knobCenter(1), 45, 46))
  await pause10(60)
  fishSlider.dispatchEvent(fishPointer('pointermove', knobCenter(3), 45, 46))
  await pause10(50)
  assert(fishRoot?.getAttribute('data-fish-state') === 'dragging'
    && fishRoot?.hasAttribute('data-grabbed') === false
    && fishRoot?.querySelector('[data-effort-value="true"]')?.textContent === 'High',
    'moving beyond the slop before the threshold converts the press into a fish drag instead of a grab')
  fishSlider.dispatchEvent(fishPointer('pointerup', knobCenter(3), 45, 46))
  await pause10(120)
  assert(fishDirectory.selections.at(-1)?.reasoningEffort === 'high'
    && fishRoot?.getAttribute('data-fish-state') === 'idle',
    'the converted drag commits High on release')
}
const fishStyle = document.querySelector('style[data-plugin-css="' + scopedPlugin + '/fish.module.css"]')
const builtFishCss = fishStyle?.textContent ?? ''
const compactFishCss = builtFishCss.replace(/\s+/g, '')
assert(/@keyframes [\w-]*fish-grab-play\{/.test(builtFishCss)
  && /@keyframes [\w-]*fish-hold-fill\{/.test(builtFishCss)
  && /@keyframes [\w-]*fish-dangle\{/.test(builtFishCss)
  && /@keyframes [\w-]*fish-land\{/.test(builtFishCss)
  && /@keyframes [\w-]*fish-sheen\{/.test(builtFishCss)
  && /@keyframes [\w-]*fish-breathe\{/.test(builtFishCss)
  && /@keyframes [\w-]*fish-sparks-bob\{/.test(builtFishCss)
  && /@keyframes [\w-]*fish-tail-drift\{/.test(builtFishCss)
  && /@keyframes [\w-]*fish-bubble-rise\{/.test(builtFishCss)
  && !/fish-flow|fish-bubbles/.test(builtFishCss)
  && /@media\s*\(prefers-reduced-motion:reduce\)/.test(builtFishCss)
  && compactFishCss.includes('animation:none!important'),
  'the built fish stylesheet ships sprite/hold/dangle/land/sheen/breathe/sparks/tail/bubble keyframes, drops the old scallop-wave keyframes, and keeps reduced-motion fallbacks')
assert(compactFishCss.includes('--fish-surface:linear-gradient(155deg,#fcfdff')
  && compactFishCss.includes('--fish-surface:linear-gradient(155deg,#15293b')
  && compactFishCss.includes('--fish-title-weight:600')
  && compactFishCss.includes('--fish-title-weight:560')
  && compactFishCss.includes('--fish-track-ring:#3f78e8')
  && compactFishCss.includes('--fish-track-ring:#3f7be8')
  && compactFishCss.includes('--fish-fill-a:#4584fd')
  && compactFishCss.includes('--fish-fill-a:#2e6ee2')
  && compactFishCss.includes('width:calc(var(--fish-ratio,0)*(100%-42px))')
  && compactFishCss.includes('translateX(calc(var(--fish-ratio,0)*(100%-84px)))')
  && compactFishCss.includes('background-size:1280px80px')
  && compactFishCss.includes('steps(16,end)'),
  'the built fish stylesheet carries light/dark track and fill tokens, dark-theme weight compensation, the 84px sticker travel geometry and the 16-frame 80px sprite geometry')
assert((code.match(/data:image\/webp;base64,/g) ?? []).length >= 4,
  'all four 大肥鱼 webp assets (sticker, grabbed strip, sparks and whale tail) are inlined in the shipped client bundle')
fishDispose?.()
await pause10(50)
assert(document.querySelector('[data-effort-slider-host]') === null && styleListeners.size === 0,
  'disposing the fish host releases its panel and synced style listener')

// ---- Little Whale（小鲸鱼）: rail drag, snap commit, cancel, keyboard, reset and inline artwork ----
const whaleDirectory = createDirectory({
  current: { provider: 'p14', model: 'm14', reasoningEffort: 'medium' },
  groups: [{ id: 'p14', models: [{ id: 'm14', name: 'Whale Test', reasoning: {
    defaultEffort: 'off',
    efforts: [
      { id: 'off', name: 'Off' },
      { id: 'low', name: 'Low' },
      { id: 'medium', name: 'Medium' },
      { id: 'high', name: 'High' },
      { id: 'max', name: 'Ultracode' },
    ],
  } }] }],
  status: 'ready',
  routable: true,
})
let whaleDispose = null
const whaleContext = {
  get: (name) => (name === 'sessions' ? sessions : name === 'modelDirectories' ? { directoryFor: () => whaleDirectory } : undefined),
  effect: (fn) => { whaleDispose = fn() },
}
styleRef.set('whale')
exportsObj.apply(whaleContext, { sliderStyle: styleRef })
const whaleHost = document.querySelector('[data-effort-slider-host]')
enRow.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }))
await pause10(140)
const whalePanel = whaleHost?.querySelector('[data-effort-panel="true"]')
const whaleRoot = whalePanel?.querySelector('[data-effort-whale="true"]')
const whaleSlider = whalePanel?.querySelector('[role="slider"]')
const whaleReset = whalePanel?.querySelector('button[aria-label="重置为默认推理强度"]')
assert(whalePanel?.dataset.sliderStyle === 'whale' && whalePanel?.hasAttribute('data-whale-panel')
  && whaleRoot !== null && whaleSlider !== null
  && whalePanel?.querySelector('input[type="range"]') === null && whalePanel?.querySelector('canvas') === null,
  'whale style mounts its own Little Whale card without WebGL, native range markup or legacy sliding styles')
assert(whalePanel?.querySelector('[data-effort-whale-card="true"]') !== null
  && whaleRoot?.querySelector('[data-effort-whale-head="true"]')?.getAttribute('src')?.startsWith('data:image/webp;base64,')
  && whaleRoot?.querySelector('[data-effort-whale-tail="true"]')?.getAttribute('style')?.includes('data:image/webp;base64,')
  && whaleRoot?.querySelector('[data-effort-whale-fill="true"]')?.getAttribute('style')?.includes('data:image/webp;base64,'),
  'the whale card inlines its head, bow-tied tail and wave-fill artwork as data URLs')
assert(whaleRoot?.querySelector('[data-effort-value="true"]')?.textContent === 'Medium'
  && whalePanel?.querySelector('[data-effort-whale-hint="true"]')?.textContent?.includes('拖动小鲸鱼，让它向更高档位游动')
  && whaleRoot?.querySelector('button[aria-label="更改模型: Whale Test"]') !== null
  && whaleReset instanceof window.HTMLButtonElement && whaleReset.disabled === false,
  'whale card renders the current level, model switcher, reset control and drag hint')
assert(whaleSlider?.getAttribute('aria-label') === '思考强度' && whaleSlider?.getAttribute('aria-valuemin') === '0'
  && whaleSlider?.getAttribute('aria-valuemax') === '4' && whaleSlider?.getAttribute('aria-valuenow') === '2'
  && whaleSlider?.getAttribute('aria-valuetext') === 'Medium' && whaleSlider?.getAttribute('aria-describedby') !== null,
  'whale slider exposes accessible value semantics and is described by its hint')
assert(whaleSlider?.style.getPropertyValue('--whale-ratio') === '0.5000'
  && whaleRoot?.getAttribute('data-whale-state') === 'idle'
  && whaleRoot?.querySelectorAll('[data-effort-whale-label="true"]').length === 5
  && whaleRoot?.querySelectorAll('[data-effort-whale-label="true"]')[4]?.textContent === 'MAX',
  'the whale rail starts at Medium and renders one label per stop from OFF through MAX')

const whaleKey = (key, options = {}) => new window.KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, ...options })
if (whaleSlider !== null && whaleSlider !== undefined) {
  whaleSlider.getBoundingClientRect = () => ({ x: 10, y: 20, left: 10, top: 20, right: 310, bottom: 99.2, width: 300, height: 79.2, toJSON() {} })
  const whaleX = (ratio) => 10 + 300 * (279 / 1188) + ratio * 300 * ((1049 - 279) / 1188)
  const whalePointer = (type, x, y = 60, pointerId = 51) => {
    const event = new window.MouseEvent(type, { bubbles: true, cancelable: true, clientX: x, clientY: y, button: 0 })
    Object.defineProperties(event, { pointerId: { value: pointerId }, isPrimary: { value: true } })
    return event
  }

  whaleSlider.dispatchEvent(whalePointer('pointerdown', whaleX(0.5), 60, 51))
  await pause10(40)
  assert(whaleRoot?.getAttribute('data-whale-state') === 'dragging'
    && whaleSlider.style.getPropertyValue('--whale-ratio') === '0.5000'
    && whaleRoot?.querySelector('[data-effort-value="true"]')?.textContent === 'Medium'
    && whaleDirectory.selections.length === 0,
    'pressing the rail starts a continuous drag at the applied Medium ratio without writing')
  whaleSlider.dispatchEvent(whalePointer('pointermove', whaleX(1) + 12, 60, 51))
  await pause10(50)
  assert(whaleRoot?.getAttribute('data-whale-state') === 'dragging'
    && whaleSlider.style.getPropertyValue('--whale-ratio') === '1.0000'
    && whaleRoot?.querySelector('[data-effort-value="true"]')?.textContent === 'Ultracode'
    && whaleRoot?.hasAttribute('data-max') === true
    && whaleDirectory.selections.length === 0,
    'dragging the whale rail to the far stop previews MAX and its apex state without writing')
  whaleSlider.dispatchEvent(whalePointer('pointerup', whaleX(1) + 12, 60, 51))
  await pause10(120)
  assert(whaleDirectory.selections.length === 1 && whaleDirectory.selections[0].reasoningEffort === 'max'
    && whaleRoot?.getAttribute('data-whale-state') === 'idle'
    && whaleSlider.getAttribute('aria-valuetext') === 'Ultracode',
    'releasing the whale drag commits the previewed maximum exactly once')

  const assignmentsAfterDrag = whaleDirectory.selections.length
  whaleSlider.dispatchEvent(whalePointer('pointerdown', whaleX(0.5), 60, 52))
  await pause10(30)
  whaleSlider.dispatchEvent(whalePointer('pointermove', whaleX(0.75), 60, 52))
  await pause10(30)
  whaleSlider.dispatchEvent(whalePointer('pointercancel', whaleX(0.75), 60, 52))
  await pause10(60)
  assert(whaleRoot?.getAttribute('data-whale-state') === 'idle'
    && whaleDirectory.selections.length === assignmentsAfterDrag
    && whaleRoot?.querySelector('[data-effort-value="true"]')?.textContent === 'Ultracode'
    && whaleSlider.style.getPropertyValue('--whale-ratio') === '1.0000',
    'pointer cancellation snaps the whale back to the applied maximum without writing')

  whaleSlider.dispatchEvent(whaleKey('ArrowLeft'))
  await pause10(100)
  assert(whaleDirectory.selections.length === assignmentsAfterDrag + 1
    && whaleDirectory.selections.at(-1).reasoningEffort === 'high'
    && whaleRoot?.querySelector('[data-effort-value="true"]')?.textContent === 'High'
    && whaleSlider.style.getPropertyValue('--whale-ratio') === '0.7500',
    'ArrowLeft swims the whale to High and commits it')

  whaleReset?.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }))
  await pause10(120)
  assert(whaleDirectory.selections.at(-1)?.reasoningEffort === 'off'
    && whaleRoot?.querySelector('[data-effort-value="true"]')?.textContent === 'OFF'
    && whaleSlider.getAttribute('aria-valuenow') === '0'
    && whaleSlider.style.getPropertyValue('--whale-ratio') === '0.0000',
    'the whale reset control writes the declared default OFF and empties the rail')

  const whaleWritesBeforeFailure = whaleDirectory.selections.length
  const originalWhaleSelect = whaleDirectory.select
  whaleDirectory.select = async () => { throw new Error('simulated whale write rejection') }
  whaleSlider.dispatchEvent(whaleKey('End'))
  await pause10(120)
  assert(whaleRoot?.querySelector('[data-effort-value="true"]')?.textContent === '写入失败'
    && whaleRoot?.querySelector('[data-effort-value="true"]')?.hasAttribute('data-error')
    && whaleSlider.getAttribute('aria-valuenow') === '0' && whaleSlider.getAttribute('aria-valuetext') === 'OFF'
    && whaleSlider.style.getPropertyValue('--whale-ratio') === '0.0000'
    && whaleDirectory.selections.length === whaleWritesBeforeFailure,
    'a rejected whale write shows the error and snaps the optimistic preview back to the applied OFF stop')
  whaleDirectory.select = originalWhaleSelect
  whaleSlider.dispatchEvent(whaleKey('ArrowRight'))
  await pause10(120)
  assert(whaleDirectory.selections.at(-1)?.reasoningEffort === 'low'
    && whaleRoot?.querySelector('[data-effort-value="true"]')?.textContent === 'Low'
    && whaleRoot?.querySelector('[data-effort-value="true"]')?.hasAttribute('data-error') === false,
    'a later whale interaction commits Low and clears the transient write error')

  const whaleWritesBeforeBlur = whaleDirectory.selections.length
  whaleSlider.dispatchEvent(whalePointer('pointerdown', whaleX(0.25), 60, 53))
  await pause10(30)
  whaleSlider.dispatchEvent(whalePointer('pointermove', whaleX(0.75), 60, 53))
  await pause10(30)
  window.dispatchEvent(new window.Event('blur'))
  await pause10(60)
  assert(whaleRoot?.getAttribute('data-whale-state') === 'idle'
    && whaleDirectory.selections.length === whaleWritesBeforeBlur
    && whaleRoot?.querySelector('[data-effort-value="true"]')?.textContent === 'Low'
    && whaleSlider.style.getPropertyValue('--whale-ratio') === '0.2500',
    'window blur cancels an active whale drag and returns the rail to the applied Low stop without writing')
}
const whaleStyle = document.querySelector('style[data-plugin-css="' + scopedPlugin + '/whale.module.css"]')
const builtWhaleCss = whaleStyle?.textContent ?? ''
const compactWhaleCss = builtWhaleCss.replace(/\s+/g, '')
assert(/@keyframes [\w-]*whale-sheen\{/.test(builtWhaleCss)
  && /@keyframes [\w-]*whale-float\{/.test(builtWhaleCss)
  && /@keyframes [\w-]*whale-card-in\{/.test(builtWhaleCss)
  && /@media\s*\(prefers-reduced-motion:reduce\)/.test(builtWhaleCss)
  && compactWhaleCss.includes('animation:none!important'),
  'the built whale stylesheet ships float/sheen/card keyframes and stops every animation under reduced motion')
assert(compactWhaleCss.includes('--whale-surface:linear-gradient(155deg,#fbfdff')
  && compactWhaleCss.includes('--whale-surface:linear-gradient(155deg,#162b3e')
  && compactWhaleCss.includes('--whale-title-weight:600')
  && compactWhaleCss.includes('--whale-title-weight:560')
  && compactWhaleCss.includes('aspect-ratio:1188/314')
  && compactWhaleCss.includes('left:2.023%')
  && compactWhaleCss.includes('width:calc(var(--whale-ratio,0)*97.218%)'),
  'the built whale stylesheet carries light/dark surfaces, dark-theme weight compensation and the continuous 97.218% inner-track fill geometry')
assert((code.match(/data:image\/webp;base64,/g) ?? []).length >= 7,
  'all whale and fish webp assets (three whale pieces plus four fish pieces) are inlined in the shipped client bundle')
whaleDispose?.()
await pause10(50)
assert(document.querySelector('[data-effort-slider-host]') === null && styleListeners.size === 0,
  'disposing the whale host releases its panel and synced style listener')

// ---- Claude reset chip clears an explicit effort so the provider default applies ----
const providerDefaultDirectory = createDirectory({
  current: { provider: 'p11', model: 'm11', reasoningEffort: 'high' },
  groups: [{ id: 'p11', models: [{ id: 'm11', reasoning: {
    efforts: [{ id: 'low', name: 'Low' }, { id: 'high', name: 'High' }],
  } }] }],
  status: 'ready',
})
let providerDefaultDispose = null
const providerDefaultCtx = {
  get: (name) => (name === 'sessions' ? sessions : name === 'modelDirectories' ? { directoryFor: () => providerDefaultDirectory } : undefined),
  effect: (fn) => { providerDefaultDispose = fn() },
}
styleRef.set('claude')
exportsObj.apply(providerDefaultCtx, { sliderStyle: styleRef })
const providerDefaultHost = document.querySelector('[data-effort-slider-host]')
enRow.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }))
await pause10(120)
const providerDefaultPanel = providerDefaultHost?.querySelector('[data-effort-panel="true"]')
const resetChip = providerDefaultPanel?.querySelector('button')
assert(resetChip?.textContent === '默认', 'Claude exposes the provider-default chip only when the model does not declare a default')
resetChip?.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }))
await pause10(100)
assert(providerDefaultDirectory.selections.length === 1
  && providerDefaultDirectory.selections[0].provider === 'p11'
  && providerDefaultDirectory.selections[0].model === 'm11'
  && !Object.hasOwn(providerDefaultDirectory.selections[0], 'reasoningEffort'),
'provider-default reset saves the same model without an explicit reasoningEffort')
assert(providerDefaultPanel?.dataset.default === 'true', 'provider-default reset updates the Claude slider state')
assert(providerDefaultPanel?.querySelector('input[type="range"]')?.getAttribute('aria-valuetext') === '默认',
  'provider-default state is announced as Default instead of OFF')
assert(providerDefaultPanel?.querySelector('[aria-label="默认"]') !== null,
  'Claude current-value label exposes the provider-default state')
providerDefaultDispose?.()
await pause10(40)

// ---- 面板排查提示：供给配置引用变化时热更新（路由覆盖 / 默认方言 / 开关 / 诊断报告） ----
{
  const runtimeDirectory = createDirectory({
    current: { provider: 'my-gateway', model: 'm-runtime', reasoningEffort: 'high' },
    groups: [{ id: 'my-gateway', models: [{ id: 'm-runtime', reasoning: { efforts: [{ id: 'low', name: 'Low' }, { id: 'high', name: 'High' }], defaultEffort: 'low' } }] }],
    status: 'ready',
  })
  let runtimeEnabled = true
  let runtimeDefaultDialect = 'effort'
  let runtimeRoutes = {}
  let runtimeDebugReport = false
  const runtimeListeners = new Set()
  const makeRuntimeRef = (read) => ({
    get: read,
    subscribe: (listener) => { runtimeListeners.add(listener); return () => runtimeListeners.delete(listener) },
  })
  const enabledRef = makeRuntimeRef(() => runtimeEnabled)
  const defaultDialectRef = makeRuntimeRef(() => runtimeDefaultDialect)
  const routesRef = makeRuntimeRef(() => runtimeRoutes)
  const debugReportRef = makeRuntimeRef(() => runtimeDebugReport)
  const notifyRuntime = () => { for (const listener of [...runtimeListeners]) listener() }
  let runtimeDispose = null
  const runtimeCtx = {
    get: (name) => (name === 'sessions' ? sessions : name === 'modelDirectories' ? { directoryFor: () => runtimeDirectory } : undefined),
    effect: (fn) => { runtimeDispose = fn() },
  }
  exportsObj.apply(runtimeCtx, {
    sliderStyle: 'fire',
    enabled: enabledRef,
    defaultDialect: defaultDialectRef,
    routes: routesRef,
    debugReport: debugReportRef,
  })
  const runtimeHost = document.querySelector('[data-effort-slider-host]')
  assert(runtimeHost !== null, 'runtime-config host attached')
  enRow.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }))
  await pause10(120)
  const runtimePanel = runtimeHost?.querySelector('[data-effort-panel="true"]')
  const runtimeHelp = runtimePanel?.querySelector('button[aria-label="排查帮助"]')
  runtimeHelp?.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }))
  await pause10(40)
  const readRuntimeHint = () => runtimeHost?.querySelector('[role="tooltip"]')?.textContent ?? ''
  let runtimeHint = readRuntimeHint()
  assert(runtimeHint.includes('routes.my-gateway') && runtimeHint.includes('生效方言 effort（来源：默认方言）'),
    'panel hint resolves the default dialect for the current route')
  runtimeRoutes = { 'my-gateway': 'deepseek' }
  runtimeDefaultDialect = 'qwen'
  notifyRuntime()
  await pause10(60)
  runtimeHint = readRuntimeHint()
  assert(runtimeHint.includes('生效方言 deepseek（来源：路由覆盖）'),
    'panel hint hot-updates to the route override when a runtime ref changes')
  runtimeRoutes = {}
  runtimeEnabled = false
  runtimeDebugReport = true
  notifyRuntime()
  await pause10(60)
  runtimeHint = readRuntimeHint()
  assert(runtimeHint.includes('生效方言 qwen（来源：默认方言）') && runtimeHint.includes('推理供给已关闭') && runtimeHint.includes('诊断报告已开启'),
    'panel hint hot-updates default dialect, provisioning switch and debugReport state')
  runtimeDispose?.()
  await pause10(40)
  assert(document.querySelector('[data-effort-slider-host]') === null && runtimeListeners.size === 0,
    'runtime host disposal releases every runtime-config ref listener')
}

// ---- 使用侧效率：DSH ctx.shortcuts 五命令（开合面板、升降档、切换样式）+ 成功写入后的档位记忆 ----
{
  // Earlier unknown-language coverage left the shared trigger without an effort label;
  // restore a real effort trigger for the shortcut target resolution checks.
  document.querySelector('button[aria-haspopup="menu"]')?.setAttribute('aria-label', '选择模型，当前 m，推理等级 High')
  const shortcutDirectory = createDirectory({
    current: { provider: 'p-shortcut', model: 'm-shortcut', reasoningEffort: 'low' },
    groups: [{ id: 'p-shortcut', models: [
      { id: 'm-shortcut', reasoning: { efforts: [{ id: 'low', name: 'Low' }, { id: 'medium', name: 'Medium' }, { id: 'high', name: 'High' }], defaultEffort: 'low' } },
      { id: 'm-default', reasoning: { efforts: [{ id: 'off', name: 'OFF' }, { id: 'low', name: 'Low' }, { id: 'medium', name: 'Medium' }] } },
    ] }],
    status: 'ready',
  })
  const memoryWrites = []
  let scStyleCurrent = 'fire'
  const scStyleListeners = new Set()
  const scStyleRef = {
    get: () => scStyleCurrent,
    subscribe: (listener) => { scStyleListeners.add(listener); return () => scStyleListeners.delete(listener) },
  }
  let rejectStyleWrite = false
  let memorySnapshot = { status: 'ready', writable: true, value: { rememberedEfforts: {} } }
  const memoryForm = {
    getSnapshot: () => memorySnapshot,
    subscribe: () => () => {},
    set: async (field, value) => {
      memoryWrites.push([field, value])
      if (field === 'sliderStyle') {
        if (rejectStyleWrite) return false
        scStyleCurrent = value
        for (const listener of [...scStyleListeners]) listener()
      }
      memorySnapshot = { ...memorySnapshot, value: { ...memorySnapshot.value, [field]: value } }
      return true
    },
  }
  const registeredShortcuts = []
  const scopedCleanups = new Map()
  const shortcutsService = {
    register: (command) => {
      registeredShortcuts.push(command)
      return () => {
        const index = registeredShortcuts.indexOf(command)
        if (index >= 0) registeredShortcuts.splice(index, 1)
      }
    },
  }
  const injectStub = (_deps, callback) => {
    callback({
      get: (name) => name === 'configForms'
        ? { get: (ns) => { assert(ns === 'ui-effort-slider', 'memory form uses the plugin Host entry'); return memoryForm } }
        : name === 'shortcuts' ? shortcutsService : undefined,
      effect: (fn, label) => {
        const dispose = fn()
        if (typeof dispose === 'function') scopedCleanups.set(label, dispose)
      },
    })
    return () => {}
  }
  let shortcutDispose = null
  exportsObj.apply({
    get: (name) => name === 'sessions' ? sessions : name === 'modelDirectories' ? { directoryFor: () => shortcutDirectory } : undefined,
    effect: (fn) => { shortcutDispose = fn() },
    inject: injectStub,
  }, { sliderStyle: scStyleRef })
  assert(registeredShortcuts.map((command) => command.id).join(',') === 'dsh-effort-slider.open,dsh-effort-slider.effort-up,dsh-effort-slider.effort-down,dsh-effort-slider.style-next,dsh-effort-slider.style-prev',
    'client registers open, effort step and style cycle commands through DSH ctx.shortcuts')
  const [openCommand, upCommand, downCommand, styleNextCommand, stylePrevCommand] = registeredShortcuts
  assert(JSON.stringify(openCommand.defaults['web:windows']) === JSON.stringify({ code: 'KeyE', modifiers: ['primary', 'alt'] })
    && JSON.stringify(upCommand.defaults['desktop:windows']) === JSON.stringify({ code: 'BracketRight', modifiers: ['primary', 'alt'] })
    && JSON.stringify(downCommand.defaults['desktop:windows']) === JSON.stringify({ code: 'BracketLeft', modifiers: ['primary', 'alt'] })
    && JSON.stringify(styleNextCommand.defaults['web:windows']) === JSON.stringify({ code: 'Period', modifiers: ['primary', 'alt'] })
    && JSON.stringify(stylePrevCommand.defaults['desktop:macos']) === JSON.stringify({ code: 'Minus', modifiers: ['primary', 'alt'] }),
    'shortcut default bindings use physical primary+alt keys')
  assert(openCommand.defaults['web:linux'] === undefined && downCommand.defaults['web:linux'] === undefined
    && styleNextCommand.defaults['web:linux'] === undefined && stylePrevCommand.defaults['web:linux'] === undefined,
    'web:linux shortcuts stay unbound because DSH restricts web bindings there')
  assert(openCommand.regions.join(',') === 'page,editable' && openCommand.modals.length === 0
    && (openCommand.label().includes('打开 / 收起') || openCommand.label().includes('Open / toggle')),
    'shortcut command is localized, page-only and modal-free')
  assert(openCommand.resolve({ region: 'editable', modal: null }).status === 'pass'
    && upCommand.resolve({ region: 'terminal', modal: null }).status === 'pass'
    && openCommand.resolve({ region: 'page', modal: 'settings' }).status === 'pass'
    && styleNextCommand.resolve({ region: 'page', modal: 'settings' }).status === 'pass'
    && stylePrevCommand.resolve({ region: 'terminal', modal: null }).status === 'pass',
    'shortcuts resolve to pass inside editable/terminal regions or over a modal')
  const openResolution = openCommand.resolve({ region: 'page', modal: null })
  assert(openResolution.status === 'handled', 'open shortcut resolves a target when the effort trigger is present')
  if (openResolution.status === 'handled') openResolution.run()
  await pause10(150)
  const shortcutHost = document.querySelector('[data-effort-slider-host]')
  const shortcutPanel = shortcutHost?.querySelector('[data-effort-panel="true"]')
  assert(shortcutPanel !== null && shortcutPanel?.getAttribute('data-slider-style') === 'fire',
    'open shortcut opens the effort panel anchored to the model trigger')
  assert(document.activeElement === shortcutPanel?.querySelector('input[type="range"]'),
    'open shortcut moves keyboard focus onto the slider')
  assert((document.querySelector('[data-effort-slider-toast="true"]')?.textContent ?? '').includes('已打开推理强度面板'),
    'successful open shortcut shows a success toast')
  const closeResolution = openCommand.resolve({ region: 'page', modal: null })
  assert(closeResolution.status === 'handled', 'open shortcut resolves toggle-close while the panel is open')
  if (closeResolution.status === 'handled') closeResolution.run()
  await pause10(60)
  assert(shortcutHost?.querySelector('[data-effort-panel="true"]') === null, 'open shortcut toggles the panel closed')
  assert((document.querySelector('[data-effort-slider-toast="true"]')?.textContent ?? '').includes('已收起推理强度面板'),
    'successful close shortcut replaces the toast with close confirmation')
  const waitShortcutEffort = async (expected) => {
    const deadline = Date.now() + 2000
    while (shortcutDirectory.store.getSnapshot().current?.reasoningEffort !== expected && Date.now() < deadline) await pause10(10)
    return shortcutDirectory.store.getSnapshot().current?.reasoningEffort === expected
  }
  const runStep = async (command) => {
    const resolution = command.resolve({ region: 'page', modal: null })
    if (resolution.status === 'handled') resolution.run()
    return resolution.status
  }
  assert(await runStep(upCommand) === 'handled' && await waitShortcutEffort('medium'),
    'effort-up shortcut advances from low to medium through directory.select')
  const upSelection = shortcutDirectory.selections.at(-1)
  assert(upSelection?.provider === 'p-shortcut' && upSelection?.model === 'm-shortcut' && upSelection?.reasoningEffort === 'medium',
    'shortcut write keeps provider/model and only changes reasoningEffort')
  await pause10(40)
  assert(memoryWrites.at(-1)?.[0] === 'rememberedEfforts'
    && JSON.stringify(memoryWrites.at(-1)?.[1]) === JSON.stringify({ 'p-shortcut': { 'm-shortcut': 'medium' } }),
    'successful shortcut commit records the model effort memory through ConfigForm')
  assert((document.querySelector('[data-effort-slider-toast="true"]')?.textContent ?? '').includes('已升一档：Medium'),
    'successful effort-up shortcut shows a toast naming the new level')
  assert(await runStep(upCommand) === 'handled' && await waitShortcutEffort('high'), 'effort-up shortcut advances to high')
  const selectionsAtTop = shortcutDirectory.selections.length
  assert(await runStep(upCommand) === 'pass' && shortcutDirectory.selections.length === selectionsAtTop,
    'effort-up shortcut does nothing at the top boundary')
  assert(await runStep(downCommand) === 'handled' && await waitShortcutEffort('medium'), 'effort-down shortcut steps back to medium')
  assert(await runStep(downCommand) === 'handled' && await waitShortcutEffort('low'), 'effort-down shortcut steps back to low')
  const selectionsAtBottom = shortcutDirectory.selections.length
  assert(await runStep(downCommand) === 'pass' && shortcutDirectory.selections.length === selectionsAtBottom,
    'effort-down shortcut does nothing at the bottom boundary')
  shortcutDirectory.set({ ...shortcutDirectory.store.getSnapshot(), current: { provider: 'p-shortcut', model: 'm-default' } })
  assert(await runStep(upCommand) === 'handled' && await waitShortcutEffort('low'),
    'effort-up from the provider-default placeholder selects the first non-OFF level')
  assert(await runStep(downCommand) === 'handled' && await waitShortcutEffort('off'),
    'effort-down from low returns to OFF')
  shortcutDirectory.set({ ...shortcutDirectory.store.getSnapshot(), current: { provider: 'p-shortcut', model: 'm-shortcut', reasoningEffort: 'low' } })
  const originalShortcutSelect = shortcutDirectory.select
  shortcutDirectory.select = async () => ({ ok: false, error: { code: 'E_SHORTCUT', message: 'simulated rejection' } })
  const selectionsAtReject = shortcutDirectory.selections.length
  assert(await runStep(upCommand) === 'handled', 'effort-up shortcut still resolves before a rejected write')
  await pause10(80)
  assert(shortcutDirectory.selections.length === selectionsAtReject && shortcutDirectory.store.getSnapshot().current?.reasoningEffort === 'low',
    'rejected shortcut write is contained and the applied effort stays unchanged')
  shortcutDirectory.select = originalShortcutSelect
  // ---- 快捷键切换滑块样式：循环顺序、面板实时联动、native 可切回、连按队列与失败回退 ----
  const waitScStyle = async (expected) => {
    const deadline = Date.now() + 2000
    while (scStyleCurrent !== expected && Date.now() < deadline) await pause10(10)
    return scStyleCurrent === expected
  }
  const waitShortcutToast = async (text) => {
    const deadline = Date.now() + 2000
    while (!(document.querySelector('[data-effort-slider-toast="true"]')?.textContent ?? '').includes(text) && Date.now() < deadline) await pause10(10)
    return (document.querySelector('[data-effort-slider-toast="true"]')?.textContent ?? '').includes(text)
  }
  assert(await runStep(styleNextCommand) === 'handled' && await waitScStyle('claude'),
    'style-next shortcut advances fire to claude and persists sliderStyle')
  assert(memoryWrites.at(-1)?.[0] === 'sliderStyle' && memoryWrites.at(-1)?.[1] === 'claude'
    && await waitShortcutToast('已切换滑块样式：矩阵滑块'),
    'successful style shortcut writes sliderStyle and shows the style name in toast')
  // Open panel in claude, then switch via shortcut to native: panel switches live and closes on native.
  assert(await runStep(openCommand) === 'handled' && await (async () => {
    const deadline = Date.now() + 1500
    while (document.querySelector('[data-effort-panel="true"]') === null && Date.now() < deadline) await pause10(10)
    return document.querySelector('[data-effort-panel="true"]') !== null
  })(), 'panel opens for live style-switch verification')
  assert(await runStep(styleNextCommand) === 'handled' && await waitScStyle('native'),
    'style-next advances claude to native in the settings card order')
  assert(document.querySelector('[data-effort-slider-host]')?.getAttribute('data-slider-style') === 'native'
    && document.querySelector('[data-effort-panel="true"]') === null
    && await waitShortcutToast('已切换滑块样式：DSH 原生'),
    'switching to native via shortcut hides custom panel and announces the native style')
  assert(openCommand.resolve({ region: 'page', modal: null }).status === 'pass',
    'open-panel shortcut stays inactive in native style')
  assert(await runStep(styleNextCommand) === 'handled' && await waitScStyle('ripple'),
    'style-next shortcut still works in native style and switches out of it to ripple')
  // Wrap-around: prev from ripple back to native then to claude... use 17 steps to verify full cycle set.
  const styleCycle = ['fire', 'claude', 'native', 'ripple', 'codex', 'aurora', 'pixel', 'coral', 'inset', 'orbit', 'glass', 'vinyl', 'ink', 'tide', 'origami', 'fish', 'whale']
  const visitedStyles = new Set(['ripple'])
  for (let i = 0; i < 17; i++) {
    const expectedIndex = (styleCycle.indexOf(scStyleCurrent) + 1) % 17
    const expected = styleCycle[expectedIndex]
    assert(await runStep(styleNextCommand) === 'handled' && await waitScStyle(expected),
      `style-next cycle step ${i + 1} reaches ${expected}`)
    visitedStyles.add(scStyleCurrent)
  }
  assert(visitedStyles.size === 17 && scStyleCurrent === 'ripple',
    '17 consecutive style-next presses visit all seventeen styles once and return to the starting style')
  // Rapid double trigger without awaiting must serialize into two distinct steps.
  const burstPrev = stylePrevCommand.resolve({ region: 'page', modal: null })
  const burstNext = styleNextCommand.resolve({ region: 'page', modal: null })
  assert(burstPrev.status === 'handled' && burstNext.status === 'handled')
  if (burstPrev.status === 'handled') burstPrev.run()
  if (burstNext.status === 'handled') burstNext.run()
  await pause10(120)
  const lastBurstWrites = memoryWrites.filter(([field]) => field === 'sliderStyle').slice(-2).map(([, value]) => value)
  assert(scStyleCurrent === 'ripple' && JSON.stringify(lastBurstWrites) === JSON.stringify(['native', 'ripple'])
    && await waitShortcutToast('已切换滑块样式：涟漪矩阵'),
    'rapid prev+next shortcut presses queue deterministically into native then ripple without losing a press')
  // Rejected write leaves real style unchanged and rolls back the queue cursor.
  rejectStyleWrite = true
  const toastBeforeReject = document.querySelector('[data-effort-slider-toast="true"]')?.textContent ?? ''
  assert(await runStep(styleNextCommand) === 'handled')
  await pause10(60)
  assert(scStyleCurrent === 'ripple'
    && (document.querySelector('[data-effort-slider-toast="true"]')?.textContent ?? '') === toastBeforeReject,
    'rejected style shortcut write keeps the applied style and shows no success toast')
  rejectStyleWrite = false
  assert(await runStep(stylePrevCommand) === 'handled' && await waitScStyle('native'),
    'after a rejected write the next shortcut computes from the actual applied style')
  memorySnapshot = { ...memorySnapshot, writable: false }
  assert(styleNextCommand.resolve({ region: 'page', modal: null }).status === 'pass',
    'style shortcut resolves to pass when the settings form is read-only')
  memorySnapshot = { ...memorySnapshot, writable: true }
  scopedCleanups.get('ui-effort-slider: shortcuts')?.()
  assert(registeredShortcuts.length === 0, 'disposing the shortcut registration removes all five commands')
  shortcutDispose?.()
  assert(document.querySelector('[data-effort-slider-host]') === null
    && document.querySelector('[data-effort-slider-toast-host]') === null,
    'shortcut host and toast host are removed by the plugin disposer')
}

// ---- 使用侧效率：模型档位记忆建议（通用面板 / Claude / Codex）与默认清除 ----
{
  const makeMemoryForm = () => {
    const writes = []
    let snapshot = { status: 'ready', writable: true, value: {} }
    return {
      writes,
      form: {
        getSnapshot: () => snapshot,
        subscribe: () => () => {},
        set: async (field, value) => {
          writes.push([field, value])
          snapshot = { ...snapshot, value: { ...snapshot.value, [field]: value } }
          return true
        },
      },
    }
  }
  const makeMemoryCtx = (directory, style, rememberedEfforts, form) => {
    const cleanups = new Map()
    let dispose = null
    exportsObj.apply({
      get: (name) => name === 'sessions' ? sessions : name === 'modelDirectories' ? { directoryFor: () => directory } : undefined,
      effect: (fn) => { dispose = fn() },
      inject: (_deps, callback) => {
        callback({
          get: (name) => name === 'configForms' ? { get: () => form } : undefined,
          effect: (fn, label) => {
            const cleanup = fn()
            if (typeof cleanup === 'function') cleanups.set(label, cleanup)
          },
        })
        return () => {}
      },
    }, { sliderStyle: style, rememberedEfforts })
    return { dispose, cleanups }
  }

  const fireDirectory = createDirectory({
    current: { provider: 'p-mem', model: 'm-mem' },
    groups: [{ id: 'p-mem', models: [{ id: 'm-mem', reasoning: { efforts: [{ id: 'low', name: 'Low' }, { id: 'medium', name: 'Medium' }, { id: 'high', name: 'High' }], defaultEffort: 'low' } }] }],
    status: 'ready',
  })
  const fireMemory = makeMemoryForm()
  const fireRuntime = makeMemoryCtx(fireDirectory, 'fire', { 'p-mem': { 'm-mem': 'high' } }, fireMemory.form)
  enRow.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }))
  await pause10(120)
  const fireMemHost = document.querySelector('[data-effort-slider-host]')
  const fireMemPanel = fireMemHost?.querySelector('[data-effort-panel="true"]')
  const fireChip = fireMemPanel?.querySelector('[data-effort-memory-suggestion="true"]')
  assert(fireChip?.textContent === '上次：High' && (fireChip?.getAttribute('title') ?? '').includes('沿用上次档位：High'),
    'generic panel shows the one-click remembered effort suggestion when the session has no explicit effort')
  fireChip?.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }))
  await pause10(120)
  assert(fireDirectory.store.getSnapshot().current?.reasoningEffort === 'high'
    && fireDirectory.selections.at(-1)?.provider === 'p-mem' && fireDirectory.selections.at(-1)?.model === 'm-mem',
    'clicking the memory suggestion applies the remembered effort through directory.select')
  await pause10(60)
  assert(fireMemPanel?.querySelector('[data-effort-memory-suggestion="true"]') === null,
    'memory suggestion disappears once an explicit effort is applied')
  const fireMemRange = fireMemPanel?.querySelector('input[type="range"]')
  if (fireMemRange !== null && fireMemRange !== undefined) {
    setNativeRangeValue.call(fireMemRange, '0')
    fireMemRange.dispatchEvent(new window.Event('input', { bubbles: true }))
    await pause10(60)
    fireMemRange.dispatchEvent(new window.MouseEvent('pointerup', { bubbles: true }))
    await pause10(140)
  }
  assert(fireDirectory.store.getSnapshot().current?.reasoningEffort === 'low', 'committed slider change writes low to the shared directory')
  const fireMemoryWrite = fireMemory.writes.filter(([field]) => field === 'rememberedEfforts').at(-1)
  assert(fireMemoryWrite !== undefined && JSON.stringify(fireMemoryWrite[1]) === JSON.stringify({ 'p-mem': { 'm-mem': 'low' } }),
    'confirming a new explicit effort records it as the model memory')
  fireRuntime.dispose?.()
  await pause10(40)

  const clearDirectory = createDirectory({
    current: { provider: 'p-clear', model: 'm-clear' },
    groups: [{ id: 'p-clear', models: [{ id: 'm-clear', reasoning: { efforts: [{ id: 'low', name: 'Low' }, { id: 'medium', name: 'Medium' }, { id: 'high', name: 'High' }] } }] }],
    status: 'ready',
  })
  const clearMemory = makeMemoryForm()
  const clearRuntime = makeMemoryCtx(clearDirectory, 'claude', { 'p-clear': { 'm-clear': 'high' } }, clearMemory.form)
  enRow.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }))
  await pause10(120)
  const clearPanelHost = document.querySelector('[data-effort-slider-host]')
  const clearPanel = clearPanelHost?.querySelector('[data-effort-panel="true"]')
  const claudeMemoryChip = clearPanel?.querySelector('[data-effort-memory-suggestion="true"]')
  assert(claudeMemoryChip?.textContent === '上次：High', 'Claude-style header also surfaces the memory suggestion')
  claudeMemoryChip?.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }))
  await pause10(120)
  assert(clearDirectory.store.getSnapshot().current?.reasoningEffort === 'high', 'Claude-style memory suggestion applies the remembered effort')
  await pause10(50)
  const defaultChip = [...(clearPanel?.querySelectorAll('button') ?? [])].find((button) => button.textContent === '默认')
  defaultChip?.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }))
  await pause10(140)
  assert(clearDirectory.store.getSnapshot().current?.reasoningEffort === undefined, 'choosing provider default clears the explicit session effort')
  const clearWrite = clearMemory.writes.filter(([field]) => field === 'rememberedEfforts').at(-1)
  assert(clearWrite !== undefined && JSON.stringify(clearWrite[1]) === '{}',
    'resetting to provider default clears the model memory through ConfigForm')
  clearRuntime.dispose?.()
  await pause10(40)

  const codexDirectory = createDirectory({
    current: { provider: 'p-codex', model: 'm-codex' },
    groups: [{ id: 'p-codex', models: [{ id: 'm-codex', reasoning: { efforts: [{ id: 'low', name: 'Low' }, { id: 'medium', name: 'Medium' }, { id: 'high', name: 'High' }] } }] }],
    status: 'ready',
  })
  const codexMemory = makeMemoryForm()
  const codexRuntime = makeMemoryCtx(codexDirectory, 'codex', { 'p-codex': { 'm-codex': 'medium' } }, codexMemory.form)
  enRow.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }))
  await pause10(140)
  const codexHost = document.querySelector('[data-effort-slider-host]')
  const codexPanel = codexHost?.querySelector('[data-effort-panel="true"]')
  const codexChip = codexPanel?.querySelector('[data-effort-memory-suggestion="true"]')
  assert(codexChip?.textContent === '上次：Medium', 'Codex-style card surfaces the memory suggestion')
  codexChip?.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }))
  await pause10(140)
  assert(codexDirectory.store.getSnapshot().current?.reasoningEffort === 'medium', 'Codex-style memory suggestion applies the remembered effort')
  codexRuntime.dispose?.()
  await pause10(40)
}

// ---- DSH Settings page: visible entry, localized copy, ConfigForm saves and disposal ----
let settingsSnapshot = { status: 'ready', value: { sliderStyle: 'claude' }, writable: true }
const settingsFormListeners = new Set()
const savedStyles = []
let failSettingsSave = false
const settingsForm = {
  getSnapshot: () => settingsSnapshot,
  subscribe: (listener) => { settingsFormListeners.add(listener); return () => settingsFormListeners.delete(listener) },
  set: async (field, value) => {
    savedStyles.push([field, value])
    if (failSettingsSave) return false
    settingsSnapshot = { ...settingsSnapshot, value: { ...settingsSnapshot.value, [field]: value } }
    for (const listener of [...settingsFormListeners]) listener()
    return true
  },
}
let whileServedCallback = null
let whileServedDisposed = false
let activeServedCleanup = null
let slotInjectDisposed = false
let slotRegistrationDisposed = false
let slotRegistration = null
const settingsSlots = {
  inject: (_slot, callback) => {
    const disposeRegistered = callback()
    return () => { slotInjectDisposed = true; disposeRegistered?.() }
  },
  register: (options, component) => {
    slotRegistration = { options, component }
    return () => { slotRegistrationDisposed = true }
  },
}
const settingsConfigForms = {
  get: (namespace) => {
    assert(namespace === 'ui-effort-slider', 'settings form is scoped to the plugin Host entry')
    return settingsForm
  },
  whileServed: (_namespaces, callback) => {
    whileServedCallback = () => { activeServedCleanup = callback(new Set(['ui-effort-slider'])) }
    return () => { whileServedDisposed = true; activeServedCleanup?.() }
  },
}
// Shortcut catalog/edit stub used by the settings page UI & real adapter.
const settingsShortcutCatalogListeners = new Set()
const settingsShortcutEdits = []
const settingsShortcutRecording = []
const shortcutDefaultBindings = {
  'dsh-effort-slider.open': { code: 'KeyE', modifiers: ['control', 'alt'] },
  'dsh-effort-slider.effort-up': { code: 'BracketRight', modifiers: ['control', 'alt'] },
  'dsh-effort-slider.effort-down': { code: 'BracketLeft', modifiers: ['control', 'alt'] },
  'dsh-effort-slider.style-next': { code: 'Period', modifiers: ['control', 'alt'] },
  'dsh-effort-slider.style-prev': { code: 'Minus', modifiers: ['control', 'alt'] },
}
const shortcutKeycap = (code) => ({ KeyE: 'E', KeyK: 'K', KeyB: 'B', Equal: '=', BracketRight: ']', BracketLeft: '[', Period: '.', Minus: '-', Comma: ',' })[code] ?? code
// Mirror DSH presentBinding().keys on Windows: literal '+' separator tokens are
// already part of the returned array, e.g. ['Ctrl', '+', 'Alt', '+', '='].
const shortcutFormatBinding = (binding) => {
  if (binding === null) return []
  const labels = binding.modifiers.map((modifier) => ({ control: 'Ctrl', meta: 'Win', alt: 'Alt', shift: 'Shift' })[modifier] ?? modifier)
  const caps = [...labels, shortcutKeycap(binding.code)]
  return caps.flatMap((label, index) => index === 0 ? [label] : ['+', label])
}
const settingsShortcutEntries = () => [
  ['dsh-effort-slider.open', '打开 / 收起推理强度面板'],
  ['dsh-effort-slider.effort-up', '推理强度升一档'],
  ['dsh-effort-slider.effort-down', '推理强度降一档'],
  ['dsh-effort-slider.style-next', '切换到下一种滑块样式'],
  ['dsh-effort-slider.style-prev', '切换到上一种滑块样式'],
].map(([id, label]) => ({ id, label, keys: shortcutFormatBinding(shortcutDefaultBindings[id]), binding: shortcutDefaultBindings[id], modified: false, conflicts: [], issue: null }))
let settingsShortcutCatalog = settingsShortcutEntries()
let settingsShortcutRevision = 1
const notifySettingsShortcutCatalog = () => { for (const listener of [...settingsShortcutCatalogListeners]) listener() }
const settingsShortcutService = {
  runtime: 'desktop',
  catalog: {
    getSnapshot: () => settingsShortcutCatalog,
    subscribe: (listener) => { settingsShortcutCatalogListeners.add(listener); return () => settingsShortcutCatalogListeners.delete(listener) },
  },
  config: {
    getSnapshot: () => ({ status: 'ready', revision: settingsShortcutRevision, error: null }),
    subscribe: () => () => {},
  },
  register: () => () => {},
  describeBinding: (binding) => {
    if (binding === null) return { binding: null, keys: [], issue: null, conflicts: [] }
    if (binding.modifiers.length === 0) return { binding, keys: [], issue: 'modifier-required', conflicts: [] }
    const canonical = (value) => JSON.stringify({ code: value.code, modifiers: [...value.modifiers].sort() })
    const conflicts = settingsShortcutCatalog.filter((row) => row.binding !== null && canonical(row.binding) === canonical(binding)).map((row) => row.id)
    return { binding, keys: shortcutFormatBinding(binding), issue: null, conflicts }
  },
  edit: async (edit, revision) => {
    settingsShortcutEdits.push([edit, revision])
    settingsShortcutRevision += 1
    settingsShortcutCatalog = settingsShortcutCatalog.map((entry) => {
      if (edit.type === 'set' && edit.id === entry.id) {
        return { ...entry, binding: edit.binding, keys: shortcutFormatBinding(edit.binding), modified: true }
      }
      if (edit.type === 'reset' && edit.id === entry.id) {
        return { ...entry, binding: shortcutDefaultBindings[entry.id], keys: shortcutFormatBinding(shortcutDefaultBindings[entry.id]), modified: false }
      }
      return entry
    })
    notifySettingsShortcutCatalog()
    return { status: 'saved', snapshot: { status: 'ready', revision: settingsShortcutRevision, error: null } }
  },
  recording: async (active) => { settingsShortcutRecording.push(active) },
}
const settingsInjectedDeps = []
const settingsEffectCleanups = new Map()
const settingsCtx = {
  get: (name) => (name === 'sessions' ? sessions : name === 'modelDirectories' ? { directoryFor: () => directory } : undefined),
  effect: (fn, label) => {
    const dispose = fn()
    if (typeof dispose === 'function') settingsEffectCleanups.set(label, dispose)
  },
  inject: (deps, callback) => {
    settingsInjectedDeps.push(deps)
    callback({
      get: (name) => (name === 'slots' ? settingsSlots : name === 'configForms' ? settingsConfigForms : name === 'shortcuts' ? settingsShortcutService : undefined),
      effect: (fn, label) => {
        const dispose = fn()
        if (typeof dispose === 'function') settingsEffectCleanups.set(label, dispose)
      },
    })
    return () => {}
  },
}
exportsObj.apply(settingsCtx, { sliderStyle: styleRef })
assert(JSON.stringify(settingsInjectedDeps) === JSON.stringify([['slots', 'configForms'], ['configForms'], ['shortcuts']]),
  'client waits for the official Settings slot, shares its ConfigForm for memory, and injects shortcuts')
assert(typeof whileServedCallback === 'function',
  'client registers with configForms.whileServed instead of assuming the page is already served')
whileServedCallback()
assert(slotRegistration?.options.name === 'settings.section' && slotRegistration?.options.id === 'effort-slider',
  'client mounts its own settings.section page in DSH Settings')
assert(slotRegistration?.options.module === '@txc2768651338/dsh-effort-slider'
  && slotRegistration?.options.order === 40,
  'settings.section is associated with this plugin module for the Plugins page')
assert(typeof slotRegistration?.options.label === 'function' && slotRegistration.options.label() === '滑块样式',
  'settings navigation label follows the Chinese DSH language')
assert(slotRegistration?.options.inject()?.form === settingsForm,
  'the registered slot receives the shared ConfigForm, not a second local store')
const settingsContainer = document.createElement('div')
document.body.appendChild(settingsContainer)
const settingsRoot = ReactDOMClient.createRoot(settingsContainer)
settingsRoot.render(React.createElement(slotRegistration.component, slotRegistration.options.inject()))
await pause10(100)
assert(settingsContainer.querySelector('[data-effort-settings="true"]')?.getAttribute('data-current-style') === 'claude',
  'settings page surfaces the persisted Claude choice')
assert([...settingsContainer.querySelectorAll('input[type="radio"]')].map((input) => input.value).join(',') === 'fire,claude,native,ripple,codex,aurora,pixel,coral,inset,orbit,glass,vinyl,ink,tide,origami,fish,whale',
  'settings page offers all seventeen slider styles')
const settingsText = settingsContainer.textContent ?? ''
assert(['火焰滑块', '矩阵滑块', 'DSH 原生', '涟漪矩阵', 'Codex 流光', '极光流线', '像素刻度', '珊瑚暖光', '嵌入凹槽', '轨道环', '玻璃透镜', '黑胶唱片', '水墨朱印', '潮汐波光', '折纸棱光', '大肥鱼', '小鲸鱼'].every((name) => settingsText.includes(name)),
  'settings page names all seventeen slider styles')
assert(!settingsText.includes('Claude'), 'settings page does not expose the retired vendor display name')
assert(settingsContainer.querySelector('[data-effort-settings="true"]')?.className.length > 0
  && settingsContainer.querySelector('legend')?.textContent?.length > 0,
  'settings page renders its scoped stylesheet and a labelled fieldset')
const expectedPluginVersion = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8')).version
const supportFooter = settingsContainer.querySelector('[data-effort-support-footer="true"]')
const supportLinks = [...(supportFooter?.querySelectorAll('a') ?? [])]
assert(supportFooter !== null
  && supportFooter === settingsContainer.querySelector('[data-effort-settings="true"]')?.lastElementChild,
  'settings page renders the support footer at the very bottom of the page')
assert(supportFooter?.textContent?.includes('点个 Star ⭐')
  && supportFooter.textContent.includes('遇到问题？提 issue ↗')
  && supportFooter.textContent.includes(`v${expectedPluginVersion}`)
  && !supportFooter.textContent.includes('__EFFORT_SLIDER_VERSION__'),
  'support footer shows the localized Star/issue links and the exact package.json version')
assert(supportLinks.length === 2
  && supportLinks[0].getAttribute('href') === 'https://github.com/2768651338/dsh-effort-slider'
  && supportLinks[1].getAttribute('href') === 'https://github.com/2768651338/dsh-effort-slider/issues'
  && supportLinks.every((link) => link.getAttribute('target') === '_blank'
    && (link.getAttribute('rel') ?? '').includes('noopener')
    && (link.getAttribute('rel') ?? '').includes('noreferrer'))
  && supportFooter.querySelector('nav')?.getAttribute('aria-label') === '项目支持',
  'support footer links point to this repository and Issues with safe new-tab attributes')
const initialEnabled = settingsContainer.querySelector('[data-effort-setting="enabled"] input[role="switch"]')
const initialDebug = settingsContainer.querySelector('[data-effort-setting="debugReport"] input[role="switch"]')
const initialDialect = settingsContainer.querySelector('[data-effort-setting="defaultDialect"] select')
assert(initialEnabled?.checked === true && initialDebug?.checked === false,
  'provisioning switches reflect Host defaults when ConfigForm omits those fields')
assert((settingsContainer.querySelector('[data-effort-provisioning-notice="true"]')?.textContent ?? '').includes('如果不了解这些设置，请保持默认不要动'),
  'provisioning section warns users who do not understand the settings to keep the defaults')
assert(JSON.stringify([...(initialDialect?.options ?? [])].map((option) => option.value))
  === JSON.stringify(['effort', 'deepseek', 'openrouter', 'together', 'zai', 'qwen', 'string-thinking', 'ant-ling']),
  'default dialect select offers all eight wire dialects in Host order')
assert((settingsContainer.querySelector('[data-effort-setting="defaultDialect"]')?.textContent ?? '').includes('reasoning_effort'),
  'dialect effect hint explains the selected default dialect')
const initialDiagnostics = settingsContainer.querySelector('[data-effort-diagnostic-text="true"]')?.textContent ?? ''
assert(initialDiagnostics.includes('[dsh-effort-slider] 诊断摘要')
  && initialDiagnostics.includes('滑块样式 (sliderStyle): claude')
  && initialDiagnostics.includes('推理供给 (enabled): 已开启')
  && initialDiagnostics.includes('默认线方言 (defaultDialect): effort')
  && initialDiagnostics.includes('路由覆盖 (routes): （无）')
  && initialDiagnostics.includes('诊断报告 (debugReport): 已关闭'),
  'settings page renders a diagnostics summary from the saved configuration')
const fireSetting = settingsContainer.querySelector('input[type="radio"][value="fire"]')
fireSetting?.dispatchEvent(new window.MouseEvent('click', { bubbles: true }))
await pause10(100)
assert(savedStyles.at(-1)?.[0] === 'sliderStyle' && savedStyles.at(-1)?.[1] === 'fire',
  'choosing a style writes sliderStyle through DSH configForms')
assert(settingsContainer.querySelector('[data-effort-settings="true"]')?.getAttribute('data-current-style') === 'fire'
  && fireSetting?.checked === true,
  'settings page follows the persisted value after ConfigForm accepts the save')
const codexSetting = settingsContainer.querySelector('input[type="radio"][value="codex"]')
codexSetting?.dispatchEvent(new window.MouseEvent('click', { bubbles: true }))
await pause10(100)
assert(savedStyles.at(-1)?.[0] === 'sliderStyle' && savedStyles.at(-1)?.[1] === 'codex'
  && codexSetting?.checked === true,
  'settings page saves and selects the new Codex glow style')
for (const [value, name] of [
  ['aurora', '极光流线'], ['pixel', '像素刻度'], ['coral', '珊瑚暖光'],
  ['inset', '嵌入凹槽'], ['orbit', '轨道环'], ['glass', '玻璃透镜'],
  ['vinyl', '黑胶唱片'], ['ink', '水墨朱印'], ['tide', '潮汐波光'], ['origami', '折纸棱光'], ['fish', '大肥鱼'], ['whale', '小鲸鱼'],
]) {
  const choice = settingsContainer.querySelector(`input[type="radio"][value="${value}"]`)
  assert(choice !== null && settingsText.includes(name), `settings page exposes ${value} with its localized name`)
  choice?.dispatchEvent(new window.MouseEvent('click', { bubbles: true }))
  await pause10(100)
  assert(savedStyles.at(-1)?.[0] === 'sliderStyle' && savedStyles.at(-1)?.[1] === value
    && choice?.checked === true
    && settingsContainer.querySelector('[data-effort-settings="true"]')?.getAttribute('data-current-style') === value,
    `settings page saves and selects the ${value} style`)
}
failSettingsSave = true
settingsContainer.querySelector('input[type="radio"][value="claude"]')?.dispatchEvent(new window.MouseEvent('click', { bubbles: true }))
await pause10(100)
assert(settingsContainer.querySelector('[role="alert"]')?.textContent?.includes('没有保存成功'),
  'rejected ConfigForm save shows an assertive error without changing the selected style')

// ---- 设置页：供给配置四项控件写入 ConfigForm ----
failSettingsSave = false
const notifySettings = () => { for (const listener of [...settingsFormListeners]) listener() }
const setNativeValue = (element, value) => {
  const isSelect = element.tagName === 'SELECT'
  const proto = isSelect ? window.HTMLSelectElement.prototype : window.HTMLInputElement.prototype
  const setter = Object.getOwnPropertyDescriptor(proto, 'value').set
  // ReactDOM is imported before jsdom globals exist here, so text inputs take
  // its legacy fallback: track focusin, then detect value changes on keyup.
  if (!isSelect) element.dispatchEvent(new window.Event('focusin', { bubbles: true }))
  setter.call(element, value)
  element.dispatchEvent(new window.Event(isSelect ? 'change' : 'keyup', { bubbles: true }))
  element.dispatchEvent(new window.Event('change', { bubbles: true }))
}
const findSettingsButton = (text) => [...settingsContainer.querySelectorAll('button')].find((button) => button.textContent?.trim() === text)
const readSettingsDiagnostics = () => settingsContainer.querySelector('[data-effort-diagnostic-text="true"]')?.textContent ?? ''
const clickSettings = (element) => element?.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }))

// ---- 设置页：快捷键列表 + 录制 / 冲突 / 恢复默认 / 解绑（走 DSH shortcuts.edit）----
const shortcutKeysText = (id) => settingsContainer.querySelector(`[data-effort-shortcut-keys="${id}"]`)?.textContent ?? ''
const shortcutRow = (id) => settingsContainer.querySelector(`[data-effort-shortcut-row="${id}"]`)
const shortcutRowButtons = (id) => [...(shortcutRow(id)?.querySelectorAll('button') ?? [])]
assert(settingsContainer.querySelectorAll('[data-effort-shortcut-row]').length === 5,
  'settings page lists all five registered effort and style shortcuts')
assert(shortcutKeysText('dsh-effort-slider.open').includes('Ctrl + Alt + E')
  && shortcutKeysText('dsh-effort-slider.effort-up').includes('Ctrl + Alt + ]')
  && shortcutKeysText('dsh-effort-slider.effort-down').includes('Ctrl + Alt + [')
  && shortcutKeysText('dsh-effort-slider.style-next').includes('Ctrl + Alt + .')
  && shortcutKeysText('dsh-effort-slider.style-prev').includes('Ctrl + Alt + -'),
  'shortcut section shows the current catalog keycaps')
assert(!shortcutKeysText('dsh-effort-slider.open').includes('+ +')
  && !shortcutKeysText('dsh-effort-slider.effort-down').includes('+ +'),
  'Windows catalog separator tokens render without duplicate plus signs')
const settingsKeydown = (init) => {
  const event = new window.KeyboardEvent('keydown', { bubbles: true, cancelable: true, ...init })
  window.dispatchEvent(event)
  return event
}
// Style-row conflict naming uses the localized row label of the conflicting style command.
clickSettings(shortcutRowButtons('dsh-effort-slider.style-next')[0])
await pause10(40)
const editsBeforeStyleConflict = settingsShortcutEdits.length
settingsKeydown({ key: '-', code: 'Minus', ctrlKey: true, altKey: true })
await pause10(80)
assert(settingsShortcutEdits.length === editsBeforeStyleConflict
  && (settingsContainer.querySelector('[data-effort-settings-section="shortcuts"] [role="alert"]')?.textContent ?? '').includes('与其它命令冲突：切换到上一种滑块样式'),
  'recording a style binding conflicting with style-prev is blocked and names the style row')
settingsKeydown({ key: 'Escape', code: 'Escape' })
await pause10(40)
assert(!shortcutKeysText('dsh-effort-slider.style-next').includes('请按下新的组合键'),
  'Escape exits recording on the style-next shortcut row')
clickSettings(shortcutRowButtons('dsh-effort-slider.open')[0])
await pause10(40)
assert(shortcutKeysText('dsh-effort-slider.open').includes('请按下新的组合键')
  && settingsShortcutRecording.at(-1) === true,
  'record button enters capture mode and enables the desktop recording bridge')
const recordEvent = settingsKeydown({ key: 'K', code: 'KeyK', ctrlKey: true, shiftKey: true })
await pause10(100)
assert(recordEvent.defaultPrevented && settingsShortcutEdits.at(-1)?.[0]?.type === 'set'
  && settingsShortcutEdits.at(-1)?.[0]?.id === 'dsh-effort-slider.open'
  && JSON.stringify(settingsShortcutEdits.at(-1)?.[0]?.binding) === JSON.stringify({ code: 'KeyK', modifiers: ['control', 'shift'] })
  && settingsShortcutEdits.at(-1)?.[1] === 1,
  'recorded key combination is validated and saved through shortcuts.edit with the current revision')
assert(shortcutKeysText('dsh-effort-slider.open').includes('Ctrl + Shift + K')
  && shortcutKeysText('dsh-effort-slider.open').includes('已自定义')
  && settingsShortcutRecording.at(-1) === false,
  'shortcut row updates keycaps/custom badge and releases the recording bridge')
clickSettings(shortcutRowButtons('dsh-effort-slider.open')[0])
await pause10(40)
const editsBeforeShortcutConflict = settingsShortcutEdits.length
const conflictShortcutEvent = settingsKeydown({ key: ']', code: 'BracketRight', ctrlKey: true, altKey: true })
await pause10(80)
assert(conflictShortcutEvent.defaultPrevented && settingsShortcutEdits.length === editsBeforeShortcutConflict
  && (settingsContainer.querySelector('[data-effort-settings-section="shortcuts"] [role="alert"]')?.textContent ?? '').includes('与其它命令冲突：推理强度升一档'),
  'conflicting shortcut is blocked locally and names the conflicting command')
const invalidShortcutEvent = settingsKeydown({ key: 'b', code: 'KeyB' })
await pause10(60)
assert(invalidShortcutEvent.defaultPrevented && settingsShortcutEdits.length === editsBeforeShortcutConflict
  && (settingsContainer.querySelector('[data-effort-settings-section="shortcuts"] [role="alert"]')?.textContent ?? '').includes('这个组合键不可用'),
  'modifier-less shortcut is rejected locally by describeBinding')
const escapeShortcutEvent = settingsKeydown({ key: 'Escape', code: 'Escape' })
await pause10(40)
assert(escapeShortcutEvent.defaultPrevented
  && !shortcutKeysText('dsh-effort-slider.open').includes('请按下新的组合键')
  && settingsContainer.querySelector('[data-effort-settings-section="shortcuts"] [role="alert"]') === null,
  'Escape cancels shortcut recording and clears its error')
clickSettings(shortcutRowButtons('dsh-effort-slider.open')[1])
await pause10(80)
assert(settingsShortcutEdits.at(-1)?.[0]?.type === 'reset' && settingsShortcutEdits.at(-1)?.[0]?.id === 'dsh-effort-slider.open'
  && shortcutKeysText('dsh-effort-slider.open').includes('Ctrl + Alt + E')
  && !shortcutKeysText('dsh-effort-slider.open').includes('已自定义'),
  'restore default resets the shortcut keycaps and clears the custom badge')
clickSettings(shortcutRowButtons('dsh-effort-slider.effort-down')[2])
await pause10(80)
assert(settingsShortcutEdits.at(-1)?.[0]?.type === 'set' && settingsShortcutEdits.at(-1)?.[0]?.binding === null
  && shortcutKeysText('dsh-effort-slider.effort-down').includes('未绑定')
  && shortcutKeysText('dsh-effort-slider.effort-down').includes('已自定义'),
  'unbind clears keycaps and marks the command customized')
clickSettings(shortcutRowButtons('dsh-effort-slider.open')[0])
await pause10(40)
settingsKeydown({ key: '=', code: 'Equal', ctrlKey: true, altKey: true })
await pause10(100)
assert(shortcutKeysText('dsh-effort-slider.open').includes('Ctrl + Alt + =')
  && !shortcutKeysText('dsh-effort-slider.open').includes('+ +'),
  'Windows catalog separator tokens render Ctrl + Alt + = compactly without duplicate plus signs')

const debugSwitch = settingsContainer.querySelector('[data-effort-setting="debugReport"] input[role="switch"]')
clickSettings(debugSwitch)
await pause10(100)
assert(savedStyles.at(-1)?.[0] === 'debugReport' && savedStyles.at(-1)?.[1] === true && debugSwitch?.checked === true,
  'debugReport switch saves the boolean through ConfigForm')
assert(readSettingsDiagnostics().includes('诊断报告 (debugReport): 已开启'),
  'diagnostics summary follows the saved debugReport value')

const enabledSwitch = settingsContainer.querySelector('[data-effort-setting="enabled"] input[role="switch"]')
clickSettings(enabledSwitch)
await pause10(100)
assert(savedStyles.at(-1)?.[0] === 'enabled' && savedStyles.at(-1)?.[1] === false && enabledSwitch?.checked === false,
  'enabled switch saves false through ConfigForm')
assert(readSettingsDiagnostics().includes('推理供给 (enabled): 已关闭'),
  'diagnostics summary follows the saved enabled value')

const dialectSelect = settingsContainer.querySelector('[data-effort-setting="defaultDialect"] select')
setNativeValue(dialectSelect, 'qwen')
await pause10(100)
assert(savedStyles.at(-1)?.[0] === 'defaultDialect' && savedStyles.at(-1)?.[1] === 'qwen' && dialectSelect?.value === 'qwen',
  'default dialect select saves qwen through ConfigForm')
assert((settingsContainer.querySelector('[data-effort-setting="defaultDialect"]')?.textContent ?? '').includes('enable_thinking'),
  'dialect effect hint follows the saved default dialect')
assert(readSettingsDiagnostics().includes('默认线方言 (defaultDialect): qwen'),
  'diagnostics summary follows the saved default dialect')

clickSettings(findSettingsButton('新增路由覆盖'))
await pause10(60)
let routeRows = [...settingsContainer.querySelectorAll('[data-effort-route-row="true"]')]
assert(routeRows.length === 1, 'add route override appends one editable row')
const savedBeforeInvalidRoutes = savedStyles.length
clickSettings(findSettingsButton('保存覆盖'))
await pause10(60)
assert(savedStyles.length === savedBeforeInvalidRoutes
  && (settingsContainer.querySelector('[data-effort-setting="routes"] [role="alert"]')?.textContent ?? '').includes('路由名不能为空'),
  'empty route name is rejected locally without writing ConfigForm')

setNativeValue(settingsContainer.querySelector('[data-effort-route-row="true"] input[type="text"]'), '  my-gateway  ')
await pause10(30)
setNativeValue(settingsContainer.querySelector('[data-effort-route-row="true"] select'), 'deepseek')
await pause10(60)
assert((settingsContainer.querySelector('[data-effort-setting="routes"]')?.textContent ?? '').includes('有未保存的修改'),
  'edited route draft is flagged as unsaved')
clickSettings(findSettingsButton('保存覆盖'))
await pause10(120)
assert(savedStyles.at(-1)?.[0] === 'routes'
  && JSON.stringify(savedStyles.at(-1)?.[1]) === JSON.stringify({ 'my-gateway': 'deepseek' }),
  'route override saves trimmed route names and selected dialect as one routes object')
assert(readSettingsDiagnostics().includes('路由覆盖 (routes): my-gateway=deepseek'),
  'diagnostics summary includes the saved route override')

clickSettings(findSettingsButton('新增路由覆盖'))
await pause10(60)
routeRows = [...settingsContainer.querySelectorAll('[data-effort-route-row="true"]')]
assert(routeRows.length === 2, 'a second route row can be added')
setNativeValue(routeRows[1].querySelector('input[type="text"]'), ' my-gateway ')
setNativeValue(routeRows[1].querySelector('select'), 'qwen')
await pause10(60)
const savedBeforeDuplicateRoutes = savedStyles.length
clickSettings(findSettingsButton('保存覆盖'))
await pause10(60)
assert(savedStyles.length === savedBeforeDuplicateRoutes
  && (settingsContainer.querySelector('[data-effort-setting="routes"] [role="alert"]')?.textContent ?? '').includes('路由名重复：my-gateway'),
  'duplicate route names are rejected locally without writing ConfigForm')
clickSettings(routeRows[1].querySelector('button'))
await pause10(60)
assert(settingsContainer.querySelectorAll('[data-effort-route-row="true"]').length === 1,
  'removing a route row deletes only that override')

routeRows = [...settingsContainer.querySelectorAll('[data-effort-route-row="true"]')]
setNativeValue(routeRows[0].querySelector('input[type="text"]'), 'temp-gateway')
await pause10(60)
clickSettings(findSettingsButton('还原'))
await pause10(60)
assert(settingsContainer.querySelector('[data-effort-route-row="true"] input[type="text"]')?.value === 'my-gateway',
  'revert restores the persisted route draft')

failSettingsSave = true
routeRows = [...settingsContainer.querySelectorAll('[data-effort-route-row="true"]')]
setNativeValue(routeRows[0].querySelector('input[type="text"]'), 'edge-gateway')
await pause10(60)
clickSettings(findSettingsButton('保存覆盖'))
await pause10(100)
assert((settingsContainer.querySelector('[data-effort-settings-section="provisioning"] [role="alert"]')?.textContent ?? '').includes('没有保存成功'),
  'rejected route save shows an error in the provisioning section')
assert(settingsContainer.querySelector('[data-effort-route-row="true"] input[type="text"]')?.value === 'edge-gateway',
  'rejected route save keeps the unsaved draft')
failSettingsSave = false
clickSettings(findSettingsButton('保存覆盖'))
await pause10(120)
assert(savedStyles.at(-1)?.[0] === 'routes'
  && JSON.stringify(savedStyles.at(-1)?.[1]) === JSON.stringify({ 'edge-gateway': 'deepseek' }),
  'retrying the route save succeeds once ConfigForm accepts it')
assert(readSettingsDiagnostics().includes('路由覆盖 (routes): edge-gateway=deepseek'),
  'diagnostics summary follows the retried route save')

routeRows = [...settingsContainer.querySelectorAll('[data-effort-route-row="true"]')]
clickSettings(routeRows[0].querySelector('button'))
await pause10(60)
assert(settingsContainer.querySelectorAll('[data-effort-route-row="true"]').length === 0
  && (settingsContainer.querySelector('[data-effort-setting="routes"]')?.textContent ?? '').includes('尚无路由覆盖'),
  'removing the last route row shows the empty-override hint')
clickSettings(findSettingsButton('保存覆盖'))
await pause10(120)
assert(savedStyles.at(-1)?.[0] === 'routes' && JSON.stringify(savedStyles.at(-1)?.[1]) === '{}',
  'clearing all overrides saves an empty routes object')
assert(readSettingsDiagnostics().includes('路由覆盖 (routes): （无）'),
  'diagnostics summary reports no overrides after clearing')

failSettingsSave = true
const enabledAgain = settingsContainer.querySelector('[data-effort-setting="enabled"] input[role="switch"]')
clickSettings(enabledAgain)
await pause10(100)
assert((settingsContainer.querySelector('[data-effort-settings-section="provisioning"] [role="alert"]')?.textContent ?? '').includes('没有保存成功')
  && enabledAgain?.checked === false,
  'rejected switch save shows an error and keeps the previous value')
failSettingsSave = false

settingsSnapshot = { ...settingsSnapshot, writable: false }
notifySettings()
await pause10(60)
const provisioningFieldset = settingsContainer.querySelector('[data-effort-settings-section="provisioning"] fieldset')
assert(provisioningFieldset?.disabled === true
  && provisioningFieldset?.contains(settingsContainer.querySelector('[data-effort-setting="enabled"] input'))
  && provisioningFieldset?.contains(settingsContainer.querySelector('[data-effort-setting="debugReport"] input'))
  && provisioningFieldset?.contains(settingsContainer.querySelector('[data-effort-setting="defaultDialect"] select'))
  && findSettingsButton('新增路由覆盖')?.disabled === true,
  'read-only ConfigForm disables all provisioning controls')
settingsSnapshot = { ...settingsSnapshot, writable: true }
notifySettings()
await pause10(60)
assert(provisioningFieldset?.disabled === false
  && findSettingsButton('新增路由覆盖')?.disabled === false,
  'provisioning controls re-enable when ConfigForm becomes writable again')

settingsSnapshot = {
  ...settingsSnapshot,
  value: { ...settingsSnapshot.value, rememberedEfforts: { 'p-mem': { 'm-mem': 'high' }, 'p-other': { 'm-2': 'low' } } },
}
notifySettings()
await pause10(60)
let memoryRows = [...settingsContainer.querySelectorAll('[data-effort-memory-row="true"]')]
assert(memoryRows.length === 2
  && (settingsContainer.querySelector('[data-effort-settings-section="memory"]')?.textContent ?? '').includes('p-mem')
  && (settingsContainer.querySelector('[data-effort-settings-section="memory"]')?.textContent ?? '').includes('high'),
  'settings page lists remembered model efforts')
const savedBeforeMemoryDelete = savedStyles.length
clickSettings(memoryRows[0].querySelector('button'))
await pause10(100)
assert(savedStyles.length === savedBeforeMemoryDelete + 1
  && savedStyles.at(-1)?.[0] === 'rememberedEfforts'
  && JSON.stringify(savedStyles.at(-1)?.[1]) === JSON.stringify({ 'p-other': { 'm-2': 'low' } }),
  'removing one memory entry writes the remaining rememberedEfforts object')
failSettingsSave = true
clickSettings(settingsContainer.querySelector('[data-effort-memory-row="true"] button'))
await pause10(100)
assert((settingsContainer.querySelector('[data-effort-settings-section="memory"] [role="alert"]')?.textContent ?? '').includes('没有保存成功')
  && settingsContainer.querySelectorAll('[data-effort-memory-row="true"]').length === 1,
  'rejected memory removal shows an error and keeps the entry')
failSettingsSave = false
const findMemoryClearButton = () => [...(settingsContainer.querySelector('[data-effort-settings-section="memory"]')?.querySelectorAll('button') ?? [])]
  .find((button) => (button.textContent ?? '').includes('清空全部记忆') || (button.textContent ?? '').includes('确认清空全部记忆'))
const savedBeforeMemoryClear = savedStyles.length
clickSettings(findMemoryClearButton())
await pause10(60)
assert(savedStyles.length === savedBeforeMemoryClear
  && (findMemoryClearButton()?.textContent ?? '').includes('确认清空全部记忆'),
  'first clear-all click only arms confirmation')
clickSettings(findMemoryClearButton())
await pause10(100)
assert(savedStyles.at(-1)?.[0] === 'rememberedEfforts' && JSON.stringify(savedStyles.at(-1)?.[1]) === '{}',
  'second clear-all click writes an empty memory map')
assert((settingsContainer.querySelector('[data-effort-settings-section="memory"]')?.textContent ?? '').includes('尚无模型档位记忆'),
  'memory section shows its empty state after clearing')

let copiedDiagnostics = null
const previousClipboard = Object.getOwnPropertyDescriptor(window.navigator, 'clipboard')
Object.defineProperty(window.navigator, 'clipboard', {
  configurable: true,
  value: { writeText: async (text) => { copiedDiagnostics = text } },
})
clickSettings(findSettingsButton('复制排查信息'))
await pause10(80)
assert(copiedDiagnostics !== null && copiedDiagnostics.includes('[dsh-effort-slider] 诊断摘要')
  && copiedDiagnostics.includes('默认线方言 (defaultDialect): qwen')
  && copiedDiagnostics.includes('诊断报告 (debugReport): 已开启'),
  'copy diagnostics writes the current summary to the clipboard')
assert((settingsContainer.querySelector('[data-effort-diagnostics="true"]')?.textContent ?? '').includes('已复制到剪贴板'),
  'clipboard success is announced to the user')
Object.defineProperty(window.navigator, 'clipboard', {
  configurable: true,
  value: { writeText: async () => { throw new Error('clipboard denied') } },
})
clickSettings(findSettingsButton('复制排查信息'))
await pause10(80)
assert((settingsContainer.querySelector('[data-effort-diagnostics="true"]')?.textContent ?? '').includes('无法写入剪贴板'),
  'clipboard failure offers a manual-copy fallback message')
if (previousClipboard === undefined) delete window.navigator.clipboard
else Object.defineProperty(window.navigator, 'clipboard', previousClipboard)

document.documentElement.lang = 'en'
settingsRoot.render(React.createElement(slotRegistration.component, slotRegistration.options.inject()))
await pause10(60)
const enFooter = settingsContainer.querySelector('[data-effort-support-footer="true"]')
assert(enFooter?.textContent?.includes('Star on GitHub ⭐')
  && enFooter.textContent.includes('Report an issue ↗')
  && enFooter.textContent.includes(`v${expectedPluginVersion}`)
  && enFooter.querySelector('nav')?.getAttribute('aria-label') === 'Project support',
  'support footer switches to English labels and keeps the package version')
document.documentElement.lang = 'zh-CN'

settingsRoot.unmount()
await pause10(40)
const disposeSettingsPage = settingsEffectCleanups.get('ui-effort-slider: style settings page')
assert(typeof disposeSettingsPage === 'function', 'settings page lifecycle is owned by an effect')
disposeSettingsPage()
assert(whileServedDisposed && slotInjectDisposed && slotRegistrationDisposed,
  'settings page registration, slot inject and ConfigForms watch dispose together')
settingsEffectCleanups.get('ui-effort-slider: effort panel')?.()
await pause10(50)
assert(document.querySelector('[data-effort-slider-host]') === null && settingsFormListeners.size === 0
  && settingsContainer.childElementCount === 0,
  'settings surface and client host leave no listeners or DOM behind')
settingsContainer.remove()

console.log(failures === 0 ? 'ALL SMOKE CHECKS PASSED' : failures + ' CHECK(S) FAILED')
process.exit(failures === 0 ? 0 : 1)
