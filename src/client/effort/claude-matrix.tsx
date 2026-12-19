/**
 * Adapted from the reasoning-effort matrix in dsh-claude-style.
 * Copyright (c) 2026 Nwflower. Distributed under MIT; see THIRD_PARTY_NOTICES.md.
 * The source's field timing, pixel grid, scattered flash and travelling flow are
 * retained; its page scheduler and selector contracts are replaced by this
 * component's local canvas lifecycle.
 */
import { useEffect, useRef, type ReactElement } from 'react'
import css from './effort.module.css'

const BAND_H = 26
const FIELD_ROWS = 5
const FLASH_S = 1.45
const FLOW_S = 4
const SURFACE_S = 0.15
const FLOW_CLUSTERS = 9
const FLOW_ROW_SHIFT = 0.03
const FLOW_JITTER = 0.05
const PEAK_APEX_SHARE = 62
const PEAK_SHARE_SPREAD = 22
const GLOW_PEAK = 0.9
const FLOW_PEAK = 0.95
const DPR_LIMIT = 2

type Channels = [number, number, number]
interface FieldBlock {
  x: number
  y: number
  size: number
  peak: number
  flashDelay: number
  flashDur: number
  entrance: number
  flowOffset: number
  flowStrength: number
  fade: number
}
interface FieldGrid {
  widthDev: number
  heightDev: number
  dpr: number
  blocks: FieldBlock[]
}

function cellUnit(r: number, c: number, seed: number): number {
  let h = Math.imul(r + 1, 0x9e3779b1) ^ Math.imul(c + 1, 0x85ebca6b) ^ Math.imul(seed + 1, 0x27d4eb2f)
  h = Math.imul(h ^ (h >>> 15), 0x2545f491)
  h ^= h >>> 13
  return (h >>> 0) / 4294967296
}

function smoothstep(edge0: number, edge1: number, value: number): number {
  const t = Math.min(1, Math.max(0, (value - edge0) / (edge1 - edge0)))
  return t * t * (3 - 2 * t)
}

function flowStrength(r: number, c: number, fx: number): number {
  const cluster = Math.min(FLOW_CLUSTERS - 1, Math.floor(fx * FLOW_CLUSTERS))
  const coarse = cellUnit(cluster, r, 6)
  const fine = cellUnit(r, c, 7)
  const gate = coarse * 0.4 + fine * 0.6
  return 0.04 + smoothstep(0.46, 0.58, gate) * 0.92
}

function cellFade(fx: number): number {
  if (fx <= 0.05) return 0
  if (fx >= 0.75) return 1
  const t = (fx - 0.05) / 0.7
  return t * t * (3 - 2 * t)
}

function solveField(widthDev: number, dpr: number): FieldGrid {
  const gap = Math.max(1, Math.round(dpr))
  const margin = Math.max(1, Math.round(0.5 * dpr))
  const heightDev = Math.round(BAND_H * dpr)
  const size = Math.max(3, Math.floor((heightDev - 2 * margin - (FIELD_ROWS - 1) * gap) / FIELD_ROWS))
  const cols = Math.max(1, Math.floor((widthDev + gap) / (size + gap)))
  const restX = widthDev - (cols * size + (cols - 1) * gap)
  const restY = heightDev - (FIELD_ROWS * size + (FIELD_ROWS - 1) * gap)
  const left = Math.floor(restX / 2)
  const top = Math.floor(restY / 2)
  const blocks: FieldBlock[] = []
  for (let r = 0; r < FIELD_ROWS; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const fx = cols > 1 ? c / (cols - 1) : 1
      blocks.push({
        x: left + c * (size + gap),
        y: top + r * (size + gap),
        size,
        peak: (100 - (PEAK_APEX_SHARE - cellUnit(r, c, 1) * PEAK_SHARE_SPREAD)) / 100,
        flashDelay: cellUnit(r, c, 2) * FLASH_S * 0.95 + FLASH_S * 0.21,
        flashDur: FLASH_S * (0.92 + cellUnit(r, c, 3) * 0.16),
        entrance: (1 - fx) * FLASH_S * 0.31 + cellUnit(r, c, 4) * FLASH_S * 0.055,
        flowOffset: fx * FLOW_S + r * FLOW_S * FLOW_ROW_SHIFT + cellUnit(r, c, 5) * FLOW_S * FLOW_JITTER,
        flowStrength: flowStrength(r, c, fx),
        fade: cellFade(fx),
      })
    }
  }
  return { widthDev, heightDev, dpr, blocks }
}

/** CSS `ease` and `ease-in-out` curves, used by the source matrix envelopes. */
function bezierAt(x1: number, y1: number, x2: number, y2: number, x: number): number {
  const sample = (a: number, b: number, t: number): number => 3 * a * (1 - t) ** 2 * t + 3 * b * (1 - t) * t * t + t * t * t
  let low = 0
  let high = 1
  let t = x
  for (let i = 0; i < 12; i += 1) {
    const at = sample(x1, x2, t)
    if (Math.abs(at - x) < 0.0001) break
    if (at < x) low = t
    else high = t
    t = (low + high) / 2
  }
  return sample(y1, y2, t)
}

const easeStandard = (t: number): number => bezierAt(0.25, 0.1, 0.25, 1, t)
const easeInOut = (t: number): number => bezierAt(0.42, 0, 0.58, 1, t)

function flashEnvelope(p: number): number {
  if (p < 0.14) return 0
  if (p < 0.2) return easeInOut((p - 0.14) / 0.06)
  if (p <= 0.34) return 1
  if (p >= 1) return 0
  return 1 - easeInOut((p - 0.34) / 0.66)
}

function arrivalPhase(t: number, entrance: number): number { return (t - entrance) / SURFACE_S }
function arrivalRise(phase: number): number {
  if (phase <= 0) return 0
  if (phase >= 1) return 1
  return easeStandard(phase)
}
function arrivalGlow(phase: number): number {
  if (phase <= 0 || phase >= 1) return 0
  if (phase < 0.3) return GLOW_PEAK * easeStandard(phase / 0.3)
  return GLOW_PEAK * (1 - easeStandard((phase - 0.3) / 0.7))
}
function flowEnvelope(p: number, strength: number): number {
  const peak = strength * FLOW_PEAK
  if (p < 0.03) return peak * (p / 0.03)
  if (p < 0.06) return peak * (1 - (p - 0.03) / 0.03)
  return 0
}
function flashAt(block: FieldBlock, t: number): number {
  let p = ((t - block.flashDelay) / block.flashDur) % 1
  if (p < 0) p += 1
  return block.peak * flashEnvelope(p)
}
function flowAt(block: FieldBlock, t: number): number {
  let p = ((t + block.flowOffset) / FLOW_S) % 1
  if (p < 0) p += 1
  return flowEnvelope(p, block.flowStrength)
}

function readRgb(value: string): Channels | null {
  const rgb = /^rgba?\(([^)]+)\)$/i.exec(value.trim())
  const srgb = /^color\(srgb\s+([^)]+)\)$/i.exec(value.trim())
  const oklch = /^oklch\(\s*([+-]?(?:\d+\.?\d*|\.\d+)%?)\s+([+-]?(?:\d+\.?\d*|\.\d+))\s+(none|[+-]?(?:\d+\.?\d*|\.\d+))(deg|rad|turn|grad)?(?:\s*\/\s*[+-]?(?:\d+\.?\d*|\.\d+)%?)?\s*\)$/i.exec(value.trim())
  if (oklch !== null) {
    const lightnessToken = oklch[1]
    const chromaToken = oklch[2]
    const hueToken = oklch[3]
    if (lightnessToken === undefined || chromaToken === undefined || hueToken === undefined) return null
    const lightness = Number.parseFloat(lightnessToken) / (lightnessToken.endsWith('%') ? 100 : 1)
    const chroma = Number.parseFloat(chromaToken)
    const rawHue = Number.parseFloat(hueToken)
    const unit = oklch[4]?.toLowerCase()
    const hue = hueToken.toLowerCase() === 'none' ? 0 : unit === 'rad' ? rawHue : unit === 'turn' ? rawHue * Math.PI * 2
      : unit === 'grad' ? rawHue * Math.PI / 200 : rawHue * Math.PI / 180
    const a = chroma * Math.cos(hue)
    const b = chroma * Math.sin(hue)
    const l = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3
    const m = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3
    const s = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3
    const linear = [
      4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
      -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
      -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
    ]
    return linear.map((channel) => {
      const clipped = Math.max(0, Math.min(1, channel))
      const encoded = clipped <= 0.0031308 ? clipped * 12.92 : 1.055 * clipped ** (1 / 2.4) - 0.055
      return Math.round(encoded * 255)
    }) as Channels
  }
  const body = rgb?.[1] ?? srgb?.[1]
  if (body === undefined) return null
  const parts = body.replace(/[,/]/g, ' ').trim().split(/\s+/).slice(0, 3)
  if (parts.length !== 3) return null
  const channels = parts.map((part) => {
    const percent = part.endsWith('%')
    const valueNumber = Number.parseFloat(part)
    return percent ? valueNumber * 2.55 : srgb !== null ? valueNumber * 255 : valueNumber
  })
  if (channels.some((channel) => !Number.isFinite(channel))) return null
  return channels.map((channel) => Math.round(Math.max(0, Math.min(255, channel)))) as Channels
}

/** Draws the reference's five-row animated particle matrix only at the top rung. */
export function ClaudeMatrix(): ReactElement {
  const hostRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const host = hostRef.current
    if (host === null || typeof window.CanvasRenderingContext2D === 'undefined') return
    const canvas = document.createElement('canvas')
    const context = canvas.getContext('2d')
    if (context === null) return
    canvas.setAttribute('aria-hidden', 'true')
    host.appendChild(canvas)

    let grid: FieldGrid | null = null
    let accent: Channels | null = null
    let flash: Channels | null = null
    let palette: string[] = []
    let frame = 0
    let enteredAt = 0
    let disposed = false
    let geometryKey = ''

    const readPalette = (): boolean => {
      const accentColor = readRgb(getComputedStyle(host).color)
      const flashColor = readRgb(getComputedStyle(canvas).color)
      if (accentColor === null || flashColor === null) return false
      const key = `${accentColor.join(',')}|${flashColor.join(',')}`
      if (accent !== null && flash !== null && key === `${accent.join(',')}|${flash.join(',')}`) return true
      accent = accentColor
      flash = flashColor
      palette = Array.from({ length: 256 }, (_, i) => {
        const share = i / 255
        const r = Math.round(accentColor[0] + (flashColor[0] - accentColor[0]) * share)
        const g = Math.round(accentColor[1] + (flashColor[1] - accentColor[1]) * share)
        const b = Math.round(accentColor[2] + (flashColor[2] - accentColor[2]) * share)
        return `rgb(${r} ${g} ${b})`
      })
      return true
    }

    const ensureGrid = (): boolean => {
      const width = host.getBoundingClientRect().width
      if (width <= 0) return false
      const dpr = Math.min(window.devicePixelRatio > 0 ? window.devicePixelRatio : 1, DPR_LIMIT)
      const widthDev = Math.round(width * dpr)
      const key = `${widthDev}@${dpr}`
      if (key !== geometryKey) {
        grid = solveField(widthDev, dpr)
        canvas.width = grid.widthDev
        canvas.height = grid.heightDev
        canvas.style.width = `${grid.widthDev / dpr}px`
        canvas.style.height = `${grid.heightDev / dpr}px`
        context.imageSmoothingEnabled = false
        geometryKey = key
        enteredAt = 0
      }
      return readPalette() && grid !== null
    }

    const paintBlock = (block: FieldBlock, radius: number): void => {
      context.beginPath()
      if (typeof context.roundRect === 'function') context.roundRect(block.x, block.y, block.size, block.size, radius)
      else {
        const r = Math.min(radius, block.size / 2)
        context.moveTo(block.x + r, block.y)
        context.arcTo(block.x + block.size, block.y, block.x + block.size, block.y + block.size, r)
        context.arcTo(block.x + block.size, block.y + block.size, block.x, block.y + block.size, r)
        context.arcTo(block.x, block.y + block.size, block.x, block.y, r)
        context.arcTo(block.x, block.y, block.x + block.size, block.y, r)
      }
      context.fill()
    }

    const draw = (now: number, still: boolean): void => {
      if (grid === null || accent === null || flash === null) return
      context.clearRect(0, 0, grid.widthDev, grid.heightDev)
      const radius = Math.min(Math.max(1, Math.round(grid.dpr)), grid.blocks[0]?.size ? grid.blocks[0].size / 2 : 0)
      if (radius === 0) return
      const t = still ? 0 : (now - enteredAt) / 1000
      let lastStyle = ''
      for (const block of grid.blocks) {
        const phase = arrivalPhase(t, block.entrance)
        const rise = still ? 1 : arrivalRise(phase)
        if (rise === 0 || block.fade === 0) continue
        const flashShare = still ? 0 : flashAt(block, t)
        const glow = still ? 0 : arrivalGlow(phase)
        const flow = still ? 0 : flowAt(block, t)
        const over = glow + flow - glow * flow
        const mix = flashShare + over - flashShare * over
        const style = palette[Math.round(mix * 255)] ?? `rgb(${accent.join(' ')})`
        context.globalAlpha = block.fade * rise
        if (style !== lastStyle) {
          context.fillStyle = style
          lastStyle = style
        }
        paintBlock(block, radius)
      }
      context.globalAlpha = 1
    }

    const schedule = (): void => {
      if (frame === 0 && !disposed) frame = requestAnimationFrame(tick)
    }
    const tick = (now: number): void => {
      frame = 0
      if (disposed || document.hidden || !ensureGrid()) return
      if (enteredAt === 0) enteredAt = now
      draw(now, false)
      schedule()
    }
    const redraw = (): void => {
      if (!ensureGrid()) return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) draw(0, true)
      else schedule()
    }
    const onVisibility = (): void => {
      if (document.hidden) {
        if (frame !== 0) cancelAnimationFrame(frame)
        frame = 0
        return
      }
      enteredAt = 0
      redraw()
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onMotion = (): void => {
      if (frame !== 0) cancelAnimationFrame(frame)
      frame = 0
      enteredAt = 0
      if (reducedMotion.matches) {
        if (ensureGrid()) draw(0, true)
      } else schedule()
    }
    if (typeof reducedMotion.addEventListener === 'function') reducedMotion.addEventListener('change', onMotion)
    else reducedMotion.addListener(onMotion)
    document.addEventListener('visibilitychange', onVisibility)
    const resizeObserver = typeof ResizeObserver === 'function' ? new ResizeObserver(redraw) : null
    resizeObserver?.observe(host)
    if (resizeObserver === null) window.addEventListener('resize', redraw)
    const themeObserver = typeof MutationObserver === 'function' ? new MutationObserver(redraw) : null
    if (themeObserver !== null) {
      const themeAttributes = ['class', 'style', 'data-ds-dark-theme']
      themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: themeAttributes })
      if (document.body !== null) themeObserver.observe(document.body, { attributes: true, attributeFilter: themeAttributes })
    }
    redraw()

    return () => {
      disposed = true
      if (frame !== 0) cancelAnimationFrame(frame)
      document.removeEventListener('visibilitychange', onVisibility)
      if (typeof reducedMotion.removeEventListener === 'function') reducedMotion.removeEventListener('change', onMotion)
      else reducedMotion.removeListener(onMotion)
      resizeObserver?.disconnect()
      if (resizeObserver === null) window.removeEventListener('resize', redraw)
      themeObserver?.disconnect()
      canvas.width = 0
      canvas.height = 0
      canvas.remove()
    }
  }, [])

  return <div ref={hostRef} className={css.claudeMatrix} data-effort-matrix="true" aria-hidden="true" />
}
