/**
 * 面板/滑块的共享尺寸常量 —— 面板宽度与 thumb 尺寸在 JS（外层定位、刻度布点、
 * 点光源）和 CSS（.panel 宽、thumb 大小）两边都要用，这里收敛为单一来源：
 * JS 侧通过内联自定义属性（--effort-panel-w / --effort-thumb-w）喂给 CSS，
 * 避免「改 A 忘 B」的多处手工同步。
 */

/** 面板宽度（CSS .panel 的 width，也是外层视口定位换算的基准）。 */
export const PANEL_W = 280
/** 面板约高（外层判断上下空间用，允许略偏）。 */
export const PANEL_H = 150
/** Claude 卡片：6px 外垫、3/4px 内垫、两处 3px gap、16/14/30px 内容。 */
export const CLAUDE_PANEL_H = 88
/** Reference popover's minimum width; CSS lets it grow to 320px when needed. */
export const CLAUDE_PANEL_W = 264
/** Codex card: reference popover width (255px), outer margin not needed for positioning. */
export const CODEX_PANEL_W = 255
/** Codex card height: 30px heading, 34px slider, 22px padding and 2px border (approximate). */
export const CODEX_PANEL_H = 110
/** Big Fat Fish card width: a roomy ocean card so the 48px fish knob and its grab animation fit. */
export const FISH_PANEL_W = 288
/** Big Fat Fish card height: heading, labels, lifted-knob runway, 50px slider and hint (approximate). */
export const FISH_PANEL_H = 176
/** Little Whale card width: roomy enough for the full reference rail with both ornaments. */
export const WHALE_PANEL_W = 320
/** Little Whale card height: heading, labels, 3.78:1 art bar and hint (approximate). */
export const WHALE_PANEL_H = 172
/** 滑块 thumb 宽度（webkit/moz 两引擎统一为同一尺寸，刻度对齐公式依赖它）。 */
export const THUMB_W = 28
