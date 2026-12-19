/** Pointer controller for the high-fidelity style. The existing range stays native in other styles. */
import { useEffect, useRef, type ReactElement } from 'react'
import { createRippleFx, rippleTier } from './ripple-fx.ts'
import type { EffortLevel } from './directory.ts'

interface RippleRangeProps {
  value: number
  /** Index projected by the model directory; -1 means use the provider default. */
  appliedIndex: number
  efforts: readonly EffortLevel[]
  disabled: boolean
  modelKey: string
  label: string
  valueText: string | undefined
  className: string
  onPreview(value: number): void
  onCommit(value: number): void | Promise<boolean>
  onCancel(): void
  onHold(held: boolean): void
  onDrag(dragging: boolean): void
  onKeyboard(active: boolean): void
}

const KNOB_WIDTH = 16
const DRAG_THRESHOLD = 3
const DETENT = 0.8

/** A native accessible range with one pointer owner and commit-only tier feedback. */
export function RippleRange(props: RippleRangeProps): ReactElement {
  const inputRef = useRef<HTMLInputElement | null>(null)
  const fxHostRef = useRef<HTMLDivElement | null>(null)
  const fxRef = useRef<ReturnType<typeof createRippleFx> | null>(null)
  const latest = useRef(props)
  latest.current = props
  const committedIndex = useRef(props.appliedIndex)
  const commitSequence = useRef(0)
  const gesture = useRef<{
    id: number; startX: number; startY: number; raw: number; from: number;
    modelKey: string; dragging: boolean; left: number; span: number; scale: number
  } | null>(null)
  const frame = useRef(0)
  const pendingX = useRef<number | null>(null)
  const stopRelease = useRef<(() => void) | null>(null)

  useEffect(() => {
    if (gesture.current !== null) return
    committedIndex.current = props.appliedIndex
    commitSequence.current += 1
  }, [props.appliedIndex, props.modelKey])

  const previewAt = (clientX: number): void => {
    const held = gesture.current
    const current = latest.current
    if (held === null || held.modelKey !== current.modelKey) return
    const x = Math.max(0, Math.min(held.span, (clientX - held.left) / held.scale - KNOB_WIDTH / 2))
    held.raw = held.span > 0 ? x / held.span * 100 : 0
    const stops = current.efforts.length - 1
    if (stops < 1) { current.onPreview(0); return }
    const position = held.raw / 100 * stops
    const index = Math.min(stops, Math.floor(position))
    const t = position - index
    // Detents alter only visual travel. Hit testing always uses held.raw.
    const damped = index + t - DETENT * Math.sin(2 * Math.PI * t) / (2 * Math.PI)
    current.onPreview(damped / stops * 100)
  }

  const cancelFrame = (): void => {
    if (frame.current !== 0) cancelAnimationFrame(frame.current)
    frame.current = 0
    pendingX.current = null
  }

  const play = (index: number): void => {
    const current = latest.current
    const input = inputRef.current
    if (input === null) return
    const width = input.clientWidth || input.getBoundingClientRect().width
    const center = KNOB_WIDTH / 2 + Math.max(0, width - KNOB_WIDTH) * index / Math.max(1, current.efforts.length - 1)
    fxRef.current?.play(rippleTier(current.efforts, index), center)
  }

  /** Roll back a rejected preview to the applied rung; the same rung remains keyboard/pointer-retryable. */
  const commit = (index: number, value: number, previousIndex: number, modelKey: string): void => {
    const sequence = ++commitSequence.current
    committedIndex.current = index
    const rollback = (): void => {
      if (sequence !== commitSequence.current || latest.current.modelKey !== modelKey) return
      committedIndex.current = previousIndex
      const stops = Math.max(1, latest.current.efforts.length - 1)
      latest.current.onPreview(previousIndex * 100 / stops)
      fxRef.current?.clear()
    }
    try {
      void Promise.resolve(latest.current.onCommit(value)).then((saved) => {
        if (saved === false) rollback()
      }, rollback)
    } catch {
      rollback()
    }
  }

  const finish = (event?: { pointerId: number; clientX: number; type: string }): void => {
    const held = gesture.current
    if (held === null || (event !== undefined && event.pointerId !== held.id)) return
    const canceled = event?.type === 'pointercancel'
    if (!canceled && event !== undefined && Number.isFinite(event.clientX)) previewAt(event.clientX)
    else if (!canceled && pendingX.current !== null) previewAt(pendingX.current)
    // Clear ownership BEFORE releasePointerCapture: lostpointercapture can fire synchronously.
    gesture.current = null
    cancelFrame()
    stopRelease.current?.()
    stopRelease.current = null
    const input = inputRef.current
    try {
      if (input?.hasPointerCapture?.(held.id)) input.releasePointerCapture(held.id)
    } catch { /* already released by the browser */ }
    const current = latest.current
    current.onHold(false)
    current.onDrag(false)
    if (current.disabled || held.modelKey !== current.modelKey) {
      current.onCancel()
      return
    }
    if (canceled) {
      current.onCancel()
      return
    }
    const index = Math.round(held.raw / 100 * Math.max(0, current.efforts.length - 1))
    const value = index * 100 / Math.max(1, current.efforts.length - 1)
    current.onPreview(value)
    if (index !== held.from) {
      commit(index, value, held.from, held.modelKey)
      if (event?.type !== 'pointercancel') play(index)
    }
  }

  useEffect(() => {
    const fx = createRippleFx()
    fxRef.current = fx
    fxHostRef.current?.appendChild(fx.el)
    const input = inputRef.current
    return () => {
      fxRef.current = null
      fx.dispose()
      fx.el.remove()
      cancelFrame()
      stopRelease.current?.()
      stopRelease.current = null
      const held = gesture.current
      gesture.current = null
      if (held !== null) {
        latest.current.onHold(false)
        latest.current.onDrag(false)
        latest.current.onKeyboard(false)
      }
      try {
        if (held !== null && input?.hasPointerCapture?.(held.id)) input.releasePointerCapture(held.id)
      } catch { /* unmounted input already lost capture */ }
    }
  }, [])

  useEffect(() => {
    const held = gesture.current
    if (held === null || (!props.disabled && held.modelKey === props.modelKey)) return
    // A model/catalog change cancels the gesture rather than selecting on its stale ladder.
    gesture.current = null
    commitSequence.current += 1
    committedIndex.current = props.appliedIndex
    cancelFrame()
    stopRelease.current?.()
    stopRelease.current = null
    try {
      if (inputRef.current?.hasPointerCapture?.(held.id)) inputRef.current.releasePointerCapture(held.id)
    } catch { /* the element may already have lost capture */ }
    latest.current.onHold(false)
    latest.current.onDrag(false)
    latest.current.onCancel()
    fxRef.current?.clear()
  }, [props.appliedIndex, props.disabled, props.modelKey])

  return <>
    <input ref={inputRef} type="range" min={0} max={100} step={1} value={props.value}
      disabled={props.disabled} aria-label={props.label} aria-valuetext={props.valueText}
      className={props.className}
      onPointerDown={(event) => {
        if (props.disabled || event.button !== 0 || gesture.current !== null || event.isPrimary === false) return
        event.preventDefault()
        const input = event.currentTarget
        input.focus({ preventScroll: true })
        const rect = input.getBoundingClientRect()
        const width = input.clientWidth || rect.width
        if (width <= 0 || rect.width <= 0) return
        const id = event.pointerId
        gesture.current = {
          id, startX: event.clientX, startY: event.clientY, raw: props.value,
          from: committedIndex.current,
          modelKey: props.modelKey, dragging: false, left: rect.left,
          span: Math.max(0, width - KNOB_WIDTH), scale: rect.width / width,
        }
        props.onHold(true)
        props.onDrag(false)
        try { input.setPointerCapture?.(id) } catch { /* document listeners still finish outside releases */ }
        const onRelease = (release: PointerEvent): void => finish(release)
        document.addEventListener('pointerup', onRelease, true)
        document.addEventListener('pointercancel', onRelease, true)
        stopRelease.current = () => {
          document.removeEventListener('pointerup', onRelease, true)
          document.removeEventListener('pointercancel', onRelease, true)
        }
        previewAt(event.clientX)
      }}
      onPointerMove={(event) => {
        const held = gesture.current
        if (held === null || held.id !== event.pointerId) return
        if (!held.dragging && Math.hypot(event.clientX - held.startX, event.clientY - held.startY) / held.scale >= DRAG_THRESHOLD) {
          held.dragging = true
          props.onDrag(true)
        }
        pendingX.current = event.clientX
        if (frame.current !== 0) return
        frame.current = requestAnimationFrame(() => {
          frame.current = 0
          const x = pendingX.current
          pendingX.current = null
          if (x !== null) previewAt(x)
        })
      }}
      onPointerUp={(event) => finish(event)} onPointerCancel={(event) => finish(event)}
      onLostPointerCapture={() => finish()}
      onInput={(event) => {
        if (gesture.current !== null || props.disabled) return
        // Assistive technologies can set a native range without sending keyboard events.
        const index = Math.round(Number(event.currentTarget.value) / 100 * Math.max(0, props.efforts.length - 1))
        const value = index * 100 / Math.max(1, props.efforts.length - 1)
        props.onPreview(value)
        const previousIndex = committedIndex.current
        if (index !== previousIndex) {
          commit(index, value, previousIndex, props.modelKey)
          play(index)
        }
      }}
      onKeyDown={(event) => {
        const last = props.efforts.length - 1
        if (props.disabled || last < 0 || gesture.current !== null) return
        const at = committedIndex.current
        const next = event.key === 'Home' ? 0 : event.key === 'End' ? last
          : ['ArrowRight', 'ArrowUp', 'PageUp'].includes(event.key) ? Math.min(last, Math.max(0, at + 1))
            : ['ArrowLeft', 'ArrowDown', 'PageDown'].includes(event.key) ? Math.max(0, at - 1) : null
        if (next === null) return
        event.preventDefault()
        props.onKeyboard(true)
        const value = next * 100 / Math.max(1, last)
        props.onPreview(value)
        if (next !== at) {
          commit(next, value, at, props.modelKey)
          play(next)
        }
        // Reduced motion and a hidden page suppress the decorative burst inside the FX layer.
      }}
      onKeyUp={() => props.onKeyboard(false)}
      onBlur={() => { finish(); props.onKeyboard(false) }}
    />
    <div ref={fxHostRef} aria-hidden="true" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 6 }} />
  </>
}
