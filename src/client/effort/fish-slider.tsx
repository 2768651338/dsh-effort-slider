/**
 * Big Fat Fish（大肥鱼）reasoning slider.
 *
 * 滑块直接由大肥鱼头像贴纸担任（带白边、蓝色外晕与右上角感叹标记）：普通点击/拖动
 * 与其它档位滑块一样实时预览、松手才提交；
 * 按住鱼钮不动超过阈值（或焦点在滑块上按住空格 / Enter）会进入「被拎起来」的
 * 状态——手掌抓住头顶、角色被拉起后像钟摆一样晃动，按住期间左右移动指针会直接
 * 带动它摆荡；松手回弹落回原位，**不提交也不修改档位**。
 *
 * 拖动相位直接写 CSS 变量（--fish-ratio 同时驱动鱼钮位移与填充宽度），不经过
 * React 状态、也不叠加过渡，保证鱼钮紧跟指针；只有取整后的档位变化才触发重渲染。
 */
import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  type ReactElement,
} from 'react'
import fishIdle from '../../../assets/fish/fish-idle.webp?inline'
import fishGrabbed from '../../../assets/fish/fish-grabbed-strip.webp?inline'
import fishSparks from '../../../assets/fish/fish-sparks.webp?inline'
import fishTail from '../../../assets/fish/fish-tail.webp?inline'
import css from './fish.module.css'

/** 长按触发「被拎起来」的阈值（毫秒），同时通过 --fish-hold-ms 驱动进度环。 */
export const FISH_HOLD_MS = 420
/** 松手回弹落地的动画时长（毫秒），与 CSS 的落地动画保持一致。 */
export const FISH_DROP_MS = 520
/** 大肥鱼头像贴纸的视觉尺寸（像素，含白边与外晕），也是两端行程的缩进基准。 */
export const FISH_KNOB_WIDTH = 84
export const FISH_KNOB_HEIGHT = 64
/** 判定「按在鱼贴纸上」的包围盒（比视觉贴纸略宽/略高，容错指针落点）。 */
const FISH_HIT_HALF_WIDTH = FISH_KNOB_WIDTH / 2 + 4
const FISH_HIT_HALF_HEIGHT = FISH_KNOB_HEIGHT / 2 + 6

/** One stop on the visual slider. `null` id is the provider-default choice. */
export interface FishLevel {
  id: string | null
  name: string
}

/** Localized empty/error content rendered beneath the quiet track area. */
export interface FishEmptyState {
  kind: 'loading' | 'failed' | 'unsupported'
  message: string
  hint?: string
  retryLabel?: string
  onRetry?: () => void
}

export interface FishSliderLabels {
  slider: string
  reset: string
  chooseModel: string
  writeFailed: string
  /** 静置提示：告诉用户长按鱼钮可以把它拎起来。 */
  holdHint: string
  /** 被拎起时的提示。 */
  holdActive: string
  /** 读屏播报：已进入被拎起状态。 */
  grabbed: string
  /** 读屏播报：鱼钮落回原位。 */
  released: string
}

export interface FishMemorySuggestion {
  label: string
  title: string
  onApply: () => void
}

export interface FishSliderProps {
  levels: readonly FishLevel[]
  /** Applied level index, kept in sync with the shared model directory. */
  appliedIndex: number
  /** Where the reset control returns; null when this model has no default target. */
  resetIndex: number | null
  /** Changes when the model or its effort catalog changes. */
  contextKey: string
  modelName: string
  disabled: boolean
  writeError?: boolean
  /** 仅在会话未显式设档且有有效记忆时出现的一键沿用建议。 */
  memorySuggestion?: FishMemorySuggestion
  labels: FishSliderLabels
  emptyState?: FishEmptyState
  /** Persist one level; resolves true only when the directory accepted it. */
  onCommit: (index: number, level: FishLevel) => Promise<boolean>
  onReset: () => Promise<boolean>
  onSelectModel: () => void
  /** Let the owning panel retain its catalog while a pointer gesture is active. */
  onGestureStart?: () => void
  onGestureEnd?: () => void
}

type InteractionMode = 'idle' | 'pressing' | 'dragging' | 'grabbed'

interface PressState {
  pointerId: number
  startX: number
  startY: number
  grabOffset: number
  startedAt: number
  pointerType: string
}

interface SliderBox {
  left: number
  top: number
  width: number
  height: number
}

const clampIndex = (index: number, count: number): number =>
  Math.max(0, Math.min(Math.max(0, count - 1), index))

const clamp01 = (value: number): number => Math.max(0, Math.min(1, value))

const isGrabKey = (key: string): boolean => key === ' ' || key === 'Spacebar' || key === 'Enter'

export function FishSlider(props: FishSliderProps): ReactElement {
  const {
    levels, appliedIndex, resetIndex, contextKey, modelName, disabled, writeError, memorySuggestion, labels, emptyState,
    onCommit, onReset, onSelectModel, onGestureStart, onGestureEnd,
  } = props
  const count = levels.length
  const safeApplied = clampIndex(appliedIndex, count)

  const [preview, setPreview] = useState(safeApplied)
  const previewRef = useRef(safeApplied)
  const appliedRef = useRef(safeApplied)
  const targetRef = useRef<number | null>(null)
  const modeRef = useRef<InteractionMode>('idle')
  const pointerRef = useRef<number | null>(null)
  const pressRef = useRef<PressState | null>(null)
  const dragBoxRef = useRef<SliderBox | null>(null)
  const holdTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const dropTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const aliveRef = useRef(true)
  const gestureActiveRef = useRef(false)
  const grabHeldAtRef = useRef(0)
  const keyGrabRef = useRef(false)
  const sliderRef = useRef<HTMLDivElement | null>(null)
  const tiltRef = useRef<HTMLSpanElement | null>(null)
  const cancelRef = useRef<(allowDrop: boolean) => void>(() => {})
  const pointerFocusRef = useRef(false)
  const [dragging, setDragging] = useState(false)
  const [pressing, setPressing] = useState(false)
  const [grabbed, setGrabbed] = useState(false)
  const [dropping, setDropping] = useState(false)
  const [keyboardFocus, setKeyboardFocus] = useState(false)
  const hintId = useId()

  const ratioOfIndex = (index: number): number =>
    count > 1 ? clampIndex(index, count) / (count - 1) : 0

  const applyRatio = (ratio: number, animate: boolean): void => {
    const slider = sliderRef.current
    if (slider === null) return
    slider.dataset.thumbAnim = animate ? 'true' : 'false'
    slider.style.setProperty('--fish-ratio', clamp01(ratio).toFixed(4))
  }

  const clearHoldTimer = (): void => {
    if (holdTimerRef.current !== null) {
      clearTimeout(holdTimerRef.current)
      holdTimerRef.current = null
    }
  }

  const clearDropTimer = (): void => {
    if (dropTimerRef.current !== null) {
      clearTimeout(dropTimerRef.current)
      dropTimerRef.current = null
    }
  }

  const beginGesture = (): void => {
    if (gestureActiveRef.current) return
    gestureActiveRef.current = true
    onGestureStart?.()
  }

  const endGesture = (): void => {
    if (!gestureActiveRef.current) return
    gestureActiveRef.current = false
    onGestureEnd?.()
  }

  const resetTilt = (): void => {
    const tilt = tiltRef.current
    if (tilt === null) return
    tilt.style.setProperty('--grab-x', '0px')
    tilt.style.setProperty('--grab-tilt', '0deg')
  }

  const movePreview = (next: number): number => {
    const clamped = clampIndex(next, count)
    if (clamped === previewRef.current) return clamped
    previewRef.current = clamped
    setPreview(clamped)
    return clamped
  }

  const currentLevelId = (): string =>
    levels[clampIndex(previewRef.current, count)]?.id ?? 'default'

  const enterGrab = (source: 'pointer' | 'keyboard', startedAt: number): void => {
    if (!aliveRef.current || disabled) return
    clearHoldTimer()
    clearDropTimer()
    modeRef.current = 'grabbed'
    grabHeldAtRef.current = performance.now()
    resetTilt()
    setPressing(false)
    setDropping(false)
    setGrabbed(true)
    console.info(`[effort-slider] fish knob grabbed via ${source}`, {
      level: currentLevelId(),
      holdMs: Math.max(0, Math.round(grabHeldAtRef.current - startedAt)),
    })
  }

  const releaseGrab = (allowDrop: boolean): void => {
    if (modeRef.current !== 'grabbed') return
    const heldMs = Math.max(0, Math.round(performance.now() - grabHeldAtRef.current))
    modeRef.current = 'idle'
    keyGrabRef.current = false
    resetTilt()
    setGrabbed(false)
    if (targetRef.current === null && previewRef.current !== appliedRef.current) {
      previewRef.current = appliedRef.current
      setPreview(appliedRef.current)
    }
    applyRatio(ratioOfIndex(previewRef.current), true)
    if (allowDrop && aliveRef.current && !disabled) {
      clearDropTimer()
      setDropping(true)
      dropTimerRef.current = setTimeout(() => {
        dropTimerRef.current = null
        if (aliveRef.current) setDropping(false)
      }, FISH_DROP_MS)
    }
    console.info('[effort-slider] fish knob released', {
      level: currentLevelId(),
      heldMs,
    })
  }

  const cancelActive = (allowDrop: boolean): void => {
    clearHoldTimer()
    const mode = modeRef.current
    pointerRef.current = null
    pressRef.current = null
    keyGrabRef.current = false
    dragBoxRef.current = null
    if (mode === 'idle') {
      setPressing(false)
      setDragging(false)
      endGesture()
      return
    }
    if (mode === 'grabbed') {
      releaseGrab(allowDrop)
      endGesture()
      return
    }
    modeRef.current = 'idle'
    setPressing(false)
    setDragging(false)
    clearDropTimer()
    setDropping(false)
    previewRef.current = appliedRef.current
    setPreview(appliedRef.current)
    applyRatio(ratioOfIndex(appliedRef.current), true)
    endGesture()
  }
  cancelRef.current = cancelActive

  const submit = async (next: number): Promise<void> => {
    if (disabled) return
    const target = targetRef.current
    if (target === next || (target === null && appliedRef.current === next)) return
    const chosen = levels[next]
    if (chosen === undefined) return
    targetRef.current = next
    let ok = false
    try {
      ok = await onCommit(next, chosen)
    } catch (error) {
      console.warn('[effort-slider] fish effort write failed:', error)
    }
    if (!aliveRef.current || targetRef.current !== next) return
    if (ok) {
      if (appliedRef.current === next) {
        targetRef.current = null
        previewRef.current = next
        setPreview(next)
        applyRatio(ratioOfIndex(next), true)
      }
      return
    }
    targetRef.current = null
    previewRef.current = appliedRef.current
    setPreview(appliedRef.current)
    applyRatio(ratioOfIndex(appliedRef.current), true)
  }

  const handleReset = async (): Promise<void> => {
    if (disabled || resetIndex === null) return
    if (targetRef.current === null && appliedRef.current === resetIndex && previewRef.current === resetIndex) return
    targetRef.current = resetIndex
    const snapped = movePreview(resetIndex)
    applyRatio(ratioOfIndex(snapped), true)
    let ok = false
    try {
      ok = await onReset()
    } catch (error) {
      console.warn('[effort-slider] fish reset failed:', error)
    }
    if (!aliveRef.current || targetRef.current !== resetIndex) return
    if (ok) {
      if (appliedRef.current === resetIndex) {
        targetRef.current = null
        previewRef.current = resetIndex
        setPreview(resetIndex)
        applyRatio(ratioOfIndex(resetIndex), true)
      }
      return
    }
    targetRef.current = null
    previewRef.current = appliedRef.current
    setPreview(appliedRef.current)
    applyRatio(ratioOfIndex(appliedRef.current), true)
  }

  const measureBox = (): SliderBox | null => {
    const element = sliderRef.current
    if (element === null || typeof element.getBoundingClientRect !== 'function') return null
    const box = element.getBoundingClientRect()
    return { left: box.left, top: box.top, width: box.width, height: box.height }
  }

  const updateFromPointer = (clientX: number, offset: number): void => {
    const box = dragBoxRef.current
    if (box === null || !(box.width > 0)) return
    const travel = Math.max(1, box.width - FISH_KNOB_WIDTH)
    const ratio = clamp01((clientX - offset - box.left - FISH_KNOB_WIDTH / 2) / travel)
    applyRatio(ratio, false)
    movePreview(Math.round(ratio * Math.max(0, count - 1)))
  }

  const indexFromPointer = (clientX: number, offset: number, fallback: number): number => {
    const box = dragBoxRef.current
    if (box === null || !(box.width > 0)) return fallback
    const travel = Math.max(1, box.width - FISH_KNOB_WIDTH)
    const ratio = clamp01((clientX - offset - box.left - FISH_KNOB_WIDTH / 2) / travel)
    return Math.round(ratio * Math.max(0, count - 1))
  }

  const updateTilt = (clientX: number): void => {
    const press = pressRef.current
    const tilt = tiltRef.current
    if (press === null || tilt === null) return
    const dx = clientX - press.startX
    const shift = Math.max(-12, Math.min(12, dx))
    const degrees = Math.max(-16, Math.min(16, dx * 0.8))
    tilt.style.setProperty('--grab-x', `${shift.toFixed(1)}px`)
    tilt.style.setProperty('--grab-tilt', `${degrees.toFixed(1)}deg`)
  }

  const onPointerDown = (event: PointerEvent<HTMLDivElement>): void => {
    if (disabled || event.button !== 0 || count === 0 || pointerRef.current !== null) return
    event.preventDefault()
    pointerFocusRef.current = true
    setKeyboardFocus(false)
    event.currentTarget.focus({ preventScroll: true })
    try { event.currentTarget.setPointerCapture(event.pointerId) } catch { /* jsdom / stale pointer */ }
    clearDropTimer()
    setDropping(false)
    const box = measureBox()
    dragBoxRef.current = box
    const ratio = ratioOfIndex(previewRef.current)
    const travel = box !== null ? Math.max(0, box.width - FISH_KNOB_WIDTH) : 0
    const centerX = box !== null ? box.left + FISH_KNOB_WIDTH / 2 + travel * ratio : FISH_KNOB_WIDTH / 2
    const centerY = box !== null ? box.top + box.height / 2 : 0
    const onKnob = Math.abs(event.clientX - centerX) <= FISH_HIT_HALF_WIDTH
      && Math.abs(event.clientY - centerY) <= FISH_HIT_HALF_HEIGHT
    pointerRef.current = event.pointerId
    pressRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      grabOffset: onKnob ? event.clientX - centerX : 0,
      startedAt: performance.now(),
      pointerType: event.pointerType ?? 'mouse',
    }
    beginGesture()
    if (onKnob) {
      modeRef.current = 'pressing'
      setPressing(true)
      clearHoldTimer()
      holdTimerRef.current = setTimeout(() => {
        holdTimerRef.current = null
        if (!aliveRef.current || modeRef.current !== 'pressing') return
        const press = pressRef.current
        if (press === null) return
        enterGrab('pointer', press.startedAt)
      }, FISH_HOLD_MS)
      return
    }
    modeRef.current = 'dragging'
    setDragging(true)
    updateFromPointer(event.clientX, 0)
  }

  const onPointerMove = (event: PointerEvent<HTMLDivElement>): void => {
    if (pointerRef.current !== event.pointerId) return
    const element = event.currentTarget
    if (typeof element.hasPointerCapture === 'function' && !element.hasPointerCapture(event.pointerId)) return
    const mode = modeRef.current
    if (mode === 'grabbed') {
      updateTilt(event.clientX)
      return
    }
    const press = pressRef.current
    if (press === null) return
    if (mode === 'pressing') {
      const slop = press.pointerType === 'touch' ? 9 : 6
      if (Math.hypot(event.clientX - press.startX, event.clientY - press.startY) < slop) return
      clearHoldTimer()
      setPressing(false)
      modeRef.current = 'dragging'
      setDragging(true)
    }
    if (modeRef.current === 'dragging') updateFromPointer(event.clientX, press.grabOffset)
  }

  const endPointer = (event: PointerEvent<HTMLDivElement>, cancelled: boolean): void => {
    if (pointerRef.current !== event.pointerId) return
    const mode = modeRef.current
    const press = pressRef.current
    pointerRef.current = null
    pressRef.current = null
    const element = event.currentTarget
    pointerFocusRef.current = false
    try {
      if (typeof element.releasePointerCapture === 'function'
        && (typeof element.hasPointerCapture !== 'function' || element.hasPointerCapture(event.pointerId))) {
        element.releasePointerCapture(event.pointerId)
      }
    } catch {
      // Capture can already be gone when the window loses focus.
    }
    if (mode === 'grabbed') {
      releaseGrab(!cancelled)
      endGesture()
      return
    }
    clearHoldTimer()
    clearDropTimer()
    dragBoxRef.current = null
    if (mode === 'pressing') {
      modeRef.current = 'idle'
      setPressing(false)
      endGesture()
      return
    }
    modeRef.current = 'idle'
    setDragging(false)
    if (cancelled) {
      previewRef.current = appliedRef.current
      setPreview(appliedRef.current)
      applyRatio(ratioOfIndex(appliedRef.current), true)
      endGesture()
      return
    }
    const next = indexFromPointer(event.clientX, press?.grabOffset ?? 0, previewRef.current)
    movePreview(next)
    applyRatio(ratioOfIndex(next), true)
    endGesture()
    void submit(next)
  }

  const onLostPointerCapture = (event: PointerEvent<HTMLDivElement>): void => {
    if (pointerRef.current !== event.pointerId) return
    cancelActive(false)
  }

  const onBlur = (): void => {
    setKeyboardFocus(false)
    if (modeRef.current !== 'idle' || keyGrabRef.current) cancelActive(true)
  }

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>): void => {
    if (disabled) return
    pointerFocusRef.current = false
    setKeyboardFocus(true)
    if (isGrabKey(event.key)) {
      event.preventDefault()
      event.stopPropagation()
      if (event.repeat || keyGrabRef.current || modeRef.current === 'grabbed') return
      keyGrabRef.current = true
      clearDropTimer()
      setDropping(false)
      enterGrab('keyboard', performance.now())
      return
    }
    if (event.key === 'Escape' && modeRef.current === 'grabbed') {
      event.preventDefault()
      event.stopPropagation()
      keyGrabRef.current = false
      releaseGrab(true)
      return
    }
    if (modeRef.current === 'grabbed') return
    let next: number | null = null
    if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = count - 1
    else if (['ArrowRight', 'ArrowUp', 'PageUp'].includes(event.key)) next = previewRef.current + 1
    else if (['ArrowLeft', 'ArrowDown', 'PageDown'].includes(event.key)) next = previewRef.current - 1
    if (next === null) return
    event.preventDefault()
    event.stopPropagation()
    const snapped = movePreview(next)
    applyRatio(ratioOfIndex(snapped), true)
    void submit(snapped)
  }

  const onKeyUp = (event: KeyboardEvent<HTMLDivElement>): void => {
    if (!isGrabKey(event.key) || !keyGrabRef.current) return
    event.preventDefault()
    event.stopPropagation()
    keyGrabRef.current = false
    releaseGrab(true)
  }

  useEffect(() => {
    aliveRef.current = true
    applyRatio(ratioOfIndex(previewRef.current), false)
    return () => {
      aliveRef.current = false
      clearHoldTimer()
      clearDropTimer()
      if (gestureActiveRef.current) {
        gestureActiveRef.current = false
        onGestureEnd?.()
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const onWindowBlur = (): void => { cancelRef.current(false) }
    const onVisibility = (): void => {
      if (document.visibilityState === 'hidden') cancelRef.current(false)
    }
    window.addEventListener('blur', onWindowBlur)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      window.removeEventListener('blur', onWindowBlur)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  useEffect(() => {
    if (disabled) cancelRef.current(false)
  }, [disabled])

  // A model/catalog switch invalidates in-flight previews and any held fish.
  useEffect(() => {
    cancelActive(false)
    clearDropTimer()
    setDropping(false)
    const next = clampIndex(appliedIndex, count)
    appliedRef.current = next
    targetRef.current = null
    if (previewRef.current !== next) {
      previewRef.current = next
      setPreview(next)
    }
    applyRatio(ratioOfIndex(next), false)
    // appliedIndex/count are intentionally read from the first render of the new context.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [contextKey])

  // Follow the shared directory. A pending internal commit keeps its optimistic
  // preview until the applied value echoes back, or a different external value wins.
  useEffect(() => {
    const next = safeApplied
    const previous = appliedRef.current
    appliedRef.current = next
    if (modeRef.current !== 'idle') return
    const target = targetRef.current
    if (target !== null) {
      if (next === target) {
        targetRef.current = null
        previewRef.current = next
        setPreview(next)
        applyRatio(ratioOfIndex(next), true)
      } else if (next !== previous) {
        targetRef.current = null
        previewRef.current = next
        setPreview(next)
        applyRatio(ratioOfIndex(next), true)
      }
      return
    }
    if (previewRef.current !== next) {
      previewRef.current = next
      setPreview(next)
      applyRatio(ratioOfIndex(next), true)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [safeApplied, contextKey, count])

  const level = levels[clampIndex(preview, count)]
  const isMax = level?.id === 'max'
  const state = grabbed ? 'grabbed' : dropping ? 'dropping' : pressing ? 'pressing' : dragging ? 'dragging' : 'idle'
  const displayedTitle = writeError ? labels.writeFailed : disabled ? '—' : level?.name ?? '—'
  const rootVars = {
    '--fish-hold-ms': `${FISH_HOLD_MS}ms`,
    '--fish-drop-ms': `${FISH_DROP_MS}ms`,
  } as CSSProperties

  return (
    <div
      className={css.card}
      data-effort-surface="true"
      data-effort-fish-card="true"
      style={rootVars}
      onContextMenu={(event) => { if (!disabled) event.preventDefault() }}
    >
      <div
        className={css.fish}
        data-effort-fish="true"
        data-level={level?.id ?? 'default'}
        data-max={isMax || undefined}
        data-fish-state={state}
        data-dragging={dragging || undefined}
        data-grabbed={grabbed || undefined}
        data-disabled={disabled || undefined}
        data-active={!disabled && preview > 0 ? 'true' : undefined}
      >
        <button
          type="button"
          className={css.reset}
          disabled={disabled || resetIndex === null}
          onClick={() => { void handleReset() }}
          title={labels.reset}
          aria-label={labels.reset}
        >
          <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M13.2 8a5.2 5.2 0 1 1-1.6-3.7M13.4 2.7v2.9h-2.9" />
          </svg>
        </button>
        <div className={css.heading}>
          <div className={css.titleRow}>
            <span className={css.kicker}>Effort</span>
            <strong className={css.title} data-effort-value="true" data-error={writeError || undefined}>{displayedTitle}</strong>
          </div>
          <div className={css.subRow}>
            {modelName.length > 0 && (
              <button
                type="button"
                className={css.model}
                disabled={disabled}
                onClick={onSelectModel}
                title={labels.chooseModel}
                aria-label={`${labels.chooseModel}: ${modelName}`}
              >
                <span className={css.modelName}>{modelName}</span>
                <svg viewBox="0 0 12 12" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4.5 2.7 7.8 6 4.5 9.3" />
                </svg>
              </button>
            )}
            {memorySuggestion !== undefined && (
              <button
                type="button"
                className={css.memoryChip}
                data-effort-memory-suggestion="true"
                title={memorySuggestion.title}
                onClick={memorySuggestion.onApply}
              >
                {memorySuggestion.label}
              </button>
            )}
          </div>
        </div>
        <div className={css.labels} aria-hidden="true">
          {levels.map((entry, index) => entry.id === null ? null : (
            <span
              key={entry.id}
              className={`${css.label}${index === preview ? ` ${css.labelOn}` : ''}`}
              data-effort-fish-label="true"
              style={{ left: `calc(${FISH_KNOB_WIDTH / 2}px + ${ratioOfIndex(index).toFixed(4)} * (100% - ${FISH_KNOB_WIDTH}px))` }}
            >
              {entry.id === 'off' ? 'OFF' : entry.id === 'max' ? 'MAX' : entry.name}
            </span>
          ))}
        </div>
        <div
          ref={sliderRef}
          role="slider"
          tabIndex={disabled ? -1 : 0}
          className={css.slider}
          data-effort-slider="true"
          data-effort-fish-slider="true"
          aria-label={labels.slider}
          aria-orientation="horizontal"
          aria-valuemin={0}
          aria-valuemax={Math.max(0, count - 1)}
          aria-valuenow={preview}
          aria-valuetext={level?.name ?? ''}
          aria-disabled={disabled}
          aria-describedby={emptyState === undefined ? hintId : undefined}
          data-keyboard-focus={keyboardFocus || undefined}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={(event) => { endPointer(event, false) }}
          onPointerCancel={(event) => { endPointer(event, true) }}
          onLostPointerCapture={onLostPointerCapture}
          onKeyDown={onKeyDown}
          onKeyUp={onKeyUp}
          onFocus={() => { setKeyboardFocus(!pointerFocusRef.current) }}
          onBlur={onBlur}
          onDragStart={(event) => { event.preventDefault() }}
        >
          <div className={css.track} data-effort-fish-track="true" aria-hidden="true">
            <div className={css.fill} data-effort-fill="true">
              <span
                className={css.watermark}
                data-effort-fish-tail="true"
                style={{ backgroundImage: `url(${fishTail})` }}
              />
              <span className={css.bubbles} data-effort-fish-bubbles="true">
                <i data-effort-fish-bubble="true" />
                <i data-effort-fish-bubble="true" />
                <i data-effort-fish-bubble="true" />
              </span>
            </div>
          </div>
          <div className={css.thumbPosition} aria-hidden="true">
            <div className={css.knob} data-effort-knob="true">
              <svg className={css.holdRing} viewBox="0 0 96 76">
                <rect className={css.holdTrack} x="4" y="4" width="88" height="68" rx="34" />
                <rect className={css.holdArc} x="4" y="4" width="88" height="68" rx="34" pathLength="100" />
              </svg>
              <span ref={tiltRef} className={css.tilt} data-effort-fish-tilt="true">
                <span className={css.rig} data-effort-fish-rig="true">
                  <span className={css.swing}>
                    <img className={css.fishImg} src={fishIdle} alt="" draggable={false} />
                  </span>
                  <span
                    className={css.sparks}
                    data-effort-fish-sparks="true"
                    style={{ backgroundImage: `url(${fishSparks})` }}
                  />
                </span>
                <span className={css.popWrap} data-effort-fish-pop="true" aria-hidden="true">
                  <span className={css.popSwing}>
                    <span className={css.grabPop} data-effort-fish-strip="true" style={{ backgroundImage: `url(${fishGrabbed})` }} />
                  </span>
                </span>
              </span>
            </div>
          </div>
        </div>
        {emptyState !== undefined ? (
          <div className={css.empty} role={emptyState.kind === 'failed' ? 'alert' : 'status'}>
            <div>{emptyState.message}</div>
            {emptyState.kind === 'failed' && emptyState.onRetry !== undefined && (
              <button type="button" className={css.retry} onClick={emptyState.onRetry}>{emptyState.retryLabel}</button>
            )}
            {emptyState.hint !== undefined && <div className={css.emptyHint}>{emptyState.hint}</div>}
          </div>
        ) : (
          <div id={hintId} className={css.hint} data-effort-fish-hint="true" data-active={(grabbed || pressing) || undefined}>
            <span className={css.hintDot} />
            <span className={css.hintText}>{grabbed ? labels.holdActive : labels.holdHint}</span>
          </div>
        )}
        <span className={css.srOnly} role="status" aria-live="polite" data-effort-fish-status="true">
          {grabbed ? labels.grabbed : dropping ? labels.released : writeError ? labels.writeFailed : ''}
        </span>
      </div>
    </div>
  )
}
