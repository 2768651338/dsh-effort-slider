/**
 * Little Whale（小鲸鱼）reasoning slider.
 *
 * 参考图结构：小鲸鱼固定在轨道左端，系蝴蝶结的尾鳍与水滴固定在右端，中间是
 * 亮蓝浪花胶囊填充。指针在轨道上按下即可连续预览，松手吸附并提交一次；
 * 拖动进度通过 --whale-ratio 直接写 DOM，填充宽度与刻度同步，鲸鱼只做轻抬反馈。
 */
import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
  type ReactElement,
} from 'react'
import whaleHead from '../../../assets/whale/whale-head.webp?inline'
import whaleTail from '../../../assets/whale/whale-tail.webp?inline'
import whaleFill from '../../../assets/whale/whale-fill.webp?inline'
import css from './whale.module.css'

/** 轨道可拖动区间占舞台宽度的比例，与 CSS 中的填充左右端点保持一致。 */
const TRACK_START_FRACTION = 279 / 1188
const TRACK_END_FRACTION = 1049 / 1188

/** One stop on the visual slider. `null` id is the provider-default choice. */
export interface WhaleLevel {
  id: string | null
  name: string
}

/** Localized empty/error content rendered beneath the quiet track area. */
export interface WhaleEmptyState {
  kind: 'loading' | 'failed' | 'unsupported'
  message: string
  hint?: string
  retryLabel?: string
  onRetry?: () => void
}

export interface WhaleSliderLabels {
  slider: string
  reset: string
  chooseModel: string
  writeFailed: string
  hint: string
}

export interface WhaleMemorySuggestion {
  label: string
  title: string
  onApply: () => void
}

export interface WhaleSliderProps {
  levels: readonly WhaleLevel[]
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
  memorySuggestion?: WhaleMemorySuggestion
  labels: WhaleSliderLabels
  emptyState?: WhaleEmptyState
  /** Persist one level; resolves true only when the directory accepted it. */
  onCommit: (index: number, level: WhaleLevel) => Promise<boolean>
  onReset: () => Promise<boolean>
  onSelectModel: () => void
  /** Let the owning panel retain its catalog while a pointer gesture is active. */
  onGestureStart?: () => void
  onGestureEnd?: () => void
}

interface SliderBox {
  left: number
  width: number
}

const clampIndex = (index: number, count: number): number =>
  Math.max(0, Math.min(Math.max(0, count - 1), index))

const clamp01 = (value: number): number => Math.max(0, Math.min(1, value))

export function WhaleSlider(props: WhaleSliderProps): ReactElement {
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
  const draggingRef = useRef(false)
  const pointerRef = useRef<number | null>(null)
  const dragBoxRef = useRef<SliderBox | null>(null)
  const aliveRef = useRef(true)
  const gestureActiveRef = useRef(false)
  const sliderRef = useRef<HTMLDivElement | null>(null)
  const pointerFocusRef = useRef(false)
  const cancelRef = useRef<(animateBack: boolean) => void>(() => {})
  const [dragging, setDragging] = useState(false)
  const [keyboardFocus, setKeyboardFocus] = useState(false)
  const hintId = useId()

  const ratioOfIndex = (index: number): number =>
    count > 1 ? clampIndex(index, count) / (count - 1) : 0

  const applyRatio = (ratio: number, animate: boolean): void => {
    const slider = sliderRef.current
    if (slider === null) return
    slider.dataset.thumbAnim = animate ? 'true' : 'false'
    slider.style.setProperty('--whale-ratio', clamp01(ratio).toFixed(4))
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

  const movePreview = (next: number): number => {
    const clamped = clampIndex(next, count)
    if (clamped === previewRef.current) return clamped
    previewRef.current = clamped
    setPreview(clamped)
    return clamped
  }

  const cancelActive = (animateBack: boolean): void => {
    pointerRef.current = null
    dragBoxRef.current = null
    if (!draggingRef.current) {
      endGesture()
      return
    }
    draggingRef.current = false
    setDragging(false)
    previewRef.current = appliedRef.current
    setPreview(appliedRef.current)
    applyRatio(ratioOfIndex(appliedRef.current), animateBack)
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
      console.warn('[effort-slider] whale effort write failed:', error)
    }
    if (!aliveRef.current || targetRef.current !== next) return
    if (ok) {
      console.info('[effort-slider] whale level committed', { level: chosen.id ?? 'default', index: next })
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
      console.warn('[effort-slider] whale reset failed:', error)
    }
    if (!aliveRef.current || targetRef.current !== resetIndex) return
    if (ok) {
      console.info('[effort-slider] whale reset to default', { level: levels[resetIndex]?.id ?? 'default' })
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
    return { left: box.left, width: box.width }
  }

  const ratioFromPointer = (clientX: number): number => {
    const box = dragBoxRef.current
    if (box === null || !(box.width > 0)) return ratioOfIndex(previewRef.current)
    const start = box.left + box.width * TRACK_START_FRACTION
    const end = box.left + box.width * TRACK_END_FRACTION
    return clamp01((clientX - start) / Math.max(1, end - start))
  }

  const updateFromPointer = (clientX: number): void => {
    const ratio = ratioFromPointer(clientX)
    applyRatio(ratio, false)
    movePreview(Math.round(ratio * Math.max(0, count - 1)))
  }

  const onPointerDown = (event: PointerEvent<HTMLDivElement>): void => {
    if (disabled || event.button !== 0 || count === 0 || pointerRef.current !== null) return
    event.preventDefault()
    pointerFocusRef.current = true
    setKeyboardFocus(false)
    event.currentTarget.focus({ preventScroll: true })
    try { event.currentTarget.setPointerCapture(event.pointerId) } catch { /* jsdom / stale pointer */ }
    dragBoxRef.current = measureBox()
    pointerRef.current = event.pointerId
    draggingRef.current = true
    setDragging(true)
    beginGesture()
    updateFromPointer(event.clientX)
  }

  const onPointerMove = (event: PointerEvent<HTMLDivElement>): void => {
    if (pointerRef.current !== event.pointerId || !draggingRef.current) return
    const element = event.currentTarget
    if (typeof element.hasPointerCapture === 'function' && !element.hasPointerCapture(event.pointerId)) return
    updateFromPointer(event.clientX)
  }

  const endPointer = (event: PointerEvent<HTMLDivElement>, cancelled: boolean): void => {
    if (pointerRef.current !== event.pointerId) return
    pointerRef.current = null
    pointerFocusRef.current = false
    const element = event.currentTarget
    try {
      if (typeof element.releasePointerCapture === 'function'
        && (typeof element.hasPointerCapture !== 'function' || element.hasPointerCapture(event.pointerId))) {
        element.releasePointerCapture(event.pointerId)
      }
    } catch {
      // Capture can already be gone when the window loses focus.
    }
    const ratio = cancelled ? ratioOfIndex(previewRef.current) : ratioFromPointer(event.clientX)
    dragBoxRef.current = null
    draggingRef.current = false
    setDragging(false)
    if (cancelled) {
      previewRef.current = appliedRef.current
      setPreview(appliedRef.current)
      applyRatio(ratioOfIndex(appliedRef.current), true)
      endGesture()
      return
    }
    const next = clampIndex(Math.round(ratio * Math.max(0, count - 1)), count)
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
    if (draggingRef.current) cancelActive(true)
  }

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>): void => {
    if (disabled || draggingRef.current) return
    pointerFocusRef.current = false
    setKeyboardFocus(true)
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

  useEffect(() => {
    aliveRef.current = true
    applyRatio(ratioOfIndex(previewRef.current), false)
    return () => {
      aliveRef.current = false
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

  // A model/catalog switch invalidates in-flight previews and any active drag.
  useEffect(() => {
    cancelActive(false)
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
    if (draggingRef.current) return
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
  const displayedTitle = writeError ? labels.writeFailed : disabled ? '—' : level?.name ?? '—'

  return (
    <div
      className={css.card}
      data-effort-surface="true"
      data-effort-whale-card="true"
      onContextMenu={(event) => { if (!disabled) event.preventDefault() }}
    >
      <div
        className={css.whale}
        data-effort-whale="true"
        data-level={level?.id ?? 'default'}
        data-max={isMax || undefined}
        data-whale-state={dragging ? 'dragging' : 'idle'}
        data-dragging={dragging || undefined}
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
              data-effort-whale-label="true"
              style={{ left: `calc(${(TRACK_START_FRACTION * 100).toFixed(3)}% + ${ratioOfIndex(index).toFixed(4)} * ${((TRACK_END_FRACTION - TRACK_START_FRACTION) * 100).toFixed(3)}%)` }}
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
          data-effort-whale-slider="true"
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
          onFocus={() => { setKeyboardFocus(!pointerFocusRef.current) }}
          onBlur={onBlur}
          onDragStart={(event) => { event.preventDefault() }}
        >
          <div className={css.track} data-effort-whale-track="true" aria-hidden="true">
            <div className={css.fill} data-effort-fill="true">
              <span
                className={css.fillArt}
                data-effort-whale-fill="true"
                style={{ backgroundImage: `url(${whaleFill})` }}
              />
            </div>
          </div>
          <span className={css.headFloat} aria-hidden="true">
            <img className={css.head} data-effort-whale-head="true" src={whaleHead} alt="" draggable={false} />
          </span>
          <span
            className={css.tail}
            data-effort-whale-tail="true"
            style={{ backgroundImage: `url(${whaleTail})` }}
            aria-hidden="true"
          />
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
          <div id={hintId} className={css.hint} data-effort-whale-hint="true" data-active={dragging || undefined}>
            <span className={css.hintDot} />
            <span className={css.hintText}>{labels.hint}</span>
          </div>
        )}
      </div>
    </div>
  )
}
