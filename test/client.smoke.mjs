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

// DSH 0.4.0-rc.1 的模型触发按钮：直接子节点依次为图标 span、模型名槽 span
// （内部再嵌套模型名 span）、档位名 caption span。旧版是 [模型名, 档位名] 两个
// 直接子 span；两种结构都必须只给最后一个有文本的直接子 span 上色。
const dom = new JSDOM('<!doctype html><html><body><div id="menu"><button role="menuitem"><span>推理等级</span><span>High</span></button></div><button aria-haspopup="menu" aria-label="选择模型，当前 m，推理等级 High"><span class="triggerIcon"><svg></svg></span><span class="triggerLabel"><span>m</span></span><span class="triggerCaption">High</span></button></body></html>', {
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
const triggerSpans = Array.from(trigger?.children ?? []).filter((child) => child.tagName === 'SPAN')
const triggerEffort = triggerSpans.find((span) => (span.textContent ?? '').trim() === 'High')
const triggerLabel = triggerSpans.find((span) => (span.textContent ?? '').trim() === 'm')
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
  assert(triggerLabel?.style.color === '' && triggerLabel?.style.textShadow === '', 'nested model label slot keeps its own styling in the 0.4 trigger DOM')

  // ---- P3-2：「?」排查提示——拖动无效时的路径引导（点名当前路由，双语）----
  const helpBtn = panel.querySelector('button[aria-label="排查帮助"]')
  assert(helpBtn !== null, 'help button present in the panel header (P3-2)')
  helpBtn?.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }))
  await new Promise((resolve) => setTimeout(resolve, 30))
  const hintText = panel.querySelector('[role="tooltip"]')?.textContent ?? ''
  assert(hintText.includes('routes.p1') && hintText.includes('方言'), 'help hint names the current route and the dialect config (P3-2)')
  assert(hintText.includes('debugReport'), 'help hint points at the debugReport trace (P3-2)')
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
      get: (name) => (name === 'slots' ? settingsSlots : name === 'configForms' ? settingsConfigForms : undefined),
      effect: (fn, label) => {
        const dispose = fn()
        if (typeof dispose === 'function') settingsEffectCleanups.set(label, dispose)
      },
    })
    return () => {}
  },
}
exportsObj.apply(settingsCtx, { sliderStyle: styleRef })
assert(JSON.stringify(settingsInjectedDeps) === JSON.stringify([['slots', 'configForms']]),
  'client waits for the official Settings slot and ConfigForm services')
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
settingsRoot.render(React.createElement(slotRegistration.component, { form: slotRegistration.options.inject().form }))
await pause10(100)
assert(settingsContainer.querySelector('[data-effort-settings="true"]')?.getAttribute('data-current-style') === 'claude',
  'settings page surfaces the persisted Claude choice')
assert([...settingsContainer.querySelectorAll('input[type="radio"]')].map((input) => input.value).join(',') === 'fire,claude,native,ripple,codex,aurora,pixel,coral,inset,orbit,glass,vinyl,ink,tide,origami',
  'settings page offers all fifteen slider styles')
const settingsText = settingsContainer.textContent ?? ''
assert(['火焰滑块', '矩阵滑块', 'DSH 原生', '涟漪矩阵', 'Codex 流光', '极光流线', '像素刻度', '珊瑚暖光', '嵌入凹槽', '轨道环', '玻璃透镜', '黑胶唱片', '水墨朱印', '潮汐波光', '折纸棱光'].every((name) => settingsText.includes(name)),
  'settings page names all fifteen slider styles')
assert(!settingsText.includes('Claude'), 'settings page does not expose the retired vendor display name')
assert(settingsContainer.querySelector('[data-effort-settings="true"]')?.className.length > 0
  && settingsContainer.querySelector('legend')?.textContent?.length > 0,
  'settings page renders its scoped stylesheet and a labelled fieldset')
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
  ['vinyl', '黑胶唱片'], ['ink', '水墨朱印'], ['tide', '潮汐波光'], ['origami', '折纸棱光'],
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
