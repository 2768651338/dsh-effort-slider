/** Public, persisted appearance values. Keep the existing fire card as the default. */
export const SLIDER_STYLES = [
  'fire', 'native', 'claude', 'ripple', 'codex',
  'aurora', 'pixel', 'coral', 'inset', 'orbit', 'glass',
  'vinyl', 'ink', 'tide', 'origami', 'fish', 'whale',
] as const
export type SliderStyle = (typeof SLIDER_STYLES)[number]
export const DEFAULT_SLIDER_STYLE: SliderStyle = 'fire'

/** Styles that render a compact host-themed card instead of the wide fire panel. */
export function isCompactSliderStyle(style: SliderStyle): boolean {
  return style === 'claude' || style === 'ripple' || style === 'codex'
    || style === 'aurora' || style === 'pixel' || style === 'coral'
    || style === 'inset' || style === 'orbit' || style === 'glass'
    || style === 'vinyl' || style === 'ink' || style === 'tide' || style === 'origami'
    || style === 'fish' || style === 'whale'
}

export function normalizeSliderStyle(value: unknown): SliderStyle {
  return SLIDER_STYLES.find((style) => style === value) ?? DEFAULT_SLIDER_STYLE
}

/**
 * 快捷键循环切换顺序：与设置页样式卡片从上到下的顺序一致（含 native），
 * 用户在设置页看到的顺序与按键顺序一一对应。
 */
export const SLIDER_STYLE_CYCLE_ORDER: readonly SliderStyle[] = [
  'fire', 'claude', 'native', 'ripple', 'codex',
  'aurora', 'pixel', 'coral', 'inset', 'orbit', 'glass',
  'vinyl', 'ink', 'tide', 'origami', 'fish', 'whale',
]

/** 与设置页卡片一致的双语样式显示名（供页脚/快捷键 Toast/设置页共用）。 */
export const SLIDER_STYLE_NAMES: Readonly<Record<SliderStyle, { zh: string; en: string }>> = {
  fire: { zh: '火焰滑块', en: 'Fire slider' },
  claude: { zh: '矩阵滑块', en: 'Matrix slider' },
  native: { zh: 'DSH 原生', en: 'DSH native' },
  ripple: { zh: '涟漪矩阵', en: 'Ripple matrix' },
  codex: { zh: 'Codex 流光', en: 'Codex glow' },
  aurora: { zh: '极光流线', en: 'Aurora flow' },
  pixel: { zh: '像素刻度', en: 'Pixel scale' },
  coral: { zh: '珊瑚暖光', en: 'Coral warmth' },
  inset: { zh: '嵌入凹槽', en: 'Inset groove' },
  orbit: { zh: '轨道环', en: 'Orbit ring' },
  glass: { zh: '玻璃透镜', en: 'Glass lens' },
  vinyl: { zh: '黑胶唱片', en: 'Vinyl record' },
  ink: { zh: '水墨朱印', en: 'Ink seal' },
  tide: { zh: '潮汐波光', en: 'Ocean tide' },
  origami: { zh: '折纸棱光', en: 'Origami facets' },
  fish: { zh: '大肥鱼', en: 'Big Fat Fish' },
  whale: { zh: '小鲸鱼', en: 'Little Whale' },
}

/** 在 17 种样式中循环前进（+1）或后退（-1），首尾相接。 */
export function stepSliderStyle(style: SliderStyle, direction: 1 | -1): SliderStyle {
  const list = SLIDER_STYLE_CYCLE_ORDER
  const index = list.indexOf(style)
  const from = index === -1 ? 0 : index
  return list[(from + direction + list.length) % list.length] ?? DEFAULT_SLIDER_STYLE
}
