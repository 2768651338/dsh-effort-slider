/**
 * Effort-tier ripple and particle burst overlay.
 *
 * Adapted from dsh-claude-style:
 *   packages/client/src/features/effort/tier-fx.ts
 *   packages/client/src/features/effort/ladder.ts (tier thresholds)
 * at commit 8b5dd7d9314ef4d4f3d3f41f1ef8d876557f018a.
 *
 * MIT License
 *
 * Copyright (c) 2026 Nwflower
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 * Local adaptation notes:
 * - Colors read the local `--effort-ripple-low`, `--effort-ripple-high`,
 *   `--claude-apex-flash`, and `--claude-apex` custom properties.
 * - Motion timings and curves are the upstream numeric values, inlined so the
 *   overlay has no runtime or token-table dependency.
 * - The overlay owns its reduced-motion and page-visibility listeners and uses
 *   the browser's requestAnimationFrame/cancelAnimationFrame directly.
 */

/** Visual animation tier for one rung of the effort ladder. */
export type RippleTier = 'rest' | 'spark' | 'pulse' | 'surge' | 'apex'

/**
 * Effort id to strength, larger being stronger; `none` and `off` rank lowest.
 * Matches dsh-claude-style packages/client/src/features/effort/ladder.ts.
 */
const EFFORT_STRENGTH: Readonly<Record<string, number>> = Object.freeze({
  none: 0,
  off: 0,
  minimal: 1,
  light: 2,
  low: 3,
  medium: 4,
  high: 5,
  on: 5,
  xhigh: 6,
  max: 7,
  ultra: 8,
})

/**
 * Resolve the ripple tier for a rung in local ladder order.
 *
 * The strongest rung is apex only on a multi-rung ladder and only when it is
 * the last rung (`count > 1 && index === count - 1`); no reordering is done
 * here. Unknown ids fall back to their share of the ladder.
 */
export function rippleTier(efforts: readonly { id: string }[], index: number): RippleTier {
  const count = efforts.length
  if (!Number.isInteger(index) || index < 0 || index >= count) return 'rest'
  if (count > 1 && index === count - 1) return 'apex'
  const id = efforts[index]?.id
  if (typeof id !== 'string') return 'rest'
  if (Object.prototype.hasOwnProperty.call(EFFORT_STRENGTH, id)) {
    const strength = EFFORT_STRENGTH[id]
    if (strength === undefined || strength === 0) return 'rest'
    if (strength <= 3) return 'spark'
    if (strength === 4) return 'pulse'
    return 'surge'
  }
  const share = count < 2 ? 1 : index / (count - 1)
  if (share <= 0.34) return 'spark'
  if (share <= 0.67) return 'pulse'
  return 'surge'
}

/** Upstream timing values from theme/tokens.json, inlined as numbers. */
const DURATION_FLIGHT_MS = 400
const DURATION_STEP_MS = 500
const DURATION_FADE_MS = 300
const DURATION_SWAP_GAP_MS = 50
const DURATION_INSTANT_MS = 80
const TIER_FX_CLEAR_MS = 1000

const EASE_SETTLE = 'cubic-bezier(0.22, 1, 0.36, 1)'
const EASE_GLIDE = 'cubic-bezier(0.22, 0.61, 0.36, 1)'

const SPARK_ANGLES_DEG = [-145, -108, -72, -35, 35, 72, 108, 145] as const

const TIER_FX_CSS = `
:host {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: visible;
  z-index: 6;
  --bx: 50%;
}
.stage {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: visible;
}
.groove {
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  height: 26px;
  margin-top: -13px;
  border-radius: 8px;
  overflow: hidden;
}
.beam {
  position: absolute;
  top: -15%;
  left: -40%;
  width: 58%;
  height: 130%;
  opacity: 0;
  transform: translate3d(-25%, 0, 0) skewX(-18deg);
}
.beam2 {
  position: absolute;
  top: -15%;
  left: -40%;
  width: 44%;
  height: 130%;
  opacity: 0;
  transform: translate3d(-30%, 0, 0) skewX(-18deg);
}
.wash {
  position: absolute;
  inset: 0;
  opacity: 0;
}
.halo,
.halo2 {
  position: absolute;
  left: var(--bx);
  top: 50%;
  width: 30px;
  height: 30px;
  margin-left: -15px;
  margin-top: -15px;
  border-radius: 50%;
  box-sizing: border-box;
  opacity: 0;
  transform: scale(0.35);
}
.spark {
  position: absolute;
  left: var(--bx);
  top: 50%;
  width: 4px;
  height: 4px;
  margin-left: -2px;
  margin-top: -2px;
  border-radius: 1px;
  background: var(--effort-ripple-high, currentColor);
  box-shadow: 0 0 6px var(--effort-ripple-low, currentColor);
  opacity: 0;
  transform: translate3d(0, 0, 0) scale(0.3);
}
/* Promote FX layers only while a tier burst plays so idle/closed popovers hold zero GPU layers. */
.stage[data-play] .beam,
.stage[data-play] .beam2,
.stage[data-play] .halo,
.stage[data-play] .halo2,
.stage[data-play] .spark {
  will-change: transform, opacity;
}
.stage[data-play] .wash {
  will-change: opacity;
}

/* REST: calm inward settle ring */
.stage[data-play="rest"] .halo {
  border: 2px solid color-mix(in srgb, currentColor 68%, transparent);
  animation: fx-rest-in ${DURATION_FLIGHT_MS}ms ${EASE_SETTLE} forwards;
}
.stage[data-play="rest"] .wash {
  background: color-mix(in srgb, currentColor 18%, transparent);
  animation: fx-flash ${DURATION_FADE_MS}ms ease-out forwards;
}

/* SPARK: brisk luminous beam + single ring + 4 corner sparks */
.stage[data-play="spark"] .beam {
  background: linear-gradient(90deg, transparent 0%, color-mix(in srgb, var(--effort-ripple-low, currentColor) 60%, var(--effort-ripple-surface, var(--dsw-alias-bg-overlay, currentColor))) 50%, transparent 100%);
  animation: fx-beam ${DURATION_FLIGHT_MS}ms ${EASE_GLIDE} forwards;
}
.stage[data-play="spark"] .halo {
  border: 2px solid var(--effort-ripple-low, currentColor);
  box-shadow: 0 0 10px color-mix(in srgb, var(--effort-ripple-low, currentColor) 55%, transparent);
  animation: fx-ring-sm ${DURATION_STEP_MS}ms ${EASE_SETTLE} forwards;
}
.stage[data-play="spark"] .spark[data-group="a"] {
  background: var(--effort-ripple-low, currentColor);
  animation: fx-spark ${DURATION_STEP_MS}ms ${EASE_SETTLE} forwards;
}

/* PULSE: warm glow wave + dual staggered rings + 6 radial sparks */
.stage[data-play="pulse"] .wash {
  background: linear-gradient(90deg, color-mix(in srgb, var(--effort-ripple-low, currentColor) 36%, transparent), color-mix(in srgb, var(--effort-ripple-high, currentColor) 48%, transparent));
  animation: fx-flash ${DURATION_STEP_MS}ms ease-out forwards;
}
.stage[data-play="pulse"] .beam {
  background: linear-gradient(90deg, transparent 0%, color-mix(in srgb, var(--effort-ripple-high, currentColor) 70%, var(--effort-ripple-surface, var(--dsw-alias-bg-overlay, currentColor))) 50%, transparent 100%);
  animation: fx-beam ${DURATION_STEP_MS}ms ${EASE_GLIDE} forwards;
}
.stage[data-play="pulse"] .halo {
  border: 2.5px solid var(--effort-ripple-high, currentColor);
  box-shadow: 0 0 12px color-mix(in srgb, var(--effort-ripple-low, currentColor) 65%, transparent);
  animation: fx-ring-md ${DURATION_STEP_MS}ms ${EASE_SETTLE} forwards;
}
.stage[data-play="pulse"] .halo2 {
  border: 2px solid var(--effort-ripple-low, currentColor);
  animation: fx-ring-lg ${DURATION_STEP_MS}ms ${EASE_SETTLE} ${DURATION_SWAP_GAP_MS}ms forwards;
}
.stage[data-play="pulse"] .spark[data-group="a"],
.stage[data-play="pulse"] .spark[data-group="b"] {
  background: var(--effort-ripple-high, currentColor);
  animation: fx-spark ${DURATION_STEP_MS}ms ${EASE_SETTLE} ${DURATION_INSTANT_MS}ms forwards;
}

/* SURGE: plasma double-beam sweep + radiant ring + 8 high-energy sparks */
.stage[data-play="surge"] .wash {
  background: linear-gradient(90deg, color-mix(in srgb, var(--effort-ripple-low, currentColor) 46%, transparent), color-mix(in srgb, var(--claude-apex-flash, currentColor) 62%, transparent));
  animation: fx-flash ${DURATION_STEP_MS}ms ease-out forwards;
}
.stage[data-play="surge"] .beam {
  background: linear-gradient(90deg, transparent 0%, color-mix(in srgb, var(--claude-apex-flash, currentColor) 85%, var(--effort-ripple-surface, var(--dsw-alias-bg-overlay, currentColor))) 50%, transparent 100%);
  animation: fx-beam ${DURATION_STEP_MS}ms ${EASE_SETTLE} forwards;
}
.stage[data-play="surge"] .beam2 {
  background: linear-gradient(90deg, transparent 0%, color-mix(in srgb, var(--effort-ripple-high, currentColor) 78%, transparent) 50%, transparent 100%);
  animation: fx-beam ${DURATION_STEP_MS}ms ${EASE_SETTLE} ${DURATION_SWAP_GAP_MS}ms forwards;
}
.stage[data-play="surge"] .halo {
  border: 2.5px solid var(--claude-apex-flash, currentColor);
  box-shadow: 0 0 16px var(--effort-ripple-high, currentColor);
  animation: fx-ring-lg ${DURATION_STEP_MS}ms ${EASE_SETTLE} forwards;
}
.stage[data-play="surge"] .halo2 {
  border: 2px solid var(--effort-ripple-high, currentColor);
  animation: fx-ring-lg ${DURATION_STEP_MS}ms ${EASE_SETTLE} ${DURATION_INSTANT_MS}ms forwards;
}
.stage[data-play="surge"] .spark {
  background: var(--claude-apex-flash, currentColor);
  box-shadow: 0 0 8px var(--effort-ripple-high, currentColor);
  animation: fx-spark ${DURATION_STEP_MS}ms ${EASE_SETTLE} forwards;
}

/* APEX: top-rung dual radiant ring + crown sparks (slider-local, pairs with dot matrix) */
.stage[data-play="apex"] .halo {
  border: 2.5px solid var(--claude-apex, currentColor);
  box-shadow: 0 0 18px color-mix(in srgb, var(--claude-apex, currentColor) 78%, transparent), 0 0 6px var(--claude-apex-flash, currentColor);
  animation: fx-ring-lg ${DURATION_STEP_MS}ms ${EASE_SETTLE} forwards;
}
.stage[data-play="apex"] .halo2 {
  border: 2px solid var(--claude-apex-flash, currentColor);
  box-shadow: 0 0 12px color-mix(in srgb, var(--claude-apex, currentColor) 52%, transparent);
  animation: fx-ring-lg ${DURATION_STEP_MS}ms ${EASE_SETTLE} ${DURATION_SWAP_GAP_MS}ms forwards;
}
.stage[data-play="apex"] .spark {
  background: var(--claude-apex-flash, currentColor);
  box-shadow: 0 0 9px var(--claude-apex, currentColor);
  animation: fx-spark ${DURATION_STEP_MS}ms ${EASE_SETTLE} forwards;
}

@keyframes fx-rest-in {
  0% { opacity: 0.72; transform: scale(1.65); }
  100% { opacity: 0; transform: scale(0.45); }
}
@keyframes fx-flash {
  0% { opacity: 0; }
  18% { opacity: 0.85; }
  100% { opacity: 0; }
}
@keyframes fx-beam {
  0% { opacity: 0; transform: translate3d(-25%, 0, 0) skewX(-18deg); }
  22% { opacity: 0.95; }
  100% { opacity: 0; transform: translate3d(280%, 0, 0) skewX(-18deg); }
}
@keyframes fx-ring-sm {
  0% { opacity: 0.95; transform: scale(0.45); }
  100% { opacity: 0; transform: scale(1.9); }
}
@keyframes fx-ring-md {
  0% { opacity: 0.98; transform: scale(0.42); }
  100% { opacity: 0; transform: scale(2.35); }
}
@keyframes fx-ring-lg {
  0% { opacity: 1; transform: scale(0.4); }
  100% { opacity: 0; transform: scale(2.9); }
}
@keyframes fx-spark {
  0% { opacity: 0; transform: translate3d(0, 0, 0) scale(0.5); }
  20% { opacity: 1; transform: translate3d(calc(var(--dx) * 0.35), calc(var(--dy) * 0.35), 0) scale(1.3); }
  100% { opacity: 0; transform: translate3d(var(--dx), var(--dy), 0) scale(0.25); }
}
`

/**
 * Build one isolated tier-FX overlay. Burst DOM and CSS live in an open
 * ShadowRoot above the knob; `clear()` and `dispose()` cancel pending frames,
 * timers, listeners, and active attributes.
 */
export function createRippleFx(): {
  el: HTMLDivElement
  play(tier: RippleTier, centerX: number): void
  clear(): void
  dispose(): void
} {
  const host = document.createElement('div')
  host.className = 'effort-ripple-fx'
  host.setAttribute('data-effort-ripple', 'true')
  host.setAttribute('aria-hidden', 'true')

  const shadow = host.attachShadow({ mode: 'open' })
  const style = document.createElement('style')
  style.textContent = TIER_FX_CSS
  shadow.appendChild(style)

  const stage = document.createElement('div')
  stage.className = 'stage'

  const groove = document.createElement('div')
  groove.className = 'groove'
  const wash = document.createElement('div')
  wash.className = 'wash'
  const beam = document.createElement('div')
  beam.className = 'beam'
  const beam2 = document.createElement('div')
  beam2.className = 'beam2'
  groove.appendChild(wash)
  groove.appendChild(beam)
  groove.appendChild(beam2)
  stage.appendChild(groove)

  const halo = document.createElement('div')
  halo.className = 'halo'
  const halo2 = document.createElement('div')
  halo2.className = 'halo2'
  stage.appendChild(halo)
  stage.appendChild(halo2)

  SPARK_ANGLES_DEG.forEach((deg, idx) => {
    const spark = document.createElement('span')
    spark.className = 'spark'
    spark.setAttribute('data-group', idx < 4 ? 'a' : idx < 6 ? 'b' : 'c')
    const rad = (deg * Math.PI) / 180
    const dist = 24 + (idx % 3) * 10
    spark.style.setProperty('--dx', `${Math.round(Math.cos(rad) * dist)}px`)
    spark.style.setProperty('--dy', `${Math.round(Math.sin(rad) * dist)}px`)
    stage.appendChild(spark)
  })

  shadow.appendChild(stage)

  const win = typeof window !== 'undefined' ? window : null
  const doc = typeof document !== 'undefined' ? document : null
  const motionQuery = win !== null && typeof win.matchMedia === 'function'
    ? win.matchMedia('(prefers-reduced-motion: reduce)')
    : null

  let startFrame: number | null = null
  let clearTimer: ReturnType<typeof setTimeout> | null = null
  let generation = 0
  let disposed = false
  let stopMotion: (() => void) | null = null
  let stopVisibility: (() => void) | null = null

  function motionReduced(): boolean {
    return motionQuery !== null && motionQuery.matches
  }

  function pageHidden(): boolean {
    return doc !== null && doc.visibilityState === 'hidden'
  }

  function clear(): void {
    generation += 1
    if (startFrame !== null) {
      if (win !== null && typeof win.cancelAnimationFrame === 'function') win.cancelAnimationFrame(startFrame)
      startFrame = null
    }
    if (clearTimer !== null) {
      clearTimeout(clearTimer)
      clearTimer = null
    }
    stage.removeAttribute('data-play')
    host.removeAttribute('data-effort-fx')
  }

  function play(tier: RippleTier, centerX: number): void {
    clear()
    if (disposed || motionReduced() || pageHidden()) return
    const frameWindow = win
    if (
      frameWindow === null
      || typeof frameWindow.requestAnimationFrame !== 'function'
      || typeof frameWindow.cancelAnimationFrame !== 'function'
    ) return

    host.style.setProperty('--bx', `${Math.round(centerX)}px`)
    host.setAttribute('data-effort-fx', tier)

    const run = generation
    startFrame = frameWindow.requestAnimationFrame(() => {
      startFrame = null
      if (disposed || run !== generation) return
      if (motionReduced() || pageHidden()) {
        clear()
        return
      }
      stage.setAttribute('data-play', tier)
    })

    clearTimer = setTimeout(() => {
      clearTimer = null
      clear()
    }, TIER_FX_CLEAR_MS)
  }

  function onMotionPreferenceChange(): void {
    if (motionReduced()) clear()
  }

  function onVisibilityChange(): void {
    if (pageHidden()) clear()
  }

  if (motionQuery !== null) {
    if (typeof motionQuery.addEventListener === 'function') {
      motionQuery.addEventListener('change', onMotionPreferenceChange)
      stopMotion = () => motionQuery.removeEventListener('change', onMotionPreferenceChange)
    } else {
      motionQuery.addListener(onMotionPreferenceChange)
      stopMotion = () => motionQuery.removeListener(onMotionPreferenceChange)
    }
  }
  if (doc !== null) {
    doc.addEventListener('visibilitychange', onVisibilityChange)
    stopVisibility = () => doc.removeEventListener('visibilitychange', onVisibilityChange)
  }

  function dispose(): void {
    if (disposed) return
    disposed = true
    clear()
    if (stopMotion !== null) {
      stopMotion()
      stopMotion = null
    }
    if (stopVisibility !== null) {
      stopVisibility()
      stopVisibility = null
    }
  }

  return { el: host, play, clear, dispose }
}
