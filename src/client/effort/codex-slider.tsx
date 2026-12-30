/**
 * Codex-style reasoning slider.
 *
 * The surface, colours and motion follow the MIT-licensed effort picker in
 * xinxing1708/DSH-Codex-Style: a compact rounded card, a blue fill with a white
 * circular knob, and a blue-to-violet ribbon with drifting stars at maximum.
 * Persistence, catalog loading and default-restore semantics stay owned by
 * EffortPanel; this component only previews a level and asks to commit it.
 */
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  type ReactElement,
} from 'react'
import css from './codex.module.css'

/** One stop on the visual slider. `null` id is the provider-default choice. */
export interface CodexLevel {
  id: string | null
  name: string
}

/** Localized empty/error content rendered in the quiet track area. */
export interface CodexEmptyState {
  kind: 'loading' | 'failed' | 'unsupported'
  message: string
  hint?: string
  retryLabel?: string
  onRetry?: () => void
}

export interface CodexSliderLabels {
  slider: string
  reset: string
  chooseModel: string
  writeFailed: string
}

export interface CodexMemorySuggestion {
  label: string
  title: string
  onApply: () => void
}

export interface CodexSliderProps {
  levels: readonly CodexLevel[]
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
  memorySuggestion?: CodexMemorySuggestion
  labels: CodexSliderLabels
  emptyState?: CodexEmptyState
  /** Persist one level; resolves true only when the directory accepted it. */
  onCommit: (index: number, level: CodexLevel) => Promise<boolean>
  onReset: () => Promise<boolean>
  onSelectModel: () => void
  /** Let the owning panel retain its catalog while a pointer gesture is active. */
  onGestureStart?: () => void
  onGestureEnd?: () => void
}

const clampIndex = (index: number, count: number): number =>
  Math.max(0, Math.min(Math.max(0, count - 1), index))

/** Avoid division by zero and missing Rect implementations in DOM smoke tests. */
const pointerIndex = (
  event: PointerEvent<HTMLDivElement>,
  element: HTMLDivElement | null,
  count: number,
  fallback: number,
): number => {
  if (element === null || typeof element.getBoundingClientRect !== 'function') return fallback
  const box = element.getBoundingClientRect()
  if (!(box.width > 0)) return fallback
  const ratio = Math.max(0, Math.min(1, (event.clientX - box.left - 14) / Math.max(1, box.width - 28)))
  return Math.round(ratio * Math.max(0, count - 1))
}

export function CodexSlider(props: CodexSliderProps): ReactElement {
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
  const aliveRef = useRef(true)
  const sliderRef = useRef<HTMLDivElement | null>(null)
  const [dragging, setDragging] = useState(false)
  const [burst, setBurst] = useState(0)

  useEffect(() => {
    aliveRef.current = true
    return () => { aliveRef.current = false }
  }, [])

  // A model/catalog switch invalidates in-flight previews from the old model.
  useEffect(() => {
    if (draggingRef.current) onGestureEnd?.()
    draggingRef.current = false
    pointerRef.current = null
    targetRef.current = null
    setDragging(false)
    const next = clampIndex(appliedIndex, count)
    appliedRef.current = next
    if (previewRef.current !== next) {
      previewRef.current = next
      setPreview(next)
    }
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
      } else if (next !== previous) {
        targetRef.current = null
        previewRef.current = next
        setPreview(next)
      }
      return
    }
    if (previewRef.current !== next) {
      previewRef.current = next
      setPreview(next)
    }
  }, [safeApplied, contextKey])

  const movePreview = (next: number, allowBurst = true): number => {
    const clamped = clampIndex(next, count)
    if (clamped === previewRef.current) return clamped
    const previous = levels[clampIndex(previewRef.current, count)]
    const chosen = levels[clamped]
    if (allowBurst && chosen?.id === 'max' && previous?.id !== 'max') setBurst((value) => value + 1)
    previewRef.current = clamped
    setPreview(clamped)
    return clamped
  }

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
      console.warn('[effort-slider] codex effort write failed:', error)
    }
    if (!aliveRef.current || targetRef.current !== next) return
    if (ok) {
      if (appliedRef.current === next) {
        targetRef.current = null
        previewRef.current = next
        setPreview(next)
      }
      return
    }
    targetRef.current = null
    previewRef.current = appliedRef.current
    setPreview(appliedRef.current)
  }

  const handleReset = async (): Promise<void> => {
    if (disabled || resetIndex === null) return
    if (targetRef.current === null && appliedRef.current === resetIndex && previewRef.current === resetIndex) return
    targetRef.current = resetIndex
    movePreview(resetIndex, false)
    let ok = false
    try {
      ok = await onReset()
    } catch (error) {
      console.warn('[effort-slider] codex reset failed:', error)
    }
    if (!aliveRef.current || targetRef.current !== resetIndex) return
    if (ok) {
      if (appliedRef.current === resetIndex) targetRef.current = null
      return
    }
    targetRef.current = null
    previewRef.current = appliedRef.current
    setPreview(appliedRef.current)
  }

  const endPointer = (event: PointerEvent<HTMLDivElement>, cancelled: boolean): void => {
    if (pointerRef.current !== event.pointerId) return
    const element = event.currentTarget
    pointerRef.current = null
    draggingRef.current = false
    setDragging(false)
    onGestureEnd?.()
    try {
      if (typeof element.releasePointerCapture === 'function'
        && (typeof element.hasPointerCapture !== 'function' || element.hasPointerCapture(event.pointerId))) {
        element.releasePointerCapture(event.pointerId)
      }
    } catch {
      // Capture can already be gone when the window loses focus.
    }
    if (cancelled) {
      previewRef.current = appliedRef.current
      setPreview(appliedRef.current)
      return
    }
    const next = movePreview(pointerIndex(event, sliderRef.current, count, previewRef.current))
    void submit(next)
  }

  const onPointerDown = (event: PointerEvent<HTMLDivElement>): void => {
    if (disabled || event.button !== 0 || count === 0) return
    event.preventDefault()
    event.currentTarget.focus({ preventScroll: true })
    try { event.currentTarget.setPointerCapture(event.pointerId) } catch { /* jsdom / stale pointer */ }
    pointerRef.current = event.pointerId
    draggingRef.current = true
    setDragging(true)
    onGestureStart?.()
    movePreview(pointerIndex(event, sliderRef.current, count, previewRef.current))
  }

  const onPointerMove = (event: PointerEvent<HTMLDivElement>): void => {
    if (!draggingRef.current || pointerRef.current !== event.pointerId) return
    const element = event.currentTarget
    if (typeof element.hasPointerCapture === 'function' && !element.hasPointerCapture(event.pointerId)) return
    movePreview(pointerIndex(event, sliderRef.current, count, previewRef.current))
  }

  const onLostCapture = (event: PointerEvent<HTMLDivElement>): void => {
    if (pointerRef.current !== event.pointerId) return
    pointerRef.current = null
    draggingRef.current = false
    setDragging(false)
    onGestureEnd?.()
    previewRef.current = appliedRef.current
    setPreview(appliedRef.current)
  }

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>): void => {
    if (disabled) return
    let next: number | null = null
    if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = count - 1
    else if (['ArrowRight', 'ArrowUp', 'PageUp'].includes(event.key)) next = previewRef.current + 1
    else if (['ArrowLeft', 'ArrowDown', 'PageDown'].includes(event.key)) next = previewRef.current - 1
    if (next === null) return
    event.preventDefault()
    event.stopPropagation()
    const clamped = movePreview(next)
    void submit(clamped)
  }

  const ratio = count > 1 ? preview / (count - 1) : 0
  const level = levels[clampIndex(preview, count)]
  // In the reference, entering the `max` level triggers the burst. If a
  // catalog's top level has another id, it keeps the ordinary filled rail.
  const isMax = level?.id === 'max'
  const displayedTitle = writeError ? labels.writeFailed : disabled ? '—' : level?.name ?? '—'
  const stars = Array.from({ length: 18 }, (_, index) => ({
    left: `${8 + (index * 37) % 85}%`,
    top: `${22 + (index * 29) % 57}%`,
    width: `${1.2 + (index % 5) * 0.24}px`,
    height: `${1.2 + (index % 5) * 0.24}px`,
    '--dx': `${12 + index % 13}px`,
    '--dy': `${2 + index % 5}px`,
    '--pdur': `${2.6 + (index % 9) * 0.2}s`,
    '--pdelay': `${-(index % 6) * 0.7}s`,
  })) as CSSProperties[]
  const burstParticles = burst > 0 && isMax
    ? Array.from({ length: 12 }, (_, index) => ({
        '--bx': `${Math.cos(index * Math.PI / 6) * 27}px`,
        '--by': `${Math.sin(index * Math.PI / 6) * 27}px`,
      })) as CSSProperties[]
    : []

  return (
    <div className={css.card} data-effort-surface="true" data-effort-codex-card="true">
      <div
        className={css.codex}
        data-effort-codex="true"
        data-level={level?.id ?? 'default'}
        data-max={isMax || undefined}
        data-dragging={dragging || undefined}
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
          <strong className={css.title} data-effort-value="true" data-error={writeError || undefined}>{displayedTitle}</strong>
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
        <div
          ref={sliderRef}
          role="slider"
          tabIndex={disabled ? -1 : 0}
          className={css.slider}
          data-effort-slider="true"
          data-level={level?.id ?? 'default'}
          aria-label={labels.slider}
          aria-orientation="horizontal"
          aria-valuemin={0}
          aria-valuemax={Math.max(0, count - 1)}
          aria-valuenow={preview}
          aria-valuetext={level?.name ?? ''}
          aria-disabled={disabled}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={(event) => { endPointer(event, false) }}
          onPointerCancel={(event) => { endPointer(event, true) }}
          onLostPointerCapture={onLostCapture}
          onKeyDown={onKeyDown}
        >
          <div className={css.track} data-effort-codex-track="true" aria-hidden="true">
            <div className={css.fill} data-effort-fill="true" style={{ transform: `scaleX(${(0.061 + 0.939 * ratio).toFixed(4)})` }} />
            <div className={css.max} data-effort-codex-max="true" />
            <div className={css.stars} data-effort-stars="true">
              {stars.map((style, index) => <i key={index} style={style} />)}
            </div>
          </div>
          <div className={css.ticks} aria-hidden="true">
            {levels.map((entry, index) => (
              <span
                key={entry.id ?? 'default'}
                className={`${css.tick}${index <= preview ? ` ${css.tickOn}` : ''}`}
                style={{ left: `calc(14px + (100% - 28px) * ${(count > 1 ? index / (count - 1) : 0).toFixed(4)})` }}
              />
            ))}
          </div>
          <div className={css.thumbPosition} style={{ transform: `translateX(calc((100% - 28px) * ${ratio.toFixed(4)}))` }} aria-hidden="true">
            <span className={css.thumb} data-effort-knob="true" />
            {burstParticles.length > 0 && (
              <span key={burst} className={css.burst} data-effort-burst="true">
                {burstParticles.map((style, index) => <i key={index} style={style} />)}
              </span>
            )}
          </div>
        </div>
        <span className={css.srOnly} role="status" aria-live="polite">{writeError ? labels.writeFailed : ''}</span>
        {emptyState !== undefined && (
          <div className={css.empty} role={emptyState.kind === 'failed' ? 'alert' : 'status'}>
            <div>{emptyState.message}</div>
            {emptyState.kind === 'failed' && emptyState.onRetry !== undefined && (
              <button type="button" className={css.retry} onClick={emptyState.onRetry}>{emptyState.retryLabel}</button>
            )}
            {emptyState.hint !== undefined && <div className={css.emptyHint}>{emptyState.hint}</div>}
          </div>
        )}
      </div>
    </div>
  )
}
