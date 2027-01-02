/**
 * dsh-effort-slider client module — configurable DSH reasoning-effort control.
 * 点击官方模型菜单里的「推理等级」行时，拦截官方档位列表，
 * 改为弹出 Effort 滑块面板（只写 reasoningEffort，不动模型选择）。
 * 所有写入由 ctx.effect 的 disposer 在卸载时回收。
 *
 * 数据与写入走 `ctx.modelDirectories`（每会话共享目录）而不是直连 RPC：
 * 0.1.5 起 ConnectionHandle 不再暴露 `.api`，官方两个模型入口（/model 弹层与
 * 输入框上方的模型座位）也都改从这份共享目录读写，本插件跟随同一份状态，
 * 因此面板里的改动与官方入口永远一致。
 */
import type { Context as ClientContext } from '@deepseek-ai/cordis'
import { createRoot, type Root } from 'react-dom/client'
import { createElement } from 'react'
import { EffortPanel } from './effort/EffortPanel.tsx'
import { effortColorFor, effortColorFromLabel, effortIdFromLabel, canonicalEffortId } from './effort/effortColors.ts'
import { currentSessionId, selectEffort, type ModelDirectoriesLike, type SessionsLike } from './effort/directory.ts'
import { CLAUDE_PANEL_H, CLAUDE_PANEL_W, CODEX_PANEL_H, CODEX_PANEL_W, FISH_PANEL_H, FISH_PANEL_W, PANEL_W, PANEL_H, WHALE_PANEL_H, WHALE_PANEL_W } from './effort/metrics.ts'
import { DEFAULT_SLIDER_STYLE, isCompactSliderStyle, normalizeSliderStyle, SLIDER_STYLE_NAMES, stepSliderStyle, type SliderStyle } from '../slider-style.ts'
import { EffortSettingsPage, type SliderStyleSettingsForm } from './settings/EffortStyleSettings.tsx'
import { ShortcutToast } from './effort/ShortcutToast.tsx'
import {
  effortIdsForModel,
  normalizeDialect,
  normalizeRememberedEfforts,
  normalizeRoutes,
  stepEffortId,
  withRememberedEffort,
  type EffortRuntimeConfig,
  type RememberedEfforts,
} from './effort/runtime-config.ts'
import {
  createShortcutsSettingsAdapter,
  EFFORT_SHORTCUT_IDS,
  registerEffortShortcuts,
  type EffortShortcutContext,
  type ShortcutsServiceLike,
  type ShortcutsSettingsAdapter,
} from './effort/shortcuts.ts'
import type { WireDialect } from '../effort-core.ts'

/** Structural contract of a Host volatile field synced by DSH ClientEntries. */
interface SyncedStyleRef {
  get(): unknown
  subscribe(listener: () => void): () => void
}
interface ClientConfig {
  sliderStyle?: SliderStyle | SyncedStyleRef
  enabled?: boolean | SyncedStyleRef
  defaultDialect?: WireDialect | SyncedStyleRef
  routes?: Record<string, WireDialect> | SyncedStyleRef
  debugReport?: boolean | SyncedStyleRef
  rememberedEfforts?: RememberedEfforts | SyncedStyleRef
}

/** 读取 volatile 配置引用（或静态值）；引用尚未就绪时回退到 Host 默认值。 */
function readSynced<T>(value: T | SyncedStyleRef | undefined, fallback: T): T {
  if (typeof value === 'object' && value !== null && typeof (value as SyncedStyleRef).get === 'function') {
    const current = (value as SyncedStyleRef).get()
    return current === undefined ? fallback : current as T
  }
  return value === undefined ? fallback : value as T
}

const SETTINGS_NAMESPACE = 'ui-effort-slider'
const SETTINGS_MODULE = '@txc2768651338/dsh-effort-slider'
/** 快捷键成功 Toast 的停留时长（毫秒）。 */
const SHORTCUT_TOAST_VISIBLE_MS = 1800

/** 本页用到的 DSH settings.section 槽位能力（不引入私有 UI 包）。 */
interface SettingsSlots {
  inject(slot: 'settings.section', callback: () => () => void): () => void
  register(options: {
    name: 'settings.section'
    id: string
    order: number
    module: string
    label: () => string
    inject: () => { form: SliderStyleSettingsForm }
  }, component: typeof EffortSettingsPage): () => void
}

interface ConfigFormsLike {
  get(namespace: string): SliderStyleSettingsForm
  whileServed(
    namespaces: readonly string[],
    register: (served: ReadonlySet<string>) => () => void,
  ): () => void
}

interface SettingsScope {
  get(name: string): unknown
  effect(setup: () => () => void, label?: string): unknown
}

function settingsLabel(): string {
  const lang = (document.documentElement?.lang || navigator.language || '').trim()
  return /^zh([_-]|$)/i.test(lang) ? '滑块样式' : 'Effort slider'
}

function isZhUi(): boolean {
  const lang = (document.documentElement?.lang || navigator.language || '').trim()
  return /^zh([_-]|$)/i.test(lang)
}

/**
 * 在 DSH Settings 的「常规」侧栏注册可见的样式页。
 * 动态 inject 让底层旧版 DSH 仍可使用基础面板：只有 settings/configForms
 * 两项服务都可用时，才用标准 Slot + ConfigForm 接入；Host 负责校验与持久化。
 */
function registerStyleSettings(ctx: ClientContext, shortcutsUi: ShortcutsSettingsAdapter): void {
  const host = ctx as ClientContext & {
    inject?: (deps: string[], callback: (scope: SettingsScope) => void) => unknown
  }
  if (typeof host.inject !== 'function') return
  host.inject(['slots', 'configForms'], (scope) => {
    const slots = scope.get('slots') as Partial<SettingsSlots> | undefined
    const configForms = scope.get('configForms') as Partial<ConfigFormsLike> | undefined
    if (typeof slots?.inject !== 'function' || typeof slots.register !== 'function'
      || typeof configForms?.get !== 'function' || typeof configForms.whileServed !== 'function') {
      console.warn('[effort-slider] settings services unavailable — style settings page disabled')
      return
    }
    const readySlots = slots as SettingsSlots
    const readyForms = configForms as ConfigFormsLike
    scope.effect(
      () => readyForms.whileServed([SETTINGS_NAMESPACE], (served) => {
        if (!served.has(SETTINGS_NAMESPACE)) return () => {}
        const form = readyForms.get(SETTINGS_NAMESPACE)
        return readySlots.inject('settings.section', () => readySlots.register({
          name: 'settings.section',
          id: 'effort-slider',
          order: 40,
          module: SETTINGS_MODULE,
          label: settingsLabel,
          inject: () => ({ form, shortcuts: shortcutsUi }),
        }, EffortSettingsPage))
      }),
      'ui-effort-slider: style settings page',
    )
  })
}

/** 档位颜色解析（客户端产物导出，供测试/复用）。 */
export { effortColorFor }

/** 需要的客户端服务：sessions（当前会话）与 modelDirectories（每会话共享模型目录）。 */
export const inject: string[] = ['sessions', 'modelDirectories']

/**
 * 最近一次面板设置的档位（面板关闭后仍用于给菜单行着色）。
 * 用对象属性而非模块级 let：某些 bundler 会把「let x = null」+「if (x !== null)」
 * 误判为恒假分支并整体删除；对象属性写入无法静态折叠，不会被误删。
 */
const uiState: { lastEffortId: string | null; sliderStyle: SliderStyle } = {
  lastEffortId: null, sliderStyle: DEFAULT_SLIDER_STYLE,
}

// Restore only inline values this activation still owns; native mode must leave
// the official menu and any later theme/plugin edits alone.
const paintedValues = new Map<HTMLElement, {
  color: string; shadow: string; paintedColor: string; paintedShadow: string
}>()
function clearEffortTone(value: HTMLElement): void {
  const old = paintedValues.get(value)
  if (old === undefined) return
  if (value.style.color === old.paintedColor) value.style.color = old.color
  if (value.style.textShadow === old.paintedShadow) value.style.textShadow = old.shadow
  paintedValues.delete(value)
}
function setEffortTone(value: HTMLElement, tone: { color: string; glow?: string }): void {
  const old = paintedValues.get(value) ?? {
    color: value.style.color, shadow: value.style.textShadow, paintedColor: '', paintedShadow: '',
  }
  const compact = isCompactSliderStyle(uiState.sliderStyle)
  value.style.color = compact
    ? 'var(--dsw-alias-label-primary)' : tone.color
  value.style.textShadow = compact ? 'none' : tone.glow ?? 'none'
  old.paintedColor = value.style.color
  old.paintedShadow = value.style.textShadow
  paintedValues.set(value, old)
}
function clearEffortTones(): void {
  for (const value of paintedValues.keys()) clearEffortTone(value)
}

/** 任意一次扫描命中过 Effort 入口（菜单行或触发按钮）。 */
let effortUiDetected = false
/** 「从未识别到入口却发生菜单行点击」的一次性诊断 warn 只发一次。 */
let unrecognizedMenuWarned = false

/**
 * 官方 Effort 入口识别文案（中/英两套语言包）。DSH 新增界面语言或官方改措辞时
 * 在这两张表里追加即可；识别失败不再静默——见 onDocClick 的一次性诊断 warn。
 */
const EFFORT_LABELS = ['推理等级', 'Effort'] as const
const EFFORT_LABEL_TEXTS = new Set<string>(EFFORT_LABELS)
/** 触发按钮（模型座位）aria-label 里的 Effort 片段（includes 匹配）。 */
const EFFORT_TRIGGER_ARIA = ['推理等级', 'reasoning effort'] as const

/** 菜单行按前缀匹配（label 在行文本开头）。 */
const matchesEffortRowText = (text: string): boolean =>
  EFFORT_LABELS.some((label) => text.startsWith(label))
/** 触发按钮 aria-label 按片段匹配。 */
const matchesEffortTriggerAria = (aria: string): boolean =>
  EFFORT_TRIGGER_ARIA.some((fragment) => aria.includes(fragment))

/**
 * 官方菜单行的档位值 span：行内除了 label 与 chevron svg 外，
 * 剩下的文本 span 就是当前档位值（label 的相邻 span 优先）。
 */
function effortValueSpan(row: HTMLElement): HTMLElement | null {
  const spans = Array.from(row.querySelectorAll('span'))
  const labelIndex = spans.findIndex((span) => EFFORT_LABEL_TEXTS.has((span.textContent ?? '').trim()))
  if (labelIndex >= 0) {
    // 官方结构 label span 紧邻 value span。
    const next = spans[labelIndex + 1]
    if (next !== undefined && !EFFORT_LABEL_TEXTS.has((next.textContent ?? '').trim())) return next
  }
  for (const span of spans) {
    const text = (span.textContent ?? '').trim()
    if (text.length > 0 && !EFFORT_LABEL_TEXTS.has(text)) return span
  }
  return null
}

/** 给菜单行档位值着色（inline style，官方样式不会覆盖）。 */
function paintEffortRow(row: HTMLElement, effortId: string): void {
  const value = effortValueSpan(row)
  if (value === null) return
  const tone = effortColorFor(effortId)
  setEffortTone(value, tone)
}

/**
 * 面板上报的 lastEffortId 与行内档位文本是否仍然一致。面板用过的档位可能已被
 * 用户从官方入口（/model 弹层）改掉——行内文本才是用户眼前的现实，颜色必须
 * 跟着文本走，否则「行上写着 Low、颜色还停在 High 的紫」两个信号打架。
 */
function lastEffortMatchesText(valueText: string): boolean {
  const last = uiState.lastEffortId
  if (last === null || valueText.length === 0) return false
  const textId = effortIdFromLabel(valueText)
  if (textId !== null) return textId === canonicalEffortId(last)
  // 自定义档位名不在别名表里：id 与显示名宽松比对（id 通常是显示名的小写形式）。
  return last.toLowerCase() === valueText.trim().toLowerCase()
}

/**
 * 全量扫描文档里的「推理等级」菜单行并涂色。
 * 不依赖任何单节点引用或 mutation 粒度：官方重开菜单（整树原子挂载）、
 * 复用节点改文本、字符数据原地更新，都会在下一次扫描时被覆盖。
 * 着色依据：行内文本与 lastEffortId 一致时按 lastEffortId；不一致回退文本反推；
 * 文本也认不出（自定义命名）时清除 inline 色、回退官方原色——宁可失去着色，
 * 也不沿用可能过期的颜色。
 */
function paintAllEffortRows(): void {
  // Detached menu nodes should not stay retained for the whole application life.
  for (const value of paintedValues.keys()) if (!value.isConnected) clearEffortTone(value)
  if (uiState.sliderStyle === 'native') return
  for (const row of Array.from(document.querySelectorAll<HTMLElement>('button[role="menuitem"]'))) {
    const text = (row.textContent ?? '').trim()
    if (!matchesEffortRowText(text)) continue
    effortUiDetected = true
    const value = effortValueSpan(row)
    const valueText = (value?.textContent ?? '').trim()
    if (uiState.lastEffortId !== null && lastEffortMatchesText(valueText)) {
      paintEffortRow(row, uiState.lastEffortId)
    } else if (value !== null) {
      const inferred = effortColorFromLabel(valueText)
      if (inferred !== null) {
        setEffortTone(value, inferred)
      } else {
        clearEffortTone(value)
      }
    }
  }
  paintTriggerEffort()
}

/**
 * 模型菜单的入口触发按钮（输入框上方的模型座位，aria-haspopup="menu"）：
 * 0.2/0.3 结构为 [模型名, 档位名] 两个直接子 span；0.4 起在模型名槽前增加
 * 图标 span、模型名改为嵌套 span 的槽位，直接子 span 变成 [图标, 模型名槽, 档位名]。
 * 两种结构里档位名都是最后一个有文本的直接子 span；只有模型名一个非空 span
 * （例如模型不提供推理档位）时不涂色，避免把模型名当档位名。
 * 这里给档位名涂上与菜单行一致的颜色（菜单关闭后触发按钮常驻可见）。
 */
function effortTriggerValueSpan(trigger: HTMLElement): HTMLSpanElement | null {
  const spans = Array.from(trigger.children)
    .filter((child): child is HTMLSpanElement => child.tagName === 'SPAN')
    .filter((span) => (span.textContent ?? '').trim().length > 0)
  return spans.length >= 2 ? (spans[spans.length - 1] ?? null) : null
}
function paintTriggerEffort(): void {
  for (const trigger of Array.from(document.querySelectorAll<HTMLElement>('button[aria-haspopup="menu"]'))) {
    const aria = trigger.getAttribute('aria-label') ?? ''
    // 只有显示档位的触发器才带「推理等级 / reasoning effort」的可访问标签。
    if (!matchesEffortTriggerAria(aria)) continue
    effortUiDetected = true
    const value = effortTriggerValueSpan(trigger)
    if (value === null) continue
    const valueText = (value.textContent ?? '').trim()
    // 与菜单行同一套着色依据：文本校验优先，过期档位回退文本反推，再失败回退官方原色。
    if (uiState.lastEffortId !== null && lastEffortMatchesText(valueText)) {
      const tone = effortColorFor(uiState.lastEffortId)
      setEffortTone(value, tone)
      continue
    }
    const inferred = effortColorFromLabel(valueText)
    if (inferred !== null) {
      setEffortTone(value, inferred)
    } else {
      clearEffortTone(value)
    }
  }
}

/**
 * 应用 Effort 滑块：挂载固定锚点容器 + 捕获阶段拦截模型菜单「推理等级」行。
 * @param ctx - 宿主上下文（effect 生命周期负责回收）。
 */
export function apply(ctx: ClientContext, config?: ClientConfig): void {
  const body = document.body
  const styleRef = config?.sliderStyle
  const readStyle = (): SliderStyle => normalizeSliderStyle(
    typeof styleRef === 'object' && styleRef !== null ? styleRef.get() : styleRef,
  )
  uiState.sliderStyle = readStyle()
  const readRuntimeConfig = (): EffortRuntimeConfig => ({
    enabled: readSynced<boolean>(config?.enabled, true) !== false,
    defaultDialect: normalizeDialect(readSynced<unknown>(config?.defaultDialect, undefined)),
    routes: normalizeRoutes(readSynced<unknown>(config?.routes, undefined)),
    debugReport: readSynced<boolean>(config?.debugReport, false) === true,
  })
  let runtimeConfig = readRuntimeConfig()
  let rememberedEfforts = normalizeRememberedEfforts(readSynced<unknown>(config?.rememberedEfforts, undefined))
  let settingsForm: SliderStyleSettingsForm | null = null
  let shortcutsService: ShortcutsServiceLike | null = null
  const shortcutsUi = createShortcutsSettingsAdapter(() => shortcutsService, Object.values(EFFORT_SHORTCUT_IDS))
  // 每次装配重置识别诊断状态（cordis 配置变更会 dispose 后重新 apply）。
  effortUiDetected = false
  unrecognizedMenuWarned = false
  registerStyleSettings(ctx, shortcutsUi)

  const sessions = ctx.get('sessions') as SessionsLike | undefined
  const directories = ctx.get('modelDirectories') as ModelDirectoriesLike | undefined
  if (sessions === undefined || directories === undefined) {
    console.warn('[effort-slider] sessions/modelDirectories service unavailable — panel disabled')
    return
  }

  // 固定挂载点：0x0 锚点 div 挂在 body 下，面板按触发行位置绝对定位。
  const host = document.createElement('div')
  host.dataset.effortSliderHost = ''
  host.dataset.sliderStyle = uiState.sliderStyle
  host.style.cssText = 'position: fixed; z-index: 10000; top: 0; left: 0; width: 0; height: 0; pointer-events: none;'
  body.appendChild(host)
  // 0.3.0 起官方模型菜单把「按在菜单内容之外」的 pointerdown 当作关闭手势，
  // 而本面板挂在 body 下的固定锚点里，并不在菜单 DOM 子树内，于是滑块一按下，
  // 菜单就自己关掉、面板被连带卸载（0.2.x 没有这套判定，故此前无障碍）。
  // 在锚点容器上把指针/点击事件拦在冒泡链末尾：菜单看不到这次「外部按压」，
  // 面板内部的 React 监听（同一节点的 bubble 阶段）仍按原顺序执行。
  for (const type of ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'click'] as const) {
    host.addEventListener(type, (event) => event.stopPropagation(), false)
  }
  let root: Root | null = null
  // 当前面板的锚点行（跟随定位与「再次点击收起」的判定用）。
  let anchorRef: HTMLElement | null = null
  let panelSession: string | null = null
  let panelDirectory: ReturnType<ModelDirectoriesLike['directoryFor']> | null = null
  let panelSizeObserver: ResizeObserver | null = null
  let disposed = false
  let toastHost: HTMLDivElement | null = null
  let toastRoot: Root | null = null
  let toastTimer: number | null = null
  let toastNonce = 0
  const showShortcutToast = (message: string): void => {
    if (disposed) return
    if (toastHost === null) {
      toastHost = document.createElement('div')
      toastHost.dataset.effortSliderToastHost = ''
      body.appendChild(toastHost)
      toastRoot = createRoot(toastHost)
    }
    toastNonce += 1
    toastRoot?.render(createElement(ShortcutToast, { message, nonce: toastNonce }))
    if (toastTimer !== null) window.clearTimeout(toastTimer)
    toastTimer = window.setTimeout(() => {
      toastTimer = null
      if (!disposed) toastRoot?.render(null)
    }, SHORTCUT_TOAST_VISIBLE_MS)
  }
  const shortcutToastText = (
    kind: 'open' | 'close' | 'up' | 'down' | 'style',
    detail?: string,
  ): string => {
    const zh = isZhUi()
    if (kind === 'open') return zh ? '已打开推理强度面板' : 'Reasoning effort panel opened'
    if (kind === 'close') return zh ? '已收起推理强度面板' : 'Reasoning effort panel closed'
    if (kind === 'up') return zh ? `已升一档：${detail}` : `Effort increased: ${detail}`
    if (kind === 'down') return zh ? `已降一档：${detail}` : `Effort decreased: ${detail}`
    return zh ? `已切换滑块样式：${detail}` : `Slider style: ${detail}`
  }
  // rAF 节流状态必须属于本次 apply。否则旧 activation 在 dispose 后仍可能把
  // 菜单行颜色写回 DOM，覆盖 native 模式的清理或下一次 activation 的状态。
  let paintQueued = false
  let paintFrame: number | null = null
  let paintFrameIsRaf = false
  const schedulePaintAll = (): void => {
    if (disposed || paintQueued) return
    paintQueued = true
    const run = (): void => {
      paintFrame = null
      paintQueued = false
      if (disposed) return
      paintAllEffortRows()
    }
    if (typeof requestAnimationFrame === 'function') {
      paintFrameIsRaf = true
      paintFrame = requestAnimationFrame(run)
    } else {
      paintFrameIsRaf = false
      paintFrame = window.setTimeout(run, 16)
    }
  }

  const hidePanel = (restoreFocus = false): void => {
    const focusTarget = restoreFocus ? anchorRef : null
    anchorRef = null
    panelSession = null
    panelDirectory = null
    panelSizeObserver?.disconnect()
    root?.unmount()
    root = null
    if (focusTarget?.isConnected && typeof focusTarget.focus === 'function') {
      focusTarget.focus({ preventScroll: true })
    }
    // 面板关闭后补涂一次：操作期间官方可能已重渲染菜单行。
    if (!disposed) schedulePaintAll()
  }

  /** 按锚点矩形把面板摆进视口（下方不够时弹到锚点上方）。 */
  const placePanelAt = (rect: DOMRect): void => {
    const style = uiState.sliderStyle
    const compact = isCompactSliderStyle(style)
    const preferredWidth = Math.min(
      style === 'codex' ? CODEX_PANEL_W
        : style === 'fish' ? FISH_PANEL_W
          : style === 'whale' ? WHALE_PANEL_W
            : compact ? CLAUDE_PANEL_W : PANEL_W,
      Math.max(0, window.innerWidth - 16),
    )
    const renderedPanel = host.firstElementChild
    const measuredWidth = renderedPanel instanceof HTMLElement ? renderedPanel.getBoundingClientRect().width : 0
    const panelWidth = measuredWidth > 0
      ? Math.min(measuredWidth, Math.max(0, window.innerWidth - 16))
      : preferredWidth
    const left = window.innerWidth <= 16
      ? 0
      : Math.max(8, Math.min(rect.right - panelWidth, window.innerWidth - panelWidth - 8))
    const spaceBelow = window.innerHeight - rect.bottom
    const panelHeight = style === 'codex' ? CODEX_PANEL_H
      : style === 'fish' ? FISH_PANEL_H
        : style === 'whale' ? WHALE_PANEL_H
          : compact ? CLAUDE_PANEL_H : PANEL_H
    const top = spaceBelow >= panelHeight + 16
      ? rect.bottom + 8
      : Math.max(8, rect.top - panelHeight - 8)
    host.style.left = `${left}px`
    host.style.top = `${top}px`
  }

  /**
   * scroll/resize 时的跟随重定位。锚点已卸载（官方菜单关闭即卸载行）或被隐藏
   * （getBoundingClientRect 全 0，如 display:none）时「重算」没有意义，
   * 唯一正确行为是直接关面板——这个检查也是跟随逻辑天然要求实现的部分。
   */
  const repositionPanel = (): void => {
    const anchor = anchorRef
    if (anchor === null || root === null) return
    if (!anchor.isConnected) {
      hidePanel()
      return
    }
    const rect = anchor.getBoundingClientRect()
    if (rect.top === 0 && rect.left === 0 && rect.width === 0 && rect.height === 0) {
      hidePanel()
      return
    }
    placePanelAt(rect)
  }

  panelSizeObserver = typeof ResizeObserver === 'function'
    ? new ResizeObserver(() => repositionPanel())
    : null
  const observePanelSize = (): void => {
    const afterLayout = (): void => {
      const panel = host.firstElementChild
      if (panel instanceof HTMLElement) panelSizeObserver?.observe(panel)
      const anchor = anchorRef
      if (anchor !== null && anchor.isConnected) {
        const rect = anchor.getBoundingClientRect()
        // Headless layout engines can report an all-zero rect for a visible row;
        // keep the initial placement instead of treating it as a hidden anchor.
        if (rect.width === 0 && rect.height === 0) return
      }
      repositionPanel()
    }
    if (typeof requestAnimationFrame === 'function') requestAnimationFrame(afterLayout)
    else afterLayout()
  }

  const renderPanel = (): void => {
    if (root === null || panelSession === null || panelDirectory === null || uiState.sliderStyle === 'native') return
    root.render(createElement(EffortPanel, {
      sessionId: panelSession,
      directory: panelDirectory,
      sliderStyle: uiState.sliderStyle,
      runtimeConfig,
      rememberedEfforts,
      onEffortMemory: updateRemembered,
      onClose: () => hidePanel(true),
      onEffortChange,
    }))
    observePanelSize()
  }

  const showPanel = (sessionId: string, anchor: HTMLElement): boolean => {
    let directory
    try {
      directory = directories.directoryFor(sessionId)
    } catch (error) {
      console.warn('[effort-slider] model directory unavailable:', error)
      return false
    }
    anchorRef = anchor
    panelSession = sessionId
    panelDirectory = directory
    placePanelAt(anchor.getBoundingClientRect())
    if (root === null) root = createRoot(host)
    renderPanel()
    return true
  }

  /** 面板档位变化：记住当前档位，并给仍开着的菜单行即时涂色。 */
  const onEffortChange = (effortId: string | null): void => {
    uiState.lastEffortId = effortId
    paintAllEffortRows()
  }

  /** 经 ConfigForm 持久化模型档位记忆；没有可用或只读的设置表单时静默跳过并留 warn。 */
  function persistRememberedEfforts(next: RememberedEfforts): void {
    const form = settingsForm
    if (form === null) return
    let snapshot
    try {
      snapshot = form.getSnapshot()
    } catch (error) {
      console.warn('[effort-slider] remembered effort not saved: settings form is unavailable:', error)
      return
    }
    if (snapshot.status !== 'ready' || snapshot.writable !== true) {
      console.warn('[effort-slider] remembered effort not saved: settings form is not writable')
      return
    }
    const previous = rememberedEfforts
    rememberedEfforts = next
    void (async () => {
      try {
        const accepted = await form.set('rememberedEfforts', next)
        if (!accepted) throw new Error('settings form rejected the update')
      } catch (error) {
        console.warn('[effort-slider] remembered effort save failed:', error)
        if (rememberedEfforts === next) rememberedEfforts = previous
      }
      if (root !== null) renderPanel()
    })()
  }

  /** 面板成功提交显式档位或清除默认时更新该模型的记忆（effortId 为 null 表示清除）。 */
  function updateRemembered(provider: string, model: string, effortId: string | null): void {
    const next = withRememberedEffort(rememberedEfforts, provider, model, effortId)
    if (next === null) {
      console.warn('[effort-slider] remembered effort update ignored (invalid key or capacity reached):', provider, model)
      return
    }
    if (JSON.stringify(next) === JSON.stringify(rememberedEfforts)) return
    persistRememberedEfforts(next)
  }

  const stopStyleWatch = typeof styleRef === 'object' && styleRef !== null
    ? styleRef.subscribe(() => {
        if (disposed) return
        const next = readStyle()
        if (next === uiState.sliderStyle) return
        clearEffortTones()
        uiState.sliderStyle = next
        host.dataset.sliderStyle = next
        if (next === 'native') hidePanel()
        else {
          renderPanel()
          if (anchorRef !== null) placePanelAt(anchorRef.getBoundingClientRect())
        }
        paintAllEffortRows()
      })
    : undefined
  // 供给配置与记忆变化时刷新打开中的面板（诊断提示与记忆建议随之更新）。
  const stopRuntimeWatches: Array<() => void> = []
  for (const ref of [config?.enabled, config?.defaultDialect, config?.routes, config?.debugReport, config?.rememberedEfforts]) {
    if (typeof ref === 'object' && ref !== null && typeof ref.subscribe === 'function') {
      stopRuntimeWatches.push(ref.subscribe(() => {
        if (disposed) return
        runtimeConfig = readRuntimeConfig()
        rememberedEfforts = normalizeRememberedEfforts(readSynced<unknown>(config?.rememberedEfforts, undefined))
        renderPanel()
      }))
    }
  }
  paintAllEffortRows()

  // 官方菜单每次打开都会重新挂载行、档位文本变化会替换文本节点；
  // MutationObserver 守护这些重渲染，保证颜色在面板关闭后依然生效。
  // 任何 DOM 变化都触发一次节流全量扫描，不依赖 mutation 的具体粒度。
  const paintObserver = typeof MutationObserver === 'undefined'
    ? null
    : new MutationObserver(() => {
    if (anchorRef !== null && !anchorRef.isConnected) hidePanel()
        schedulePaintAll()
      })
  if (paintObserver !== null) {
    paintObserver.observe(document.body, { childList: true, subtree: true, characterData: true })
  }

  const onDocClick = (event: MouseEvent): void => {
    // Let DSH handle its own menu, focus, keyboard and selection in native mode.
    if (uiState.sliderStyle === 'native') return
    const target = event.target as HTMLElement | null
    // 面板内部交互不处理。
    if (target !== null && host.contains(target)) return
    const row = target?.closest?.('button[role="menuitem"]')
    if (row instanceof HTMLElement) {
      const text = (row.textContent ?? '').trim()
      // 官方 root 菜单的第二行：label「推理等级」/「Effort」。
      if (matchesEffortRowText(text)) {
        if (row.matches(':disabled, [aria-disabled="true"]')) return
        // 面板开着时再点同一行 = 收起（toggle），而不是原地重渲染同位置。
        if (root !== null && anchorRef === row) {
          event.preventDefault()
          event.stopPropagation()
          hidePanel()
          return
        }
        paintAllEffortRows()
        const current = currentSessionId(sessions)
        if (current === undefined) {
          console.warn('[effort-slider] no session id')
          return
        }
        if (showPanel(current, row)) {
          event.preventDefault()
          event.stopPropagation()
        }
        return
      }
      // 识别诊断：点的是菜单行，但此前任何一次扫描都没识别到 Effort 入口
      // （触发按钮常驻，正常界面在首次扫描就会命中）——官方措辞或界面语言
      // 很可能已不在已知文案表内，整条拦截链正在静默失效。发一次性 warn
      // 留下排障线索，而不是让插件无声消失。
      if (!effortUiDetected && !unrecognizedMenuWarned) {
        unrecognizedMenuWarned = true
        console.warn('[effort-slider] a menu item was clicked but the effort row/trigger has never been recognized — official wording or UI language may have changed and interception/coloring are inactive (known labels: 推理等级 / Effort)')
      }
    }
    hidePanel()
  }
  document.addEventListener('click', onDocClick, true)

  // 新版官方菜单在 document mousedown / React onBlur 时关闭。插件浮层在
  // body 下，需把移入浮层的交互视为菜单内部操作，保留原生 range 的焦点/拖动。
  const onPanelMouseDown = (event: MouseEvent): void => event.stopPropagation()
  host.addEventListener('mousedown', onPanelMouseDown)
  const onFocusOut = (event: FocusEvent): void => {
    const fromPanel = event.target instanceof window.Node && host.contains(event.target)
    if (root !== null && !fromPanel && event.relatedTarget instanceof window.Node && host.contains(event.relatedTarget)) {
      event.stopPropagation()
    }
  }
  document.addEventListener('focusout', onFocusOut, true)
  const stopSessionWatch = sessions.list.subscribe?.(() => {
    if (panelSession !== null && currentSessionId(sessions) !== panelSession) hidePanel()
  })

  // Esc 关闭面板（不阻断传播：官方菜单的 Esc 关闭行为照常）。大肥鱼被拎起时，
  // 第一次 Esc 只由 FishSlider 把它放回原位并阻止传播，再次 Esc 才收起面板。
  const onKeyDown = (event: KeyboardEvent): void => {
    if (event.key !== 'Escape' || root === null) return
    if (host.querySelector('[data-fish-state="grabbed"]') !== null) return
    hidePanel(true)
  }
  document.addEventListener('keydown', onKeyDown, true)
  // 面板打开期间跟随滚动/窗口变化（capture：scroll 不冒泡，只有捕获能拿到）。
  window.addEventListener('scroll', repositionPanel, true)
  window.addEventListener('resize', repositionPanel)

  // ---- 官方快捷键命令（DSH ctx.shortcuts）：只解析当前页面区域的目标 ----
  // 样式切换串行写入队列：快速连按时 pendingStyleTarget 先在前台推进游标，
  // 实际 form.set 按顺序落盘，既不丢按键也不会乱序覆盖；被拒绝时清空游标回退真实样式。
  let styleWriteChain: Promise<void> = Promise.resolve()
  let pendingStyleTarget: SliderStyle | null = null
  let pendingStyleWrites = 0
  const resolveShortcutStyleStep = (direction: 1 | -1, context: EffortShortcutContext): (() => void) | null => {
    if (!allowShortcutContext(context)) return null
    const form = settingsForm
    if (form === null) return null
    let snapshot: ReturnType<SliderStyleSettingsForm['getSnapshot']>
    try {
      snapshot = form.getSnapshot()
    } catch (error) {
      console.warn('[effort-slider] slider style shortcut settings snapshot unavailable:', error)
      return null
    }
    if (snapshot.status !== 'ready' || snapshot.writable !== true) return null
    // 注意：native 样式下同样允许解析，用户才能用快捷键切回定制滑块。
    return () => {
      if (disposed || settingsForm !== form) return
      const nextTarget = stepSliderStyle(pendingStyleTarget ?? readStyle(), direction)
      pendingStyleTarget = nextTarget
      pendingStyleWrites += 1
      styleWriteChain = styleWriteChain.then(async () => {
        try {
          const accepted = await form.set('sliderStyle', nextTarget)
          if (accepted) {
            console.info(`[effort-slider] shortcut switched sliderStyle to ${nextTarget}`)
            const names = SLIDER_STYLE_NAMES[nextTarget]
            showShortcutToast(shortcutToastText('style', isZhUi() ? names.zh : names.en))
          } else {
            console.warn(`[effort-slider] slider style shortcut write rejected for ${nextTarget}`)
          }
        } catch (error) {
          console.warn('[effort-slider] slider style shortcut write failed:', error)
        } finally {
          pendingStyleWrites -= 1
          if (pendingStyleWrites === 0) pendingStyleTarget = null
        }
      })
    }
  }
  const findEffortTrigger = (): HTMLElement | null => {
    for (const trigger of Array.from(document.querySelectorAll<HTMLElement>('button[aria-haspopup="menu"]'))) {
      if (matchesEffortTriggerAria(trigger.getAttribute('aria-label') ?? '')) return trigger
    }
    return null
  }
  const focusPanelControl = (attempt = 0): void => {
    if (root === null || disposed) return
    const control = host.querySelector<HTMLElement>('[role="slider"]:not([aria-disabled="true"]), input[type="range"]:not(:disabled)')
    if (control !== null) {
      control.focus({ preventScroll: true })
      return
    }
    if (attempt >= 6) return
    if (typeof requestAnimationFrame === 'function') requestAnimationFrame(() => focusPanelControl(attempt + 1))
    else window.setTimeout(() => focusPanelControl(attempt + 1), 16)
  }
  /** 仅 body 页面区域或插件自身面板控件内响应；其它输入框、编辑器与终端不接管。 */
  const allowShortcutContext = (context: EffortShortcutContext): boolean => {
    if (context.modal !== null) return false
    if (context.region === 'page') return true
    return context.region === 'editable' && context.target instanceof window.Node && host.contains(context.target)
  }
  const resolveShortcutOpen = (context: EffortShortcutContext): (() => void) | null => {
    if (!allowShortcutContext(context)) return null
    if (uiState.sliderStyle === 'native') return null
    if (root !== null) return () => {
      hidePanel(true)
      showShortcutToast(shortcutToastText('close'))
    }
    const trigger = findEffortTrigger()
    const sessionId = currentSessionId(sessions)
    if (trigger === null || sessionId === undefined) return null
    return () => {
      if (!trigger.isConnected || uiState.sliderStyle === 'native') return
      if (showPanel(sessionId, trigger)) {
        focusPanelControl()
        showShortcutToast(shortcutToastText('open'))
      }
    }
  }
  const resolveShortcutStep = (direction: 1 | -1, context: EffortShortcutContext): (() => void) | null => {
    if (!allowShortcutContext(context)) return null
    const sessionId = currentSessionId(sessions)
    if (sessionId === undefined) return null
    let directory
    try {
      directory = directories.directoryFor(sessionId)
    } catch (error) {
      console.warn('[effort-slider] effort shortcut: model directory unavailable:', error)
      return null
    }
    const snapshot = directory.store.getSnapshot()
    const current = snapshot.current
    if (current === null || snapshot.pending != null || snapshot.routable === false
      || snapshot.status === 'idle' || snapshot.status === 'loading'
      || snapshot.status === 'error' || snapshot.status === 'selecting') return null
    const group = snapshot.groups.find((entry) => entry.id === current.provider)
    const model = group?.models.find((entry) => entry.id === current.model)
    if (model === undefined) return null
    const nextId = stepEffortId(
      current.reasoningEffort,
      model.reasoning?.defaultEffort,
      effortIdsForModel(model),
      direction,
    )
    if (nextId === null) return null
    const effortLabel = (id: string): string => {
      if (id === 'off') return 'OFF'
      if (id === 'max') return 'Ultracode'
      const declaredName = model.reasoning?.efforts?.find((entry) => entry.id === id)?.name
      if (declaredName !== undefined && declaredName.length > 0) return declaredName
      return ({ low: 'Low', medium: 'Medium', high: 'High' } as Record<string, string>)[id] ?? id
    }
    return () => {
      const latest = directory.store.getSnapshot()
      const latestCurrent = latest.current
      if (latestCurrent === null || latestCurrent.provider !== current.provider || latestCurrent.model !== current.model) return
      if (latest.pending != null || latest.routable === false || latest.status === 'selecting') return
      void (async () => {
        try {
          await selectEffort(directory, { provider: current.provider, model: current.model, reasoningEffort: nextId })
          uiState.lastEffortId = nextId
          updateRemembered(current.provider, current.model, nextId)
          paintAllEffortRows()
          showShortcutToast(shortcutToastText(direction > 0 ? 'up' : 'down', effortLabel(nextId)))
        } catch (error) {
          console.warn('[effort-slider] effort shortcut write failed:', error)
        }
      })()
    }
  }
  const injectable = ctx as ClientContext & {
    inject?: (deps: string[], callback: (scope: SettingsScope) => unknown) => unknown
  }
  if (typeof injectable.inject === 'function') {
    // 记忆写入用的 ConfigForm 与设置页共用同一个 Host entry 表单，不依赖设置页是否已打开。
    injectable.inject(['configForms'], (scope) => {
      const configForms = scope.get('configForms') as Partial<ConfigFormsLike> | undefined
      if (typeof configForms?.get !== 'function') return
      const form = configForms.get(SETTINGS_NAMESPACE) as SliderStyleSettingsForm
      settingsForm = form
      scope.effect(() => () => {
        if (settingsForm === form) settingsForm = null
      }, 'ui-effort-slider: memory form')
    })
    injectable.inject(['shortcuts'], (scope) => {
      const shortcuts = scope.get('shortcuts') as Partial<ShortcutsServiceLike> | undefined
      if (shortcuts === undefined || typeof shortcuts.register !== 'function') {
        console.warn('[effort-slider] shortcuts service unavailable — keyboard commands disabled')
        return
      }
      shortcutsService = shortcuts as ShortcutsServiceLike
      shortcutsUi.refresh()
      scope.effect(() => {
        const dispose = registerEffortShortcuts(shortcuts as ShortcutsServiceLike, {
          resolveOpen: resolveShortcutOpen,
          resolveStep: resolveShortcutStep,
          resolveStyleStep: resolveShortcutStyleStep,
        }, isZhUi())
        return () => {
          dispose()
          if (shortcutsService === shortcuts) {
            shortcutsService = null
            shortcutsUi.refresh()
          }
        }
      }, 'ui-effort-slider: shortcuts')
    })
  }

  ctx.effect(
    () => () => {
      disposed = true
      if (paintFrame !== null) {
        if (paintFrameIsRaf && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(paintFrame)
        else window.clearTimeout(paintFrame)
        paintFrame = null
      }
      paintQueued = false
      document.removeEventListener('click', onDocClick, true)
      document.removeEventListener('focusout', onFocusOut, true)
      host.removeEventListener('mousedown', onPanelMouseDown)
      document.removeEventListener('keydown', onKeyDown, true)
      window.removeEventListener('scroll', repositionPanel, true)
      window.removeEventListener('resize', repositionPanel)
      paintObserver?.disconnect()
      stopSessionWatch?.()
      stopStyleWatch?.()
      for (const stop of stopRuntimeWatches) stop()
      panelSizeObserver?.disconnect()
      clearEffortTones()
      uiState.lastEffortId = null
      hidePanel()
      host.remove()
      if (toastTimer !== null) {
        window.clearTimeout(toastTimer)
        toastTimer = null
      }
      toastRoot?.unmount()
      toastRoot = null
      toastHost?.remove()
      toastHost = null
    },
    'ui-effort-slider: effort panel',
  )
}
