/** Public, persisted appearance values. Keep the existing fire card as the default. */
export const SLIDER_STYLES = ['fire', 'native', 'claude', 'ripple'] as const
export type SliderStyle = (typeof SLIDER_STYLES)[number]
export const DEFAULT_SLIDER_STYLE: SliderStyle = 'fire'

export function normalizeSliderStyle(value: unknown): SliderStyle {
  return SLIDER_STYLES.find((style) => style === value) ?? DEFAULT_SLIDER_STYLE
}
