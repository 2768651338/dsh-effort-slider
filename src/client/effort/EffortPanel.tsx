/**
 * Effort 面板：fire 保留辉光与 WebGL 火焰；Claude 使用独立的紧凑中性卡片。
 * 点击官方模型菜单的「推理等级」行时弹出本面板（替代官方档位列表）；
 * 拖动过程连续无级，松手时吸附到最近的档位。
 */
import { useCallback, useEffect, useMemo, useRef, useState, type ReactElement } from 'react'
import { ClaudeMatrix } from './claude-matrix.tsx'
import { CodexSlider, type CodexEmptyState } from './codex-slider.tsx'
import { FishSlider, type FishEmptyState } from './fish-slider.tsx'
import { WhaleSlider, type WhaleEmptyState } from './whale-slider.tsx'
import { RippleRange } from './RippleRange.tsx'
import { rippleTier } from './ripple-fx.ts'
import { useWebglFire } from './useWebglFire.ts'
import { effortWriter, snapshotOf, type DirectorySelection, type DirectoryState, type EffortLevel, type ModelDirectoryLike } from './directory.ts'
import { CODEX_PANEL_W, FISH_PANEL_W, PANEL_W, THUMB_W, WHALE_PANEL_W } from './metrics.ts'
import {
  DEFAULT_RUNTIME_CONFIG,
  effectiveDialect,
  rememberedEffortFor,
  type EffortRuntimeConfig,
  type RememberedEfforts,
} from './runtime-config.ts'
import type { SliderStyle } from '../../slider-style.ts'
import css from './effort.module.css'

/** Panel props: owning session, the session's shared model directory, close verb. */
export interface EffortPanelProps {
  sessionId: string
  directory: ModelDirectoryLike
  sliderStyle?: Exclude<SliderStyle, 'native'>
  /** 当前客户端可见的供给配置（只读事实，用于排查提示）。 */
  runtimeConfig?: EffortRuntimeConfig
  /** 模型档位记忆：当前会话无显式档位时作为可点击的一键沿用建议。 */
  rememberedEfforts?: RememberedEfforts
  /** 成功提交显式档位（effortId）或清除默认（null）时回调外层持久化。 */
  onEffortMemory?: (provider: string, model: string, effortId: string | null) => void
  onClose: () => void
  /** 档位变化回调：面板外层用它给模型菜单行的档位文字着色。 */
  onEffortChange?: (effortId: string | null) => void
}

/** 通用兜底刻度（与宿主侧 effort-core 的 universalReasoning 保持一致）。 */
const UNIVERSAL_EFFORTS: EffortLevel[] = [
  { id: 'off', name: 'OFF' },
  { id: 'low', name: 'Low' },
  { id: 'medium', name: 'Medium' },
  { id: 'high', name: 'High' },
  { id: 'max', name: 'Ultracode' },
]

/** 档位显示名：off → OFF、max → Ultracode，其余用目录名。 */
const displayName = (level: EffortLevel): string =>
  level.id === 'off' ? 'OFF' : level.id === 'max' ? 'Ultracode' : level.name

/** 写入失败态在 header 状态文字上的停留时长（之后自动恢复常规档位文字）。 */
const WRITE_ERROR_VISIBLE_MS = 2000

/**
 * 面板用户可见文案（最小双语文案表）。菜单行识别对中英文都兼容，但面板自己的
 * 提示必须二选一渲染：按 DSH 界面语言（<html lang>，退回 navigator）取一套，
 * 不引入 i18n 框架——对插件体量是过度设计。
 */
const STRINGS = {
  zh: {
    claudeLabel: '思考强度',
    faster: '更快',
    stronger: '更强',
    defaultLabel: '默认',
    close: '关闭',
    writeFailed: '写入失败',
    loadFailed: '模型目录加载失败',
    retry: '重试',
    loading: '模型目录加载中…',
    unsupported: '当前模型不支持思考强度调节',
    unsupportedHint: '若为自定义模型：请检查插件的 enabled 与方言配置；开启 debugReport 可在宿主日志查看供给明细',
    slider: '思考强度',
    help: '排查帮助',
    reset: '重置为默认推理强度',
    chooseModel: '更改模型',
    // {route} 会替换为当前模型所在路由（routes.<路由>）；路由未知时回退为 routes。
    helpHint: '拖动了但模型思考行为没变？可能是线方言没配对：在插件设置检查 {route} 或 defaultDialect（对照 README 方言表）；开启 debugReport 可在宿主日志核对插件写入了什么、请求携带了哪档。',
    helpStatus: '当前：路由 {route} · 生效方言 {dialect}（来源：{source}）· 推理供给{enabled} · 诊断报告{debug}。',
    sourceRoute: '路由覆盖',
    sourceDefault: '默认方言',
    switchOn: '已开启',
    switchOff: '已关闭',
    lastUsed: '上次：{level}',
    lastUsedTitle: '沿用上次档位：{level}',
    fishHoldHint: '长按大肥鱼，把它拎起来',
    fishHoldActive: '被拎起来啦 · 松手放回原位',
    fishGrabbed: '大肥鱼被拎起来了',
    fishReleased: '大肥鱼回到原位',
    whaleHint: '拖动小鲸鱼，让它向更高档位游动',
  },
  en: {
    claudeLabel: 'Reasoning effort',
    faster: 'Faster',
    stronger: 'Stronger',
    defaultLabel: 'Default',
    close: 'Close',
    writeFailed: 'Write failed',
    loadFailed: 'Failed to load model directory',
    retry: 'Retry',
    loading: 'Loading model directory…',
    unsupported: 'This model doesn\u2019t support effort adjustment',
    unsupportedHint: 'For a custom model, check the plugin\u2019s enabled & dialect config; enable debugReport for a provisioning report in the host log',
    slider: 'Reasoning effort',
    help: 'Troubleshooting',
    reset: 'Reset to default reasoning effort',
    chooseModel: 'Change model',
    helpHint: 'Dragged but the model\u2019s thinking didn\u2019t change? The wire dialect may be wrong: check {route} or defaultDialect in the plugin settings (see the README dialect table); enable debugReport to verify in the host log what the plugin wrote and which effort requests carry.',
    helpStatus: 'Now: route {route} · effective dialect {dialect} ({source}) · provisioning {enabled} · debugReport {debug}.',
    sourceRoute: 'route override',
    sourceDefault: 'default',
    switchOn: 'on',
    switchOff: 'off',
    lastUsed: 'Last: {level}',
    lastUsedTitle: 'Use last effort: {level}',
    fishHoldHint: 'Press and hold the fish to pick it up',
    fishHoldActive: 'Picked up! Release to put it back',
    fishGrabbed: 'Big Fat Fish picked up',
    fishReleased: 'Big Fat Fish put back',
    whaleHint: 'Drag the little whale toward a higher level',
  },
} as const

/** 界面语言探测：文档语言优先（DSH 在 <html lang> 带界面语言），退回 navigator。 */
const isZhUi = (): boolean => {
  const lang = (document.documentElement?.lang || navigator.language || '').trim()
  return /^zh([_-]|$)/i.test(lang)
}

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(() => typeof window !== 'undefined'
    && typeof window.matchMedia === 'function'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = (): void => setReduced(query.matches)
    update()
    if (typeof query.addEventListener === 'function') {
      query.addEventListener('change', update)
      return () => query.removeEventListener('change', update)
    }
    query.addListener(update)
    return () => query.removeListener(update)
  }, [])
  return reduced
}

/**
 * 订阅会话共享目录（与 /model 弹层、模型座位同一份状态）。
 * 打开面板时先读一次快照，再订阅后续变化，并触发一次 load()。
 * load() 被拒时记录到面板本地（宿主 store 未必会把失败上抛到快照里，
 * 必须独立兜底），reload() 重新发起一次 load()。
 * @param directory - 会话的共享目录。
 * @returns 目录快照、面板自身的 load 失败标记与重试入口。
 */
function useDirectory(directory: ModelDirectoryLike): {
  state: DirectoryState | null
  loadFailed: boolean
  reload: () => void
} {
  const [state, setState] = useState<DirectoryState | null>(() => snapshotOf(directory))
  const [loadFailed, setLoadFailed] = useState(false)
  // 重试 = 递增 attempt 重跑 effect；失败标记随 effect 重建一并复位。
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let alive = true
    const read = (): void => {
      if (alive) setState(snapshotOf(directory))
    }
    read()
    setLoadFailed(false)
    const stop = directory.store.subscribe(read)
    let pending: Promise<unknown>
    try {
      pending = Promise.resolve(directory.load())
    } catch (error) {
      pending = Promise.reject(error)
    }
    void pending.then(read, (error: unknown) => {
      console.warn('[effort-slider] directory load failed:', error)
      if (alive) setLoadFailed(true)
    })
    return () => {
      alive = false
      stop()
    }
  }, [directory, attempt])

  const reload = useCallback((): void => setAttempt((n) => n + 1), [])
  return { state, loadFailed, reload }
}

/**
 * The floating effort card.
 * @param props - session + shared directory + close verb.
 */
export function EffortPanel(props: EffortPanelProps): ReactElement {
  const {
    sessionId, directory, onClose, onEffortChange, sliderStyle = 'fire',
    runtimeConfig = DEFAULT_RUNTIME_CONFIG, rememberedEfforts, onEffortMemory,
  } = props
  const ripple = sliderStyle === 'ripple'
  const visualCompact = sliderStyle === 'aurora' || sliderStyle === 'pixel' || sliderStyle === 'coral'
    || sliderStyle === 'inset' || sliderStyle === 'orbit' || sliderStyle === 'glass'
    || sliderStyle === 'vinyl' || sliderStyle === 'ink' || sliderStyle === 'tide' || sliderStyle === 'origami'
  const claude = sliderStyle === 'claude' || ripple
  const codex = sliderStyle === 'codex'
  const fish = sliderStyle === 'fish'
  const whale = sliderStyle === 'whale'
  const thumbWidth = claude ? 16 : THUMB_W
  const prefersReducedMotion = usePrefersReducedMotion()
  const [keyboardInput, setKeyboardInput] = useState(false)
  const [rippleHeld, setRippleHeld] = useState(false)
  // 按界面语言取文案（每次渲染读取一次，语言切换后面板重开即生效）。
  const t = STRINGS[isZhUi() ? 'zh' : 'en']
  const { state: liveState, loadFailed, reload } = useDirectory(directory)
  const [dragging, setDragging] = useState(false)
  const draggingRef = useRef(false)
  const pointerStartRef = useRef<{ x: number; y: number } | null>(null)
  const pointerIdRef = useRef<number | null>(null)
  const claudeTrackRef = useRef<HTMLDivElement | null>(null)
  const [claudeTrackWidth, setClaudeTrackWidth] = useState(0)
  const pendingInputRef = useRef<number | null>(null)
  const inputFrameRef = useRef<number | null>(null)
  const gestureModel = useRef<{ provider: string; model: string } | null>(null)
  const saveEffort = useMemo(() => effortWriter(directory), [directory])
  const lastReadyState = useRef<DirectoryState | null>(null)
  if (liveState?.current !== null && liveState?.current !== undefined
    && liveState.routable !== false && liveState.routable !== null
    && liveState.status !== 'idle' && liveState.status !== 'loading' && liveState.status !== 'error') {
    lastReadyState.current = liveState
  }
  // A select goes ready → selecting → catalog loading (routable becomes null)
  // → ready. DSH also refreshes after a blank Session changes its default
  // effort. Bridge only those transient same-model states with the last ready
  // snapshot; otherwise every write makes the panel flash its disabled loading
  // placeholder (header "—", thumb reset to OFF), even when the model did not
  // change. Writes still wait for and validate the real directory before saving.
  const retained = lastReadyState.current
  const retainedModel = retained?.current
  const live = liveState
  const sameModel = (selection: DirectorySelection): boolean => retainedModel != null
    && selection.provider === retainedModel.provider && selection.model === retainedModel.model
  const pendingSameModel = live?.pending == null || sameModel(live.pending)
  const currentSameModel = live?.current != null
    ? sameModel(live.current)
    : live?.pending != null && sameModel(live.pending)
  const liveRefreshing = live !== null && (
    live.status === 'loading'
    || live.status === 'idle'
    || live.routable === null
    || (live.status === undefined && live.groups.length === 0)
  )
  const gestureMatches = !draggingRef.current || (
    gestureModel.current?.provider === retainedModel?.provider && gestureModel.current?.model === retainedModel?.model
  )
  const keepCatalog = !loadFailed && retainedModel != null && liveRefreshing
    && live.status !== 'error' && live.routable !== false
    && pendingSameModel && currentSameModel && gestureMatches
  const state = keepCatalog ? retained : liveState
  // 「拖动无效」排查提示的开合（P3-2）：? 按钮切换，tooltip 覆盖在轨道上方，
  // 不挤压面板布局。
  const [helpOpen, setHelpOpen] = useState(false)
  // 最近一次写入被目录拒绝时的短暂错误态（header 状态文字变红）。
  const [writeError, setWriteError] = useState(false)
  // 写入序号：只有「最新一笔」的失败才算数——拖动中连发多笔时，旧写入的
  // 迟到拒绝不得覆盖更新一笔已成功的事实。
  const writeSeqRef = useRef(0)
  const writeErrorTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  useEffect(() => () => {
    // 已关闭或切换会话后，迟到的失败不能再创建提示定时器。
    writeSeqRef.current += 1
    if (writeErrorTimerRef.current !== null) clearTimeout(writeErrorTimerRef.current)
  }, [])
  // Continuous 0..100 slider position; snaps to an effort level on release.
  const [rawValue, setRawValue] = useState(0)

  // 0.2.1 的共享目录可能先有模型目录、后有会话投影。绝不能把第一项当作
  // 当前模型提交，否则一次档位调整会顺带换掉用户的模型。
  const current = state?.current ?? null
  const group = current === null ? undefined : state?.groups.find((entry) => entry.id === current.provider)
  const model = group?.models.find((entry) => entry.id === current?.model)
  // 目录未声明 reasoning 元数据时使用通用 5 档刻度（宿主侧会为自定义模型供给）
  const declaredEfforts = model?.reasoning?.efforts
  const efforts = declaredEfforts !== undefined && declaredEfforts.length > 0 ? declaredEfforts : UNIVERSAL_EFFORTS

  // overlay 三分支：加载中 / 加载失败 / 确不支持——环境故障不得被翻译成
  // 「模型不支持」。status 缺失（旧形状快照）且 groups 为空时按加载中处理，
  // 宁可多显示一会儿加载中，也不误报「不支持」。
  const dirStatus = state?.status
  const dirErrored = loadFailed || dirStatus === 'error'
  const dirLoading = !dirErrored && (
    state === null
    || dirStatus === 'loading'
    || dirStatus === 'idle'
    || state.routable === null
    || (dirStatus === undefined && (state?.groups.length ?? 0) === 0)
  )
  const usable = !loadFailed && !dirLoading && current !== null && model !== undefined
    && state?.routable !== false && efforts.length >= 2
    && (!draggingRef.current || (gestureModel.current?.provider === current.provider && gestureModel.current.model === current.model))
  // 模型档位记忆：仅在当前会话没有显式档位且记忆档位仍然有效（且不同于模型默认档）时给出建议。
  const declaredDefaultId = model?.reasoning?.defaultEffort
  const rememberedId = usable && current !== null && current.reasoningEffort === undefined
    ? rememberedEffortFor(rememberedEfforts ?? {}, current.provider, current.model)
    : undefined
  const rememberedLevel = rememberedId === undefined ? undefined : efforts.find((entry) => entry.id === rememberedId)
  const showRemembered = rememberedLevel !== undefined
    && (declaredDefaultId === undefined || rememberedLevel.id !== declaredDefaultId)

  // 宿主 store 自行进入 error 时把原始错误带进 console（UI 只展示统一文案，
  // 不把目录服务的措辞直接推给用户）。
  const storeError = state?.status === 'error' ? state.error ?? '(no message)' : null
  useEffect(() => {
    if (storeError !== null) console.warn('[effort-slider] directory error:', storeError)
  }, [storeError])

  const currentEffortId = current?.reasoningEffort ?? model?.reasoning?.defaultEffort
  const hasDefaultChoice = model !== undefined && model.reasoning?.defaultEffort === undefined && efforts.length > 0
  const isDefaultChoice = usable && hasDefaultChoice && current?.reasoningEffort === undefined
  const rawIndex = isDefaultChoice || currentEffortId === undefined ? -1
    : efforts.findIndex((level) => level.id === currentEffortId)
  const step100 = efforts.length > 1 ? 100 / (efforts.length - 1) : 100
  const initialRaw = usable && rawIndex >= 0 ? rawIndex * step100 : 0

  useEffect(() => {
    if (!claude) return
    const track = claudeTrackRef.current
    if (track === null) return
    const measure = (): void => setClaudeTrackWidth(track.getBoundingClientRect().width)
    measure()
    if (typeof ResizeObserver === 'function') {
      const observer = new ResizeObserver(measure)
      observer.observe(track)
      return () => observer.disconnect()
    }
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [claude])

  useEffect(() => () => {
    if (inputFrameRef.current !== null && typeof cancelAnimationFrame === 'function') {
      cancelAnimationFrame(inputFrameRef.current)
    }
  }, [])

  // 拖动期间不自作主张地回写滑块位置：拖动中的每次写入都会让目录快照的
  // reasoningEffort 变化，若照单同步会把滑块从指针下抢走。因此只同步
  // 「不是本面板刚写出去、且与上次已同步值不同」的档位（官方入口或宿主
  // 改档位时仍然会同步过来）；松手时 commit 自己完成吸附。
  const writtenEffortRef = useRef<string | null>(null)
  const syncedEffortRef = useRef<string | null>(null)
  useEffect(() => {
    if (!usable || currentEffortId === undefined) return
    const projectionKey = `${current?.provider ?? ''}\0${current?.model ?? ''}\0${currentEffortId}\0${efforts.map((entry) => entry.id).join('\0')}`
    // Live selections publish older intermediate snapshots while the pointer
    // is still moving. They must not move the native range out from under it.
    if (draggingRef.current) return
    // 目录就绪后把当前档位上报给外层（供菜单行着色）。
    onEffortChange?.(currentEffortId)
    // Ignore intermediate frames until the last requested effort is projected.
    if (writtenEffortRef.current !== null && writtenEffortRef.current !== currentEffortId) return
    // 外部（官方入口 / 宿主）改过档位：撤掉「刚写出去」的标记，恢复正常同步。
    writtenEffortRef.current = null
    if (syncedEffortRef.current === projectionKey) return
    syncedEffortRef.current = projectionKey
    setRawValue(initialRaw)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state, usable, currentEffortId, initialRaw, writeError])

  /** A cancelled ripple gesture snaps back to the applied tier; invalidating the
   * projection key also makes a later catalog/availability recovery resync it. */
  const cancelRipplePreview = (): void => {
    syncedEffortRef.current = null
    setRawValue(initialRaw)
  }

  const displayDefault = isDefaultChoice && !(ripple && (rippleHeld || writtenEffortRef.current !== null))
  const displayIndex = usable && !displayDefault ? Math.round(rawValue / step100) : 0
  const level = efforts[displayIndex]
  const slider100 = usable ? rawValue : 0
  // 火焰前沿保底可见（最低档也有火苗，拖动时跟随滑块）。
  const slider01 = usable ? 0.15 + (rawValue / 100) * 0.85 : 0

  const maskP = Math.max(slider100 - 1.5, 0)
  const maskFade = Math.min(slider100 + 1.5, 100)
  const fireStyle: React.CSSProperties = usable
    ? {
        maskImage: `linear-gradient(to right, black 0%, black ${maskP}%, transparent ${maskFade}%)`,
        WebkitMaskImage: `linear-gradient(to right, black 0%, black ${maskP}%, transparent ${maskFade}%)`,
        opacity: 1,
      }
    : { opacity: 0 }

  const pointLightStyle: React.CSSProperties = {
    left: `${22 + (slider100 / 100) * (PANEL_W - 44)}px`,
    top: '76px',
  }

  /** 写入当前档位到会话（供拖动中节流调用）；涟漪滑块用结果解锁失败档位的重试。 */
  const writeEffort = async (v: number, options?: { commit?: boolean; forget?: boolean }): Promise<boolean> => {
    if (!usable || current === null) return false
    // store 可能已切换模型，而 React 尚未完成下一次渲染；此时不能把旧闭包的
    // provider/model 再写回去。每笔档位写入都核对当前共享快照。
    const latest = snapshotOf(directory)
    if (latest?.current != null && (latest.current.provider !== current.provider || latest.current.model !== current.model)) return false
    const idx = Math.round(v / step100)
    const effort = efforts[idx]
    if (effort === undefined) return false
    writtenEffortRef.current = effort.id
    onEffortChange?.(effort.id)
    // 官方入口自己保留错误提示面，但面板是独立浮层、官方提示在面板打开期间
    // 未必可见——写入被拒必须在本面板有反馈，否则用户以为调成了实际没调成。
    const seq = ++writeSeqRef.current
    // 新一笔写入开始：上一笔的失败态就此过时。
    setWriteError(false)
    if (writeErrorTimerRef.current !== null) {
      clearTimeout(writeErrorTimerRef.current)
      writeErrorTimerRef.current = null
    }
    try {
      await saveEffort({
        provider: current.provider,
        model: current.model,
        reasoningEffort: effort.id,
      })
      // 拖动中的节流预览写入不算最终确认，避免拖动过程反复改写档位记忆；
      // 松手/失焦/键盘/点击/快捷键才记录（重置为默认时 forget 清除）。
      if (seq === writeSeqRef.current && options?.commit !== false) {
        onEffortMemory?.(current.provider, current.model, options?.forget ? null : effort.id)
      }
      return true
    } catch (error: unknown) {
      console.warn('[effort-slider] selectModel failed:', error)
      // 已被更新的写入取代：旧写入的迟到拒绝不再显示。
      if (seq !== writeSeqRef.current) return false
      writtenEffortRef.current = null
      // 不回退滑块位置（用户可直接重拖）；header 状态文字短暂切换为错误态。
      setWriteError(true)
      writeErrorTimerRef.current = setTimeout(() => {
        writeErrorTimerRef.current = null
        setWriteError(false)
      }, WRITE_ERROR_VISIBLE_MS)
      return false
    }
  }
  const lastWriteRef = useRef(0)

  const onInput = (event: React.FormEvent<HTMLInputElement>): void => {
    if (!usable) return
    pendingInputRef.current = Number((event.target as HTMLInputElement).value)
    if (inputFrameRef.current !== null) return
    if (typeof requestAnimationFrame !== 'function') {
      const v = pendingInputRef.current
      pendingInputRef.current = null
      if (v !== null) {
        setRawValue(v)
        const now = performance.now()
        if (now - lastWriteRef.current >= 16) {
          lastWriteRef.current = now
          writeEffort(v, { commit: false })
        }
      }
      return
    }
    inputFrameRef.current = requestAnimationFrame(() => {
      inputFrameRef.current = null
      const v = pendingInputRef.current
      pendingInputRef.current = null
      if (v === null) return
      setRawValue(v)
      const now = performance.now()
      if (now - lastWriteRef.current >= 16) {
        lastWriteRef.current = now
        writeEffort(v, { commit: false })
      }
    })
  }

  /** 松手/失焦/键盘结束时吸附到最近档位并补发一次确认。 */
  const commit = (event: React.SyntheticEvent<HTMLInputElement>): void => {
    const input = event.currentTarget
    if (inputFrameRef.current !== null && typeof cancelAnimationFrame === 'function') {
      cancelAnimationFrame(inputFrameRef.current)
      inputFrameRef.current = null
    }
    pendingInputRef.current = null
    const pointerId = pointerIdRef.current
    if (pointerId !== null && typeof input.releasePointerCapture === 'function') {
      try {
        if (typeof input.hasPointerCapture !== 'function' || input.hasPointerCapture(pointerId)) {
          input.releasePointerCapture(pointerId)
        }
      } catch {
        // Pointer capture can already be released when blur follows pointerup.
      }
    }
    pointerIdRef.current = null
    draggingRef.current = false
    pointerStartRef.current = null
    setDragging(false)
    setKeyboardInput(false)
    if (!usable) return
    const v = Number(input.value)
    const idx = Math.round(v / step100)
    setRawValue(idx * step100)
    writeEffort(v)
  }

  const restoreProviderDefault = async (): Promise<boolean> => {
    if (!usable || !hasDefaultChoice || current === null) return false
    if (isDefaultChoice) {
      onEffortMemory?.(current.provider, current.model, null)
      return true
    }
    const latest = snapshotOf(directory)
    if (latest?.current != null && (latest.current.provider !== current.provider || latest.current.model !== current.model)) return false
    writtenEffortRef.current = null
    syncedEffortRef.current = null
    onEffortChange?.(null)
    setRawValue(0)
    const seq = ++writeSeqRef.current
    setWriteError(false)
    if (writeErrorTimerRef.current !== null) {
      clearTimeout(writeErrorTimerRef.current)
      writeErrorTimerRef.current = null
    }
    try {
      await saveEffort({ provider: current.provider, model: current.model })
      if (seq === writeSeqRef.current) onEffortMemory?.(current.provider, current.model, null)
      return true
    } catch (error: unknown) {
      console.warn('[effort-slider] selectModel failed:', error)
      if (seq !== writeSeqRef.current) return false
      setWriteError(true)
      writeErrorTimerRef.current = setTimeout(() => {
        writeErrorTimerRef.current = null
        setWriteError(false)
      }, WRITE_ERROR_VISIBLE_MS)
      return false
    }
  }

  const applyRemembered = (): void => {
    if (rememberedLevel === undefined) return
    const index = efforts.findIndex((entry) => entry.id === rememberedLevel.id)
    if (index < 0) return
    void writeEffort(index * step100)
  }
  const codexMemory = showRemembered && rememberedLevel !== undefined
    ? {
        label: t.lastUsed.replace('{level}', displayName(rememberedLevel)),
        title: t.lastUsedTitle.replace('{level}', displayName(rememberedLevel)),
        onApply: applyRemembered,
      }
    : undefined

  // Codex 与大肥鱼共用同一套档位、重置、写入与手势保持逻辑，只是视觉组件不同。
  const declaredDefault = model?.reasoning?.defaultEffort
  const defaultIndex = declaredDefault === undefined ? -1 : efforts.findIndex((entry) => entry.id === declaredDefault)
  const compactOffset = hasDefaultChoice ? 1 : 0
  const compactAppliedIndex = usable && !isDefaultChoice && rawIndex >= 0 ? rawIndex + compactOffset : 0
  const compactResetIndex = hasDefaultChoice ? 0 : defaultIndex >= 0 ? defaultIndex : null
  const compactContext = `${current?.provider ?? ''}\0${current?.model ?? ''}\0${usable ? 'ready' : 'not-ready'}\0${hasDefaultChoice ? 'default' : 'declared'}\0${efforts.map((entry) => entry.id).join('\0')}`
  const compactModelName = model?.name ?? current?.model ?? ''
  const compactEmpty: CodexEmptyState | FishEmptyState | WhaleEmptyState | undefined = usable ? undefined : dirErrored ? {
    kind: 'failed', message: t.loadFailed, retryLabel: t.retry, onRetry: reload,
  } : dirLoading ? {
    kind: 'loading', message: t.loading,
  } : {
    kind: 'unsupported', message: t.unsupported, hint: t.unsupportedHint,
  }
  const compactReset = async (): Promise<boolean> => {
    if (!usable || current === null) return false
    if (hasDefaultChoice) return restoreProviderDefault()
    if (defaultIndex < 0 || defaultIndex >= efforts.length) return false
    if (current.reasoningEffort === efforts[defaultIndex]?.id) {
      onEffortMemory?.(current.provider, current.model, null)
      return true
    }
    return writeEffort(defaultIndex * step100, { forget: true })
  }
  const compactCommit = async (index: number, chosen: { id: string | null; name: string }): Promise<boolean> => {
    if (hasDefaultChoice && chosen.id === null) return restoreProviderDefault()
    const effortIndex = index - compactOffset
    if (effortIndex < 0 || effortIndex >= efforts.length) return false
    return writeEffort(effortIndex * step100)
  }
  const compactGestureStart = (): void => {
    draggingRef.current = true
    gestureModel.current = current === null ? null : { provider: current.provider, model: current.model }
  }
  const compactGestureEnd = (): void => {
    draggingRef.current = false
    gestureModel.current = null
  }

  if (codex) {
    const codexName = (entry: EffortLevel): string =>
      entry.id === 'off' ? 'OFF' : entry.id === 'max' ? 'Max' : entry.name
    const codexLevels = [
      ...(hasDefaultChoice ? [{ id: null, name: t.defaultLabel }] : []),
      ...efforts.map((entry) => ({ id: entry.id, name: codexName(entry) })),
    ]
    const codexVars = { '--effort-panel-w': `${CODEX_PANEL_W}px` } as React.CSSProperties
    return (
      <div className={css.panel} style={codexVars} data-effort-panel="true" data-session={sessionId}
        data-slider-style={sliderStyle} data-codex-panel="true">
        <CodexSlider
          levels={codexLevels}
          appliedIndex={compactAppliedIndex}
          resetIndex={compactResetIndex}
          contextKey={compactContext}
          modelName={compactModelName}
          memorySuggestion={codexMemory}
          disabled={!usable}
          writeError={usable && writeError}
          labels={{ slider: t.slider, reset: t.reset, chooseModel: t.chooseModel, writeFailed: t.writeFailed }}
          emptyState={compactEmpty}
          onCommit={compactCommit}
          onReset={compactReset}
          onSelectModel={onClose}
          onGestureStart={compactGestureStart}
          onGestureEnd={compactGestureEnd}
        />
      </div>
    )
  }

  if (fish) {
    const fishLevels = [
      ...(hasDefaultChoice ? [{ id: null, name: t.defaultLabel }] : []),
      ...efforts.map((entry) => ({ id: entry.id, name: displayName(entry) })),
    ]
    const fishVars = { '--effort-panel-w': `${FISH_PANEL_W}px` } as React.CSSProperties
    return (
      <div className={css.panel} style={fishVars} data-effort-panel="true" data-session={sessionId}
        data-slider-style={sliderStyle} data-fish-panel="true">
        <FishSlider
          levels={fishLevels}
          appliedIndex={compactAppliedIndex}
          resetIndex={compactResetIndex}
          contextKey={compactContext}
          modelName={compactModelName}
          memorySuggestion={codexMemory}
          disabled={!usable}
          writeError={usable && writeError}
          labels={{
            slider: t.slider,
            reset: t.reset,
            chooseModel: t.chooseModel,
            writeFailed: t.writeFailed,
            holdHint: t.fishHoldHint,
            holdActive: t.fishHoldActive,
            grabbed: t.fishGrabbed,
            released: t.fishReleased,
          }}
          emptyState={compactEmpty}
          onCommit={compactCommit}
          onReset={compactReset}
          onSelectModel={onClose}
          onGestureStart={compactGestureStart}
          onGestureEnd={compactGestureEnd}
        />
      </div>
    )
  }

  if (whale) {
    const whaleLevels = [
      ...(hasDefaultChoice ? [{ id: null, name: t.defaultLabel }] : []),
      ...efforts.map((entry) => ({ id: entry.id, name: displayName(entry) })),
    ]
    const whaleVars = { '--effort-panel-w': `${WHALE_PANEL_W}px` } as React.CSSProperties
    return (
      <div className={css.panel} style={whaleVars} data-effort-panel="true" data-session={sessionId}
        data-slider-style={sliderStyle} data-whale-panel="true">
        <WhaleSlider
          levels={whaleLevels}
          appliedIndex={compactAppliedIndex}
          resetIndex={compactResetIndex}
          contextKey={compactContext}
          modelName={compactModelName}
          memorySuggestion={codexMemory}
          disabled={!usable}
          writeError={usable && writeError}
          labels={{
            slider: t.slider,
            reset: t.reset,
            chooseModel: t.chooseModel,
            writeFailed: t.writeFailed,
            hint: t.whaleHint,
          }}
          emptyState={compactEmpty}
          onCommit={compactCommit}
          onReset={compactReset}
          onSelectModel={onClose}
          onGestureStart={compactGestureStart}
          onGestureEnd={compactGestureEnd}
        />
      </div>
    )
  }

  // 面板/轨道的共享尺寸经自定义属性喂给 CSS（单一来源见 metrics.ts）。
  const panelVars = { '--effort-panel-w': `${PANEL_W}px` } as React.CSSProperties
  const trackVars = { '--effort-thumb-w': `${thumbWidth}px` } as React.CSSProperties
  // 排查提示（P3-2）点名当前模型所在路由；目录里是显示名还是路由 id 不完全
  // 可控，为空时回退为不带路由名的泛指，宁可含糊也不给错路由。
  const routeRef = current !== null && current.provider.length > 0 ? `routes.${current.provider}` : 'routes'
  const effective = effectiveDialect(runtimeConfig, current?.provider)
  const helpStatusText = t.helpStatus
    .replace('{route}', routeRef)
    .replace('{dialect}', effective.dialect)
    .replace('{source}', effective.source === 'route' ? t.sourceRoute : t.sourceDefault)
    .replace('{enabled}', runtimeConfig.enabled ? t.switchOn : t.switchOff)
    .replace('{debug}', runtimeConfig.debugReport ? t.switchOn : t.switchOff)
  const helpHintText = `${t.helpHint.replace('{route}', routeRef)} ${helpStatusText}`
  /**
   * 刻度点/标签布点：原生 thumb 的行程是「半 thumb 宽 → 容器宽 - 半 thumb 宽」，
   * 两端各缩进 THUMB_W/2——按行程布点才能与滑块的实际吸附位置对齐，
   * 否则首尾档偏差约半个 thumb（P2-5）。
   */
  const levelPos = (index: number): string => {
    const ratio = index / Math.max(efforts.length - 1, 1)
    return `calc(${thumbWidth / 2}px + ${ratio.toFixed(4)} * (100% - ${thumbWidth}px))`
  }
  const thumbPosition = `calc(${thumbWidth / 2}px + ${(slider100 / 100).toFixed(4)} * (100% - ${thumbWidth}px))`
  const apex = claude && usable && displayIndex === efforts.length - 1
    && (!ripple || (efforts.length > 1 && !displayDefault))
  const variantLevel = visualCompact && usable && !displayDefault ? displayIndex : -1
  const variantApex = visualCompact && usable && !displayDefault
    && efforts.length > 1 && displayIndex === efforts.length - 1
  const variantStage = variantApex ? 'apex'
    : variantLevel >= 2 ? 'high' : variantLevel >= 1 ? 'mid' : variantLevel >= 0 ? 'low' : 'idle'
  // The decorative fill uses the native thumb's travel (half a thumb inset at each end).
  const variantFillWidth = `calc(${(slider100 / 100).toFixed(4)} * (100% - ${thumbWidth}px))`
  const tier = ripple ? usable && !displayDefault ? rippleTier(efforts, displayIndex) : undefined
    : !claude || !usable || displayIndex === 0 ? undefined
    : apex ? 'apex' : displayIndex === efforts.length - 2 ? 'surge'
      : displayIndex > 1 ? 'pulse' : 'spark'
  // The visible name follows the same continuous travel as the knob. The
  // native input keeps one snapped aria-valuetext, not two spoken names.
  const valuePosition = Math.min(efforts.length - 1, Math.max(0, slider100 / step100))
  const valueFrom = Math.floor(valuePosition)
  const valueTo = Math.min(valueFrom + 1, efforts.length - 1)
  const valueProgress = valuePosition - valueFrom
  const valueLayer = (incoming: boolean): React.CSSProperties => ({
    opacity: incoming ? valueProgress : 1 - valueProgress,
    translate: `0 ${(incoming ? 1 - valueProgress : -valueProgress) * 4}px`,
    filter: `blur(${(incoming ? 1 - valueProgress : valueProgress) * 2}px)`,
  })
  const sliderTravel = Math.max(0, claudeTrackWidth - thumbWidth) * slider100 / 100
  const thumbStyle: React.CSSProperties = claude
    ? { '--claude-knob-x': `${sliderTravel}px` } as React.CSSProperties
    : { left: thumbPosition }

  return (
    <div className={`${css.panel}${claude ? ` ${css.claude}` : ''}${ripple ? ` ${css.ripple}` : ''}`} style={panelVars}
      data-effort-panel="true" data-session={sessionId} data-slider-style={sliderStyle}
      data-effort-visual-variant={visualCompact ? sliderStyle : undefined}
      data-effort-level={variantLevel >= 0 ? variantLevel : undefined}
      data-effort-stage={visualCompact ? variantStage : undefined}
      data-effort-tier={tier} data-apex={apex || undefined} data-empty={claude && !usable || undefined}
      data-default={displayDefault || undefined}
      data-dragging={dragging || undefined} data-keyboard={keyboardInput || undefined}>
      {!claude && <div className={css.glow} />}
      <div className={claude ? css.claudeCard : css.inner} data-effort-surface="true" data-effort-visual={visualCompact ? sliderStyle : undefined}>
        {claude ? (
          <>
            <div className={css.claudeHead}>
              <span className={css.claudeLabel} data-effort-label="true">{t.claudeLabel}</span>
               <span
                  className={css.claudeValue}
                  data-effort-value="true"
                data-error={writeError || undefined}
                  aria-label={writeError
                    ? t.writeFailed
                     : usable && displayDefault
                      ? t.defaultLabel
                      : usable && level !== undefined
                        ? displayName(level)
                        : '—'}
               >
                 {usable && !displayDefault && !writeError ? <>
                  <span className={css.claudeValueLayer} style={valueLayer(false)} aria-hidden="true">{displayName(efforts[valueFrom]!)}</span>
                  <span className={css.claudeValueLayer} style={valueLayer(true)} aria-hidden="true">{displayName(efforts[valueTo]!)}</span>
                </> : writeError ? t.writeFailed : '—'}
               </span>
                {hasDefaultChoice && <button
                 type="button"
                 className={css.claudeDefault}
                 aria-pressed={isDefaultChoice}
                  onClick={() => { void restoreProviderDefault() }}
               >{t.defaultLabel}</button>}
            </div>
            {showRemembered && rememberedLevel !== undefined && (
              <button
                type="button"
                className={css.claudeMemoryChip}
                data-effort-memory-suggestion="true"
                title={t.lastUsedTitle.replace('{level}', displayName(rememberedLevel))}
                onClick={applyRemembered}
              >
                {t.lastUsed.replace('{level}', displayName(rememberedLevel))}
              </button>
            )}
            <div className={css.claudeEnds} data-effort-ends="true" aria-hidden="true">
              <span>{t.faster}</span>
              <span>{t.stronger}</span>
            </div>
          </>
        ) : (
          <>
            <div className={css.head}>
              <div className={css.headLeft}>
                <span className={css.labelText}>Effort</span>
                {usable && writeError ? (
                  <span className={`${css.status} ${css.statusError}`}>{t.writeFailed}</span>
                ) : usable && level !== undefined ? (
                  <span
                    key={level.name}
                    className={`${css.status} ${css[`level${displayIndex}`] ?? ''} ${displayIndex === efforts.length - 1 ? css.statusGlow : ''}`}
                  >
                    {displayName(level)}
                  </span>
                ) : (
                  <span className={css.status}>—</span>
                )}
              </div>
              <div className={css.headActions}>
                <button
                  type="button"
                  className={`${css.help}${helpOpen ? ` ${css.helpExpanded}` : ''}`}
                  onClick={() => setHelpOpen((open) => !open)}
                  aria-label={t.help}
                  aria-expanded={helpOpen}
                  {...(helpOpen ? { 'aria-controls': 'effort-help-hint' } : {})}
                >
                  ?
                </button>
                <button type="button" className={css.close} onClick={onClose} aria-label={t.close}>
                  ×
                </button>
              </div>
            </div>
            {showRemembered && rememberedLevel !== undefined && (
              <button
                type="button"
                className={css.memoryChip}
                data-effort-memory-suggestion="true"
                title={t.lastUsedTitle.replace('{level}', displayName(rememberedLevel))}
                onClick={applyRemembered}
              >
                {t.lastUsed.replace('{level}', displayName(rememberedLevel))}
              </button>
            )}
            {helpOpen && (
              <div id="effort-help-hint" role="tooltip" className={css.helpHint}>
                {helpHintText}
              </div>
            )}
            <div className={css.levelLabels}>
              {efforts.map((entry, labelIndex) => (
                <span
                  key={entry.id}
                  className={`${css.levelLabel}${labelIndex === displayIndex ? ` ${css.levelLabelActive}` : ''}`}
                  style={{ left: levelPos(labelIndex) }}
                >
                  {labelIndex === 0 ? 'OFF' : labelIndex === efforts.length - 1 ? 'MAX' : displayName(entry)}
                </span>
              ))}
            </div>
          </>
        )}
        <div ref={claude ? claudeTrackRef : undefined} className={claude ? css.claudeTrack : css.trackWrapper} style={trackVars} data-effort-track="true">
          {claude ? <div className={css.claudeGroove} data-effort-groove="true" aria-hidden="true" /> : <div className={css.trackBg} />}
          {claude && <div className={css.trackFill} data-effort-fill="true" style={{ width: thumbPosition }} aria-hidden="true" />}
          {visualCompact && (
            <>
              <div className={css.variantFill} data-effort-variant-fill="true" style={{ width: variantFillWidth }} aria-hidden="true" />
              <div
                className={css.variantDecor}
                data-effort-variant-decor="true"
                style={{ '--effort-thumb-x': thumbPosition } as React.CSSProperties}
                aria-hidden="true"
              >
                {(sliderStyle === 'aurora' || sliderStyle === 'origami') && variantApex && (
                  <span key={`${sliderStyle}-${displayIndex}`} className={css.variantSweep} data-effort-variant="sweep" />
                )}
                {sliderStyle === 'coral' && usable && !displayDefault && !dragging && (
                  <span key={`coral-${displayIndex}`} className={css.variantWave} data-effort-variant="wave"><i /><i /></span>
                )}
                {sliderStyle === 'orbit' && <span className={css.variantOrbit} data-effort-variant="orbit"><i /></span>}
                {sliderStyle === 'ink' && usable && !displayDefault && (
                  <span className={css.variantInk} data-effort-variant="ink" />
                )}
                {sliderStyle === 'tide' && usable && !displayDefault && (
                  <span className={css.variantTide} data-effort-variant="tide"><i /><i /><i /></span>
                )}
              </div>
            </>
          )}
          <div className={css.dotsLayer} aria-hidden="true">
            {efforts.map((_, dotIndex) => (
              <span
                key={dotIndex}
                className={`${css.dot}${dotIndex === displayIndex ? ` ${css.dotActive}` : ''}`}
                style={{ left: levelPos(dotIndex) }}
              />
            ))}
          </div>
           {apex && <ClaudeMatrix />}
          {claude ? <div className={css.claudeKnob} data-effort-knob="true" style={thumbStyle} aria-hidden="true" /> : (
            <>
              {!visualCompact && !prefersReducedMotion && <FireCanvas slider01={slider01} usable={usable} style={fireStyle} />}
              {!visualCompact && <div className={`${css.pointLight}${dragging ? ` ${css.pointLightOn}` : ''}`} style={pointLightStyle} />}
            </>
          )}
            {ripple ? <RippleRange
              value={usable ? rawValue : 0} appliedIndex={usable ? rawIndex : -1} efforts={efforts}
             disabled={!usable}
             modelKey={`${current?.provider ?? ''}\0${current?.model ?? ''}\0${efforts.map((effort) => effort.id).join('\0')}`}
             label={t.slider} valueText={usable ? displayDefault ? t.defaultLabel : level === undefined ? undefined : displayName(level) : undefined}
             className={css.range!} onPreview={setRawValue} onCommit={writeEffort}
             onCancel={cancelRipplePreview}
             onHold={(held) => {
               draggingRef.current = held
               gestureModel.current = held && current !== null ? { provider: current.provider, model: current.model } : null
               setRippleHeld(held)
               setKeyboardInput(false)
             }}
              onDrag={setDragging} onKeyboard={setKeyboardInput}
           /> : <input
            type="range"
            min={0}
            max={100}
            step={1}
            value={usable ? rawValue : 0}
            disabled={!usable}
            aria-label={t.slider}
            // 读屏播报档位名而非裸数字；displayIndex 只按档位边界变化，
            // 属性值在拖动中不会逐帧刷新（避免读屏刷屏）。
             aria-valuetext={usable
               ? isDefaultChoice
                 ? t.defaultLabel
                 : level !== undefined ? displayName(level) : undefined
               : undefined}
            className={`${css.range}${dragging ? ` ${css.rangeGlow}` : ''}`}
            onInput={onInput}
            onPointerDown={() => {
              setKeyboardInput(false)
              gestureModel.current = current === null ? null : { provider: current.provider, model: current.model }
              draggingRef.current = true
            }}
             onPointerDownCapture={(event) => {
               pointerStartRef.current = { x: event.clientX, y: event.clientY }
               if (Number.isFinite(event.pointerId)) {
                 pointerIdRef.current = event.pointerId
                 if (typeof event.currentTarget.setPointerCapture === 'function') {
                   try { event.currentTarget.setPointerCapture(event.pointerId) } catch { /* browser may reject a stale pointer */ }
                 }
               }
             }}
            onPointerMove={(event) => {
              const start = pointerStartRef.current
              if (!draggingRef.current || dragging || start === null) return
              if (Math.hypot(event.clientX - start.x, event.clientY - start.y) >= 3) setDragging(true)
            }}
            onPointerUp={commit}
            onPointerCancel={commit}
            onBlur={commit}
             onKeyDown={(event) => {
               setKeyboardInput(false)
              if (!usable) return
              const nextIndex = event.key === 'Home' ? 0 : event.key === 'End' ? efforts.length - 1
                : ['ArrowRight', 'ArrowUp', 'PageUp'].includes(event.key) ? Math.min(displayIndex + 1, efforts.length - 1)
                : ['ArrowLeft', 'ArrowDown', 'PageDown'].includes(event.key) ? Math.max(displayIndex - 1, 0) : null
              if (nextIndex === null) return
              event.preventDefault()
              const next = nextIndex * step100
              setRawValue(next)
              writeEffort(next)
            }}
           />}
        </div>
        {!usable && (
          <div className={css.emptyOverlay}>
            {dirErrored ? (
              <>
                <div>{t.loadFailed}</div>
                <button type="button" className={css.retry} onClick={reload}>
                  {t.retry}
                </button>
              </>
            ) : dirLoading ? (
              t.loading
            ) : (
              <>
                <div>{t.unsupported}</div>
                {/* P3-1：方言配错与「不支持」的表现一样，在提示旁给出排查路径，
                    并指出 debugReport 可以看到宿主侧实际写了什么。 */}
                <div className={css.overlayHint}>{t.unsupportedHint}</div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

/** A separate component releases all GL resources when switching to Claude. */
function FireCanvas({ slider01, usable, style }: {
  slider01: number; usable: boolean; style: React.CSSProperties
}): ReactElement {
  const fireRef = useRef<HTMLCanvasElement | null>(null)
  useWebglFire(fireRef, () => slider01, () => usable)
  return <canvas ref={fireRef} className={css.fire} style={style} aria-hidden="true" />
}
