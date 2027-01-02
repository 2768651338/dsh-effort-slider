/**
 * DSH 设置界面的 Effort 滑块样式页。
 *
 * Host 的 Config 已经会同步并持久化 sliderStyle 与供给配置；这里补齐用户真正
 * 能看见、能操作、能用键盘选择的入口。写入走 DSH 自带的 configForms：保存后
 * 由宿主校验、落盘并通知 Host/Client，不在浏览器里私造第二份设置。
 *
 * 控制范围：滑块外观、供给总开关、默认线方言、路由级方言覆盖、供给诊断报告，
 * 以及一份由当前保存配置生成的诊断摘要（可复制进问题反馈）。
 */
import { useCallback, useEffect, useId, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactElement } from 'react'
import fishPreviewIdle from '../../../assets/fish/fish-idle.webp?inline'
import fishPreviewSparks from '../../../assets/fish/fish-sparks.webp?inline'
import whalePreviewHead from '../../../assets/whale/whale-head.webp?inline'
import whalePreviewTail from '../../../assets/whale/whale-tail.webp?inline'
import { normalizeSliderStyle, SLIDER_STYLE_NAMES, type SliderStyle } from '../../slider-style.ts'
import { DIALECT_KEYS, type WireDialect } from '../../effort-core.ts'
import {
  normalizeDialect,
  normalizeRememberedEfforts,
  normalizeRuntimeConfig,
  withRememberedEffort,
  type EffortRuntimeConfig,
  type RememberedEfforts,
} from '../effort/runtime-config.ts'
import {
  EFFORT_SHORTCUT_IDS,
  type EffortShortcutBinding,
  type EffortShortcutModifier,
  type ShortcutSettingsSnapshot,
  type ShortcutsSettingsAdapter,
} from '../effort/shortcuts.ts'
import css from './settings.module.css'

/** 由 tsdown.config.ts 的 define 注入的 package.json version。 */
declare const __EFFORT_SLIDER_VERSION__: string

export interface SliderStyleSettingsSnapshot {
  status: 'loading' | 'ready' | 'unavailable'
  value?: unknown
  writable: boolean
}

/** 设置页读写的五个 Host Config 字段（全部为 volatile 热生效字段）。 */
export interface EffortSettingsValues extends EffortRuntimeConfig {
  sliderStyle: SliderStyle
  rememberedEfforts: RememberedEfforts
}
export type EffortSettingsField = keyof EffortSettingsValues

/** 本页用到的 DSH configForms ConfigForm 子集，不引入私有客户端包。 */
export interface SliderStyleSettingsForm {
  getSnapshot(): SliderStyleSettingsSnapshot
  subscribe(listener: () => void): () => void
  set(field: EffortSettingsField, value: EffortSettingsValues[EffortSettingsField]): Promise<boolean>
}

const STRINGS = {
  zh: {
    eyebrow: 'EFFORT SLIDER',
    title: '滑块样式',
    description: '选择模型菜单里的「推理等级」打开后使用的样式。更改会立即生效，并保存在 DSH 的设置中。',
    legend: '选择推理等级控件的样式',
    loading: '正在读取设置…',
    unavailable: '暂时无法读取滑块设置。请确认插件仍处于当前配置中。',
    readOnly: '当前设置为只读，暂时无法保存更改。',
    saving: '正在保存…',
    saveFailed: '没有保存成功，请重试。',
    provisioningTitle: '推理供给',
    provisioningDescription: '控制宿主为自定义模型补写思考强度与线方言的方式。更改即时生效，并保存在 DSH 设置中。',
    provisioningCaution: '请先确认你了解下面这些配置的作用再修改；如果不了解这些设置，请保持默认不要动。',
    provisioningLegend: '推理强度供给设置',
    enabledLabel: '推理强度供给',
    enabledDetail: '为缺少 reasoning 声明的自定义模型补写档位字典。关闭后只停止后续供给，不会回滚已写入的档位。',
    defaultDialectLabel: '默认线方言',
    defaultDialectDetail: '未单独覆盖的路由使用它；只对 api: openai-completions 路由翻译档位。',
    dialectNote: '线方言只在声明了 api: openai-completions 的路由上生效；其它协议由 pi-ai 内建映射，方言配置不参与线上翻译。',
    routesLabel: '路由覆盖',
    routesDetail: '为个别路由指定不同的线方言；未列出的路由沿用默认方言。',
    routesEmpty: '尚无路由覆盖，所有路由沿用默认方言。',
    routeName: '路由名',
    routeNamePlaceholder: '例如 my-gateway',
    routeDialect: '线方言',
    removeRoute: '删除路由覆盖',
    addRoute: '新增路由覆盖',
    revertRoutes: '还原',
    saveRoutes: '保存覆盖',
    routesUnsaved: '路由覆盖有未保存的修改。',
    routesErrorEmpty: '路由名不能为空。',
    routesErrorDuplicate: '路由名重复：{name}',
    debugReportLabel: '诊断报告',
    debugReportDetail: '开启后在宿主日志输出逐模型供给明细与逐请求档位追踪（搜索 effort-slider: [debug]）；默认关闭以减少日志。',
    fieldSaveFailed: '没有保存成功，请重试。',
    diagnosticsTitle: '诊断摘要',
    diagnosticsDescription: '根据当前保存的配置生成，可直接复制到问题反馈中；不包含会话内容或凭据。',
    copyDiagnostics: '复制排查信息',
    copied: '已复制到剪贴板。',
    copyFailed: '无法写入剪贴板，请手动选中上方文本后复制。',
    diagHint: '本卡片只汇总当前配置与客户端可见事实。逐模型供给结果与逐请求档位明细请开启 debugReport 后在宿主日志查看（搜索 effort-slider: [debug]）。',
    diagOn: '已开启',
    diagOff: '已关闭',
    diagNone: '（无）',
    memoryTitle: '模型档位记忆',
    memoryDescription: '记录每个模型上次成功使用的显式档位。当前会话未显式设置档位时，面板会给出「上次：<档位>」一键沿用按钮，不会自动写入；选择或重置为默认后清除该模型记忆。',
    memoryEmpty: '尚无模型档位记忆。',
    memoryRemove: '删除该模型记忆',
    memoryClearAll: '清空全部记忆',
    memoryClearConfirm: '确认清空全部记忆',
    memoryNote: '记忆只保存 provider、模型 id 与档位 id，不包含会话内容或凭据；上限 200 个模型。',
    shortcutsTitle: '快捷键',
    shortcutsDescription: '以下快捷键由 DSH 官方快捷键服务注册并保存在本机；可直接在这里查看当前键位、录制新组合键、恢复默认或解绑，无需前往其它设置页。',
    shortcutsLoading: '正在读取快捷键…',
    shortcutsUnavailable: '当前 DSH 未提供快捷键服务，暂时无法读取或自定义；默认快捷键仍可在页面使用。',
    shortcutRecord: '录制快捷键',
    shortcutRecording: '请按下新的组合键…（Esc 取消）',
    shortcutCancel: '取消录制',
    shortcutReset: '恢复默认',
    shortcutUnbind: '解绑',
    shortcutUnbound: '未绑定',
    shortcutCustom: '已自定义',
    shortcutSaving: '正在保存快捷键…',
    shortcutSaved: '快捷键已保存。',
    shortcutSaveFailed: '快捷键没有保存成功，请重试。',
    shortcutUnreadable: '当前快捷键偏好为只读（读取失败），暂时无法修改。',
    shortcutInvalid: '这个组合键不可用或不符合当前平台限制，请换一个组合。',
    shortcutConflict: '与其它命令冲突：{names}',
    shortcutDefaultHint: '默认键位：打开 / 收起 Primary+Alt+E，升档 Primary+Alt+]，降档 Primary+Alt+[，下一种样式 Primary+Alt+.，上一种样式 Primary+Alt+-（Windows / Linux 的 Primary 为 Ctrl，macOS 为 Command）；只在页面区域与面板自身控件内生效，其它输入框、编辑器、终端与模态层不触发；切换样式在「DSH 原生」下同样可用；Web Linux 默认未绑定，可按宿主允许的组合录制。',
    shortcutDetailOpen: '打开或收起推理强度面板；打开后焦点落到滑块。',
    shortcutDetailUp: '按当前模型档位顺序升一档；到顶、未就绪或写入失败不改变档位。',
    shortcutDetailDown: '按当前模型档位顺序降一档；到底、未就绪或写入失败不改变档位。',
    shortcutDetailStyleNext: '按上方样式卡片的顺序循环切换到下一种样式（17 种含 DSH 原生），立即生效并保存。',
    shortcutDetailStylePrev: '按上方样式卡片的顺序循环切换到上一种样式（17 种含 DSH 原生），立即生效并保存。',
    supportLabel: '项目支持',
    supportStar: '点个 Star ⭐',
    supportStarAria: '点个 Star ⭐（在新标签页中打开 GitHub 仓库）',
    supportIssue: '遇到问题？提 issue ↗',
    supportIssueAria: '遇到问题？提 issue（在新标签页中打开 GitHub Issues）',
  },
  en: {
    eyebrow: 'EFFORT SLIDER',
    title: 'Slider style',
    description: 'Choose how the reasoning effort level opens from the model menu. Changes apply immediately and are saved in DSH settings.',
    legend: 'Choose the reasoning effort control',
    loading: 'Loading settings…',
    unavailable: 'Slider settings are unavailable. Make sure the plugin is still active in this profile.',
    readOnly: 'These settings are currently read-only.',
    saving: 'Saving…',
    saveFailed: 'Could not save that change. Try again.',
    provisioningTitle: 'Provisioning',
    provisioningDescription: 'Control how the host fills in reasoning effort and wire dialects for custom models. Changes apply immediately and are saved in DSH settings.',
    provisioningCaution: 'Only change these settings if you understand what they do. If you are not sure, keep the defaults and leave them unchanged.',
    provisioningLegend: 'Reasoning effort provisioning',
    enabledLabel: 'Reasoning effort provisioning',
    enabledDetail: 'Fills in effort dictionaries for custom models that do not declare reasoning. Turning it off stops future provisioning only; dictionaries already written are not rolled back.',
    defaultDialectLabel: 'Default wire dialect',
    defaultDialectDetail: 'Used by routes without an override. Translates effort only on api: openai-completions routes.',
    dialectNote: 'Wire dialects only apply to routes declaring api: openai-completions. Native protocols use pi-ai built-in mapping, so the dialect setting has no wire effect there.',
    routesLabel: 'Per-route overrides',
    routesDetail: 'Assign a different wire dialect to individual routes. Unlisted routes keep the default dialect.',
    routesEmpty: 'No route overrides yet. Every route uses the default dialect.',
    routeName: 'Route name',
    routeNamePlaceholder: 'e.g. my-gateway',
    routeDialect: 'Wire dialect',
    removeRoute: 'Remove route override',
    addRoute: 'Add route override',
    revertRoutes: 'Revert',
    saveRoutes: 'Save overrides',
    routesUnsaved: 'Route overrides have unsaved changes.',
    routesErrorEmpty: 'Route name cannot be empty.',
    routesErrorDuplicate: 'Duplicate route name: {name}',
    debugReportLabel: 'Debug report',
    debugReportDetail: 'Logs a per-model provisioning report and per-request effort trace to the host log (search effort-slider: [debug]). Off by default to keep logs quiet.',
    fieldSaveFailed: 'Could not save that change. Try again.',
    diagnosticsTitle: 'Diagnostics summary',
    diagnosticsDescription: 'Generated from the currently saved settings. Copy it into a bug report; it never includes session content or credentials.',
    copyDiagnostics: 'Copy diagnostics',
    copied: 'Copied to clipboard.',
    copyFailed: 'Could not write to the clipboard. Select the text above and copy it manually.',
    diagHint: 'This card only summarizes the current configuration and facts visible to the client. For per-model provisioning results and per-request effort details, enable debugReport and check the host log (search effort-slider: [debug]).',
    diagOn: 'on',
    diagOff: 'off',
    diagNone: '(none)',
    memoryTitle: 'Model effort memory',
    memoryDescription: 'Remembers the last explicitly committed effort per model. When the current session has no explicit effort, the panel offers a one-click "Last: <level>" suggestion and never writes automatically; choosing or resetting to Default clears that model memory.',
    memoryEmpty: 'No model effort memory yet.',
    memoryRemove: 'Remove memory for this model',
    memoryClearAll: 'Clear all memory',
    memoryClearConfirm: 'Confirm clearing all memory',
    memoryNote: 'Memory stores only provider id, model id and effort id (no session content or credentials), capped at 200 models.',
    shortcutsTitle: 'Shortcuts',
    shortcutsDescription: 'These shortcuts are registered through the DSH official shortcut service and stored on this device. You can view the current keys here, record a new combination, restore defaults or unbind without leaving this page.',
    shortcutsLoading: 'Loading shortcuts…',
    shortcutsUnavailable: 'This DSH build does not provide the shortcuts service, so shortcuts cannot be read or customized here; the default shortcuts still work on the page.',
    shortcutRecord: 'Record shortcut',
    shortcutRecording: 'Press a new combination… (Esc cancels)',
    shortcutCancel: 'Cancel recording',
    shortcutReset: 'Restore default',
    shortcutUnbind: 'Unbind',
    shortcutUnbound: 'Unbound',
    shortcutCustom: 'Custom',
    shortcutSaving: 'Saving shortcut…',
    shortcutSaved: 'Shortcut saved.',
    shortcutSaveFailed: 'Could not save the shortcut. Try again.',
    shortcutUnreadable: 'Shortcut preferences are read-only (reading failed); editing is unavailable.',
    shortcutInvalid: 'This combination is unavailable or not allowed on this platform. Try another one.',
    shortcutConflict: 'Conflicts with another command: {names}',
    shortcutDefaultHint: 'Defaults: open / toggle Primary+Alt+E, increase Primary+Alt+], decrease Primary+Alt+[, next style Primary+Alt+., previous style Primary+Alt+- (Primary is Ctrl on Windows/Linux and Command on macOS). They fire only on the page region or inside the panel’s own controls, never in other inputs, editors, terminals or over modals. Style switching also works in DSH native mode so you can switch back. Web Linux stays unbound by default; record a combination allowed by the host.',
    shortcutDetailOpen: 'Open or toggle the reasoning effort panel; focus moves to the slider when opened.',
    shortcutDetailUp: 'Step up one level in the current model order; no change at the top, before ready, or when a write is rejected.',
    shortcutDetailDown: 'Step down one level in the current model order; no change at the bottom, before ready, or when a write is rejected.',
    shortcutDetailStyleNext: 'Cycle to the next slider style in the card order above (all 17, including DSH native); applies and saves immediately.',
    shortcutDetailStylePrev: 'Cycle to the previous slider style in the card order above (all 17, including DSH native); applies and saves immediately.',
    supportLabel: 'Project support',
    supportStar: 'Star on GitHub ⭐',
    supportStarAria: 'Star on GitHub (opens the repository in a new tab)',
    supportIssue: 'Report an issue ↗',
    supportIssueAria: 'Report an issue (opens GitHub Issues in a new tab)',
  },
} as const

const isZhUi = (): boolean => {
  const lang = (document.documentElement?.lang || navigator.language || '').trim()
  return /^zh([_-]|$)/i.test(lang)
}

/** 方言在设置界面里的双语名称与一句线级效果（与 README 方言表一致）。 */
const DIALECT_COPY: Record<WireDialect, { zhName: string; enName: string; zhEffect: string; enEffect: string }> = {
  effort: {
    zhName: 'effort · OpenAI 风格', enName: 'effort · OpenAI style',
    zhEffect: 'reasoning_effort：low / medium / high / max', enEffect: 'reasoning_effort: low / medium / high / max',
  },
  deepseek: {
    zhName: 'deepseek · 深度思考', enName: 'deepseek · thinking toggle',
    zhEffect: 'thinking:{type} + reasoning_effort', enEffect: 'thinking:{type} + reasoning_effort',
  },
  openrouter: {
    zhName: 'openrouter · 归一格式', enName: 'openrouter · normalized',
    zhEffect: 'reasoning: { effort }，off 映射为 none', enEffect: 'reasoning: { effort }, off maps to none',
  },
  together: {
    zhName: 'together · reasoning', enName: 'together · reasoning',
    zhEffect: 'reasoning.enabled + 可选 effort', enEffect: 'reasoning.enabled + optional effort',
  },
  zai: {
    zhName: 'zai · thinking', enName: 'zai · thinking',
    zhEffect: 'thinking:{type} + 可选 effort', enEffect: 'thinking:{type} + optional effort',
  },
  qwen: {
    zhName: 'qwen · 思考开关', enName: 'qwen · thinking switch',
    zhEffect: 'enable_thinking 开关', enEffect: 'enable_thinking toggle',
  },
  'string-thinking': {
    zhName: 'string-thinking · 字符串', enName: 'string-thinking · string',
    zhEffect: 'thinking 字符串', enEffect: 'thinking string',
  },
  'ant-ling': {
    zhName: 'ant-ling · 字符串', enName: 'ant-ling · string',
    zhEffect: 'reasoning.effort 字符串', enEffect: 'reasoning.effort string',
  },
}

type RouteRow = { id: number; key: string; dialect: WireDialect }
let nextRouteRowId = 0

function routeRowsFrom(routes: Record<string, WireDialect>): RouteRow[] {
  return Object.entries(routes).map(([key, dialect]) => ({ id: ++nextRouteRowId, key, dialect }))
}

type RoutesCheck =
  | { ok: true; routes: Record<string, WireDialect> }
  | { ok: false; error: 'empty-name' }
  | { ok: false; error: 'duplicate-name'; name: string }

/** 路由覆盖草稿校验：名称去首尾空白后非空且不可重复；空列表合法（清空全部覆盖）。 */
function checkRouteRows(rows: ReadonlyArray<RouteRow>): RoutesCheck {
  const entries: Array<[string, WireDialect]> = []
  const seen = new Set<string>()
  for (const row of rows) {
    const name = row.key.trim()
    if (name.length === 0) return { ok: false, error: 'empty-name' }
    if (seen.has(name)) return { ok: false, error: 'duplicate-name', name }
    seen.add(name)
    entries.push([name, row.dialect])
  }
  return { ok: true, routes: Object.fromEntries(entries) }
}

/** 路由表的顺序无关规范形式，用来判断草稿是否真的改动过（尾随空白不算改动）。 */
function canonicalEntries(entries: ReadonlyArray<readonly [string, WireDialect]>): string {
  return JSON.stringify([...entries].sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0)))
}

const OPTIONS: ReadonlyArray<{
  id: SliderStyle
  zhName: string
  enName: string
  zhDetail: string
  enDetail: string
  preview: string | undefined
}> = [
  {
    id: 'fire', preview: css.previewFire,
    zhName: SLIDER_STYLE_NAMES.fire.zh, enName: SLIDER_STYLE_NAMES.fire.en,
    zhDetail: '原版样式 · 紫色辉光、WebGL 火焰与无级拖动', enDetail: 'Original look · purple glow, WebGL fire and continuous drag',
  },
  {
    id: 'claude', preview: css.previewClaude,
    zhName: SLIDER_STYLE_NAMES.claude.zh, enName: SLIDER_STYLE_NAMES.claude.en,
    zhDetail: '点阵刻度 · 简洁轨道、填充与胶囊形滑块', enDetail: 'Luminous matrix · quiet track, fill and pill-shaped knob',
  },
  {
    id: 'native', preview: css.previewNative,
    zhName: SLIDER_STYLE_NAMES.native.zh, enName: SLIDER_STYLE_NAMES.native.en,
    zhDetail: '不接管菜单 · 使用 DSH 自带的推理等级选项', enDetail: 'No menu takeover · DSH’s own reasoning effort choices',
  },
  {
    id: 'ripple', preview: css.previewRipple,
    zhName: SLIDER_STYLE_NAMES.ripple.zh, enName: SLIDER_STYLE_NAMES.ripple.en,
    zhDetail: '确认新档时释放分级涟漪 · 光环、火花与扫光逐级增强，最高档展开能量矩阵', enDetail: 'Tiered ripple on confirming a new level · halos, sparks and sweeps grow stronger up to an apex energy matrix',
  },
  {
    id: 'codex', preview: css.previewCodex,
    zhName: SLIDER_STYLE_NAMES.codex.zh, enName: SLIDER_STYLE_NAMES.codex.en,
    zhDetail: '蓝紫渐变轨道 · 白色圆钮、星点流动与最高档绽光', enDetail: 'Blue–purple gradient track · white round knob, drifting stars and a max-level glow',
  },
  {
    id: 'aurora', preview: css.previewAurora,
    zhName: SLIDER_STYLE_NAMES.aurora.zh, enName: SLIDER_STYLE_NAMES.aurora.en,
    zhDetail: '青蓝到靛紫的极光轨道 · 柔光填充与最高档短促扫光',
    enDetail: 'Cyan-to-violet aurora rail · luminous fill with a short apex sweep',
  },
  {
    id: 'pixel', preview: css.previewPixel,
    zhName: SLIDER_STYLE_NAMES.pixel.zh, enName: SLIDER_STYLE_NAMES.pixel.en,
    zhDetail: '像素网格 · 分段填充、方形旋钮与随档位加速的扫描线',
    enDetail: 'Pixel grid · stepped fill, square knob and a scanline that speeds up with effort',
  },
  {
    id: 'coral', preview: css.previewCoral,
    zhName: SLIDER_STYLE_NAMES.coral.zh, enName: SLIDER_STYLE_NAMES.coral.en,
    zhDetail: '带刻度的珊瑚圆钮 · 暖色渐变轨道与切档扩散波纹',
    enDetail: 'Ticked coral knob · warm gradient rail with a ripple when a tier is committed',
  },
  {
    id: 'inset', preview: css.previewInset,
    zhName: SLIDER_STYLE_NAMES.inset.zh, enName: SLIDER_STYLE_NAMES.inset.en,
    zhDetail: '内嵌凹槽 · 凸起按键、按压反馈与亮暗主题适配',
    enDetail: 'Recessed groove · convex key with pressed feedback for light and dark themes',
  },
  {
    id: 'orbit', preview: css.previewOrbit,
    zhName: SLIDER_STYLE_NAMES.orbit.zh, enName: SLIDER_STYLE_NAMES.orbit.en,
    zhDetail: '蓝紫轨道节点 · 随旋钮移动的光环与最高档双环',
    enDetail: 'Blue-violet node · orbit ring follows the knob, with a second orbit at max',
  },
  {
    id: 'glass', preview: css.previewGlass,
    zhName: SLIDER_STYLE_NAMES.glass.zh, enName: SLIDER_STYLE_NAMES.glass.en,
    zhDetail: '磨砂玻璃胶囊 · 蓝紫粉渐变光轨与折射高光',
    enDetail: 'Frosted capsule · blue-violet-pink light rail with glass highlights',
  },
  {
    id: 'vinyl', preview: css.previewVinyl,
    zhName: SLIDER_STYLE_NAMES.vinyl.zh, enName: SLIDER_STYLE_NAMES.vinyl.en,
    zhDetail: '琥珀金沟槽与暖色封套 · 随档位加快扫光的黑胶旋钮',
    enDetail: 'Brushed amber grooves on a warm sleeve · a miniature vinyl knob with faster glints at higher levels',
  },
  {
    id: 'ink', preview: css.previewInk,
    zhName: SLIDER_STYLE_NAMES.ink.zh, enName: SLIDER_STYLE_NAMES.ink.en,
    zhDetail: '宣纸纹理 · 墨迹渐变轨道、朱砂印章方钮与柔和呼吸的墨晕',
    enDetail: 'Xuan-paper grain · ink-wash rail, carved cinnabar seal knob and a softly breathing ink halo',
  },
  {
    id: 'tide', preview: css.previewTide,
    zhName: SLIDER_STYLE_NAMES.tide.zh, enName: SLIDER_STYLE_NAMES.tide.en,
    zhDetail: '深海青碧轨道 · 流动浪花高光、海玻璃卵石与随旋钮上浮的气泡',
    enDetail: 'Deep-sea teal rail · flowing foam highlights, a sea-glass pebble and bubbles rising around the knob',
  },
  {
    id: 'origami', preview: css.previewOrigami,
    zhName: SLIDER_STYLE_NAMES.origami.zh, enName: SLIDER_STYLE_NAMES.origami.en,
    zhDetail: '和纸折面 · 彩纸渐变轨道、风筝形切面旋钮与最高档棱光',
    enDetail: 'Layered paper planes · faceted ribbon rail, gem-cut kite knob and an iridescent apex sweep',
  },
  {
    id: 'fish', preview: css.previewFish,
    zhName: SLIDER_STYLE_NAMES.fish.zh, enName: SLIDER_STYLE_NAMES.fish.en,
    zhDetail: '蓝描边海槽 · 大头贴纸滑钮、鲸尾气泡与柔光，长按把它拎起来',
    enDetail: 'Blue-outlined rail · die-cut portrait sticker knob with whale tail, bubbles and sheen; hold to pick it up',
  },
  {
    id: 'whale', preview: css.previewWhale,
    zhName: SLIDER_STYLE_NAMES.whale.zh, enName: SLIDER_STYLE_NAMES.whale.en,
    zhDetail: '鲸鱼胶囊轨道 · 浪花星光填充、摆尾水滴与停靠小鲸鱼，拖动即跟手预览',
    enDetail: 'Whale capsule rail · wave-and-sparkle fill, bow-tied tail and a bobbing whale that tracks the drag',
  },
]

const UNAVAILABLE_SHORTCUT_SNAPSHOT: ShortcutSettingsSnapshot = {
  status: 'unavailable',
  commands: [],
  canEdit: false,
  notice: null,
}

/** 设置页在未注入快捷键服务时的只读兜底，保证 useSyncExternalStore 始终有稳定快照。 */
const UNAVAILABLE_SHORTCUTS_ADAPTER: ShortcutsSettingsAdapter = {
  getSnapshot: () => UNAVAILABLE_SHORTCUT_SNAPSHOT,
  subscribe: () => () => {},
  describeBinding: () => ({ binding: null, keys: [], issue: 'unsupported-key', conflicts: [] }),
  setBinding: async () => ({ ok: false, status: 'unavailable' }),
  resetBinding: async () => ({ ok: false, status: 'unavailable' }),
  setRecording: () => {},
  refresh: () => {},
}

const SHORTCUT_ROWS: ReadonlyArray<{
  id: string
  zhName: string
  enName: string
  detailKey: 'shortcutDetailOpen' | 'shortcutDetailUp' | 'shortcutDetailDown' | 'shortcutDetailStyleNext' | 'shortcutDetailStylePrev'
}> = [
  {
    id: EFFORT_SHORTCUT_IDS.open,
    zhName: '打开 / 收起推理强度面板',
    enName: 'Open / toggle reasoning effort panel',
    detailKey: 'shortcutDetailOpen',
  },
  {
    id: EFFORT_SHORTCUT_IDS.up,
    zhName: '推理强度升一档',
    enName: 'Increase reasoning effort',
    detailKey: 'shortcutDetailUp',
  },
  {
    id: EFFORT_SHORTCUT_IDS.down,
    zhName: '推理强度降一档',
    enName: 'Decrease reasoning effort',
    detailKey: 'shortcutDetailDown',
  },
  {
    id: EFFORT_SHORTCUT_IDS.styleNext,
    zhName: '切换到下一种滑块样式',
    enName: 'Switch to next slider style',
    detailKey: 'shortcutDetailStyleNext',
  },
  {
    id: EFFORT_SHORTCUT_IDS.stylePrev,
    zhName: '切换到上一种滑块样式',
    enName: 'Switch to previous slider style',
    detailKey: 'shortcutDetailStylePrev',
  },
]

const MODIFIER_KEY_CODES = new Set([
  'ControlLeft', 'ControlRight', 'AltLeft', 'AltRight', 'ShiftLeft', 'ShiftRight',
  'MetaLeft', 'MetaRight', 'CapsLock', 'AltGraph', 'OSLeft', 'OSRight',
])

/**
 * DSH presentBinding().keys 在 Windows 平台已把 '+' 分隔符作为数组元素返回
 * （例如 ['Ctrl', '+', 'Alt', '+', '=']），macOS 则是不带分隔符的符号数组。
 * 统一渲染成单行可读键位，避免再次 join(' + ') 出现「Ctrl + + + Alt + + + =」。
 */
function formatShortcutKeys(keys: readonly string[]): string {
  if (keys.length === 0) return ''
  return keys.includes('+') ? keys.join(' ') : keys.join(' + ')
}

/**
 * 插件设置页内的快捷键管理区：展示 DSH shortcuts.catalog 中的当前键位，
 * 支持录制新组合键（经官方 edit + revision 持久化）、恢复默认与解绑。
 */
function ShortcutSettingsSection({ uid, t, isZh, shortcuts }: {
  uid: string
  t: (typeof STRINGS)[keyof typeof STRINGS]
  isZh: boolean
  shortcuts?: ShortcutsSettingsAdapter
}): ReactElement {
  const adapter = shortcuts ?? UNAVAILABLE_SHORTCUTS_ADAPTER
  const subscribe = useCallback((listener: () => void) => adapter.subscribe(listener), [adapter])
  const getSnapshot = useCallback(() => adapter.getSnapshot(), [adapter])
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getSnapshot)
  const [recordingId, setRecordingId] = useState<string | null>(null)
  const [savingId, setSavingId] = useState<string | null>(null)
  const [message, setMessage] = useState<{ kind: 'status' | 'error'; text: string } | null>(null)
  const alive = useRef(true)
  useEffect(() => () => {
    alive.current = false
  }, [])
  const rowLabel = (id: string): string => {
    const row = SHORTCUT_ROWS.find((entry) => entry.id === id)
    return row === undefined ? id : isZh ? row.zhName : row.enName
  }
  useEffect(() => {
    if (recordingId === null) return
    adapter.setRecording(true)
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.isComposing || event.repeat) return
      event.preventDefault()
      event.stopPropagation()
      if (typeof event.stopImmediatePropagation === 'function') event.stopImmediatePropagation()
      if (event.key === 'Escape') {
        setRecordingId(null)
        setMessage(null)
        return
      }
      if (event.code === '' || MODIFIER_KEY_CODES.has(event.code)) return
      const modifiers: EffortShortcutModifier[] = []
      if (event.ctrlKey) modifiers.push('control')
      if (event.metaKey) modifiers.push('meta')
      if (event.altKey) modifiers.push('alt')
      if (event.shiftKey) modifiers.push('shift')
      const binding: EffortShortcutBinding = { code: event.code, modifiers }
      const described = adapter.describeBinding(binding)
      if (described.issue !== null) {
        setMessage({ kind: 'error', text: t.shortcutInvalid })
        return
      }
      const conflicts = described.conflicts.filter((id) => id !== recordingId)
      if (conflicts.length > 0) {
        setMessage({ kind: 'error', text: t.shortcutConflict.replace('{names}', conflicts.map(rowLabel).join(', ')) })
        return
      }
      const commandId = recordingId
      setRecordingId(null)
      setSavingId(commandId)
      setMessage({ kind: 'status', text: t.shortcutSaving })
      void adapter.setBinding(commandId, binding).then((result) => {
        if (!alive.current) return
        setSavingId(null)
        if (result.ok) {
          setMessage({ kind: 'status', text: t.shortcutSaved })
          return
        }
        const conflictNames = (result.conflicts ?? []).filter((id) => id !== commandId).map(rowLabel)
        setMessage({
          kind: 'error',
          text: result.status === 'conflict' && conflictNames.length > 0
            ? t.shortcutConflict.replace('{names}', conflictNames.join(', '))
            : t.shortcutSaveFailed,
        })
      })
    }
    window.addEventListener('keydown', onKeyDown, true)
    return () => {
      window.removeEventListener('keydown', onKeyDown, true)
      adapter.setRecording(false)
    }
  }, [recordingId, adapter, t, isZh])

  const startRecording = (id: string): void => {
    if (!snapshot.canEdit || savingId !== null || recordingId !== null) return
    setMessage(null)
    setRecordingId(id)
  }
  const cancelRecording = (): void => {
    setRecordingId(null)
    setMessage(null)
  }
  const runEdit = async (id: string, action: 'reset' | 'unbind'): Promise<void> => {
    if (!snapshot.canEdit || savingId !== null || recordingId !== null) return
    setSavingId(id)
    setMessage({ kind: 'status', text: t.shortcutSaving })
    const outcome = action === 'reset' ? await adapter.resetBinding(id) : await adapter.setBinding(id, null)
    if (!alive.current) return
    setSavingId(null)
    setMessage(outcome.ok ? { kind: 'status', text: t.shortcutSaved } : { kind: 'error', text: t.shortcutSaveFailed })
  }
  const busy = savingId !== null
  return (
    <section className={css.section} aria-labelledby={`${uid}-shortcuts`} data-effort-settings-section="shortcuts">
      <h3 id={`${uid}-shortcuts`} className={css.sectionTitle}>{t.shortcutsTitle}</h3>
      <p className={css.sectionDescription}>{t.shortcutsDescription}</p>
      <div className={css.card} aria-busy={snapshot.status === 'loading' || busy}>
        {snapshot.status === 'loading' ? (
          <p className={css.routesEmpty}>{t.shortcutsLoading}</p>
        ) : snapshot.status === 'unavailable' ? (
          <p className={css.routesEmpty}>{t.shortcutsUnavailable}</p>
        ) : (
          <>
            <ul className={css.shortcutList}>
              {SHORTCUT_ROWS.map((row) => {
                const view = snapshot.commands.find((entry) => entry.id === row.id)
                const keys = view?.keys ?? []
                const recording = recordingId === row.id
                const saving = savingId === row.id
                const label = isZh ? row.zhName : row.enName
                const canEditRow = snapshot.canEdit && view !== undefined && !busy
                return (
                  <li key={row.id} className={css.shortcutItem} data-effort-shortcut-row={row.id}>
                    <div className={css.shortcutCopy}>
                      <span className={css.controlLabel}>{label}</span>
                      <span className={css.controlDetail}>{t[row.detailKey]}</span>
                    </div>
                    <span className={css.shortcutKeys} data-effort-shortcut-keys={row.id} data-recording={recording || undefined}>
                      {recording ? t.shortcutRecording : keys.length > 0 ? formatShortcutKeys(keys) : t.shortcutUnbound}
                      {view?.modified === true && !recording && (
                        <span className={css.shortcutBadge}>{t.shortcutCustom}</span>
                      )}
                    </span>
                    <div className={css.shortcutActions}>
                      {recording ? (
                        <button type="button" className={css.shortcutButton} onClick={cancelRecording}>
                          {t.shortcutCancel}
                        </button>
                      ) : (
                        <button
                          type="button"
                          className={`${css.shortcutButton} ${css.shortcutButtonPrimary}`}
                          disabled={!canEditRow || recordingId !== null || saving}
                          aria-label={`${t.shortcutRecord}：${label}`}
                          onClick={() => startRecording(row.id)}
                        >
                          {t.shortcutRecord}
                        </button>
                      )}
                      <button
                        type="button"
                        className={css.shortcutButton}
                        disabled={!canEditRow || recordingId !== null || view?.modified !== true}
                        aria-label={`${t.shortcutReset}：${label}`}
                        onClick={() => { void runEdit(row.id, 'reset') }}
                      >
                        {t.shortcutReset}
                      </button>
                      <button
                        type="button"
                        className={css.shortcutButton}
                        disabled={!canEditRow || recordingId !== null || keys.length === 0}
                        aria-label={`${t.shortcutUnbind}：${label}`}
                        onClick={() => { void runEdit(row.id, 'unbind') }}
                      >
                        {t.shortcutUnbind}
                      </button>
                    </div>
                  </li>
                )
              })}
            </ul>
            <p className={css.dialectNote}>{t.shortcutDefaultHint}</p>
            {snapshot.notice === 'unreadable' && <p className={css.inlineError}>{t.shortcutUnreadable}</p>}
            {message !== null && (
              <p
                className={`${css.message}${message.kind === 'error' ? ` ${css.messageError}` : ''}`}
                role={message.kind === 'error' ? 'alert' : 'status'}
                aria-live={message.kind === 'error' ? 'assertive' : 'polite'}
              >
                {message.text}
              </p>
            )}
          </>
        )}
      </div>
    </section>
  )
}

/**
 * Render the Effort slider appearance form in DSH Settings and on the plugin page.
 * @param props.form - shared ConfigForm for this plugin's Host entry.
 * @param props.shortcuts - adapter over the official DSH shortcuts catalog/edit service.
 */
export function EffortSettingsPage({ form, shortcuts }: {
  form: SliderStyleSettingsForm
  shortcuts?: ShortcutsSettingsAdapter
}): ReactElement {
  const isZh = isZhUi()
  const t = STRINGS[isZh ? 'zh' : 'en']
  const uid = useId()
  const descriptionId = `${uid}-description`
  const messageId = `${uid}-message`
  const groupName = `${uid}-style`
  const subscribe = useCallback((listener: () => void) => form.subscribe(listener), [form])
  const getSnapshot = useCallback(() => form.getSnapshot(), [form])
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getSnapshot)
  const [pendingStyle, setPendingStyle] = useState<SliderStyle | null>(null)
  const [saveFailed, setSaveFailed] = useState(false)
  const [pendingField, setPendingField] = useState<EffortSettingsField | null>(null)
  const [fieldSaveFailed, setFieldSaveFailed] = useState(false)
  // 简单字段保存期间的乐观显示值：避免受控控件在 host 回包前弹回旧值；
  // 保存成功或失败并在 finally 清掉后，以 ConfigForm 快照相值为准。
  const [optimisticSimple, setOptimisticSimple] = useState<{
    enabled?: boolean
    defaultDialect?: WireDialect
    debugReport?: boolean
  }>({})
  const [routesAttempted, setRoutesAttempted] = useState(false)
  const [memorySaveFailed, setMemorySaveFailed] = useState(false)
  const [memoryClearArmed, setMemoryClearArmed] = useState(false)
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle')
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const alive = useRef(true)
  useEffect(() => () => {
    alive.current = false
    if (copyTimerRef.current !== null) clearTimeout(copyTimerRef.current)
  }, [])

  const ready = snapshot.status === 'ready'
  const writable = ready && snapshot.writable === true
  const record = typeof snapshot.value === 'object' && snapshot.value !== null
    ? snapshot.value as Record<string, unknown> : undefined
  const config = normalizeRuntimeConfig(record)
  const currentStyle = ready ? normalizeSliderStyle(record?.sliderStyle) : undefined
  const rememberedEfforts = normalizeRememberedEfforts(record?.rememberedEfforts)
  const memoryEntries = Object.entries(rememberedEfforts)
    .flatMap(([provider, models]) => Object.entries(models).map(([model, effortId]) => ({ provider, model, effortId })))
    .sort((left, right) => `${left.provider}\u0000${left.model}`.localeCompare(`${right.provider}\u0000${right.model}`))
  const shownEnabled = optimisticSimple.enabled ?? config.enabled
  const shownDefaultDialect = optimisticSimple.defaultDialect ?? config.defaultDialect
  const shownDebugReport = optimisticSimple.debugReport ?? config.debugReport
  const [routeRows, setRouteRows] = useState<RouteRow[]>(() => routeRowsFrom(config.routes))
  const persistedRoutesJson = JSON.stringify(config.routes)
  const lastPersistedRoutesRef = useRef(persistedRoutesJson)
  const routeCheck = checkRouteRows(routeRows)
  const routesDirty = canonicalEntries(routeRows.map((row) => [row.key.trim(), row.dialect] as const))
    !== canonicalEntries(Object.entries(config.routes))

  // 宿主其它入口（或配置文件）改动 routes 时，仅在本地没有未保存草稿时同步草稿。
  // 已保存成功后 routesDirty 归零，草稿保留刚写入的规整结果（键名已去空白）。
  useEffect(() => {
    if (lastPersistedRoutesRef.current === persistedRoutesJson) return
    lastPersistedRoutesRef.current = persistedRoutesJson
    if (!routesDirty) setRouteRows(routeRowsFrom(JSON.parse(persistedRoutesJson) as Record<string, WireDialect>))
  }, [persistedRoutesJson, routesDirty])

  const busy = pendingStyle !== null || pendingField !== null
  const disabled = !writable || busy
  const selectedStyle = pendingStyle ?? currentStyle

  let message = ''
  if (snapshot.status === 'loading') message = t.loading
  else if (snapshot.status === 'unavailable') message = t.unavailable
  else if (!writable) message = t.readOnly
  else if (pendingStyle !== null) message = t.saving
  else if (saveFailed) message = t.saveFailed

  const choose = async (style: SliderStyle): Promise<void> => {
    if (disabled || style === currentStyle) return
    setPendingStyle(style)
    setSaveFailed(false)
    try {
      const accepted = await form.set('sliderStyle', style)
      if (accepted) console.info(`[effort-slider] slider style selected: ${style}`)
      if (alive.current && !accepted) setSaveFailed(true)
    } catch (error) {
      console.warn('[effort-slider] slider style save failed:', error)
      if (alive.current) setSaveFailed(true)
    } finally {
      if (alive.current) setPendingStyle(null)
    }
  }

  type SimpleSettingField = 'enabled' | 'defaultDialect' | 'debugReport'
  const saveSetting = async <K extends SimpleSettingField>(field: K, value: EffortRuntimeConfig[K]): Promise<void> => {
    if (disabled) return
    setPendingField(field)
    setFieldSaveFailed(false)
    setOptimisticSimple((prev) => field === 'enabled'
      ? { ...prev, enabled: value as boolean }
      : field === 'defaultDialect'
        ? { ...prev, defaultDialect: value as WireDialect }
        : { ...prev, debugReport: value as boolean })
    try {
      const accepted = await form.set(field, value)
      if (alive.current && !accepted) setFieldSaveFailed(true)
    } catch (error) {
      console.warn(`[effort-slider] ${field} save failed:`, error)
      if (alive.current) setFieldSaveFailed(true)
    } finally {
      if (alive.current) {
        setPendingField(null)
        setOptimisticSimple((prev) => {
          const next = { ...prev }
          delete next[field]
          return next
        })
      }
    }
  }

  const addRoute = (): void => {
    if (disabled) return
    setRouteRows((rows) => [...rows, { id: ++nextRouteRowId, key: '', dialect: config.defaultDialect }])
  }

  const revertRoutes = (): void => {
    if (disabled || !routesDirty) return
    setRouteRows(routeRowsFrom(JSON.parse(persistedRoutesJson) as Record<string, WireDialect>))
    setRoutesAttempted(false)
    setFieldSaveFailed(false)
  }

  const saveRoutes = async (): Promise<void> => {
    setRoutesAttempted(true)
    const checked = checkRouteRows(routeRows)
    if (disabled || !routesDirty || !checked.ok) return
    setPendingField('routes')
    setFieldSaveFailed(false)
    try {
      const accepted = await form.set('routes', checked.routes)
      if (!alive.current) return
      if (accepted) {
        setRouteRows((rows) => rows.map((row) => ({ ...row, key: row.key.trim() })))
        setRoutesAttempted(false)
      } else {
        setFieldSaveFailed(true)
      }
    } catch (error) {
      console.warn('[effort-slider] routes save failed:', error)
      if (alive.current) setFieldSaveFailed(true)
    } finally {
      if (alive.current) setPendingField(null)
    }
  }

  const dialectName = (id: WireDialect): string => (isZh ? DIALECT_COPY[id].zhName : DIALECT_COPY[id].enName)
  const dialectEffect = (id: WireDialect): string => (isZh ? DIALECT_COPY[id].zhEffect : DIALECT_COPY[id].enEffect)

  const routesSummary = Object.keys(config.routes).length === 0
    ? t.diagNone
    : Object.entries(config.routes).map(([name, dialect]) => `${name}=${dialect}`).join(', ')
  const diagnosticText = isZh
    ? [
        '[dsh-effort-slider] 诊断摘要',
        `滑块样式 (sliderStyle): ${currentStyle ?? '—'}`,
        `推理供给 (enabled): ${config.enabled ? t.diagOn : t.diagOff}`,
        `默认线方言 (defaultDialect): ${config.defaultDialect}`,
        `路由覆盖 (routes): ${routesSummary}`,
        `诊断报告 (debugReport): ${config.debugReport ? t.diagOn : t.diagOff}`,
        '说明: 线方言仅在 api: openai-completions 路由生效；逐模型供给明细与逐请求档位追踪见开启 debugReport 后的宿主日志（搜索 effort-slider: [debug]）。',
      ].join('\n')
    : [
        '[dsh-effort-slider] Diagnostics',
        `sliderStyle: ${currentStyle ?? '—'}`,
        `enabled: ${config.enabled ? t.diagOn : t.diagOff}`,
        `defaultDialect: ${config.defaultDialect}`,
        `routes: ${routesSummary}`,
        `debugReport: ${config.debugReport ? t.diagOn : t.diagOff}`,
        'Note: wire dialects apply only on api: openai-completions routes; per-model provisioning details and per-request effort traces live in the host log after enabling debugReport (search effort-slider: [debug]).',
      ].join('\n')

  const copyDiagnostic = async (): Promise<void> => {
    let ok = false
    try {
      const clipboard = window.navigator?.clipboard
      if (clipboard !== undefined && typeof clipboard.writeText === 'function') {
        await clipboard.writeText(diagnosticText)
        ok = true
      }
    } catch {
      ok = false
    }
    if (!ok && typeof document.execCommand === 'function') {
      try {
        const area = document.createElement('textarea')
        area.value = diagnosticText
        area.setAttribute('readonly', '')
        area.style.cssText = 'position:fixed;top:-1000px;left:-1000px;opacity:0'
        document.body.appendChild(area)
        area.select()
        ok = document.execCommand('copy')
        area.remove()
      } catch {
        ok = false
      }
    }
    if (!alive.current) return
    setCopyState(ok ? 'copied' : 'failed')
    if (copyTimerRef.current !== null) clearTimeout(copyTimerRef.current)
    copyTimerRef.current = setTimeout(() => {
      if (alive.current) setCopyState('idle')
    }, 2500)
  }

  const provisioningPending = pendingField === 'enabled' || pendingField === 'defaultDialect'
    || pendingField === 'routes' || pendingField === 'debugReport'
  const provisioningMessage = fieldSaveFailed ? t.fieldSaveFailed : provisioningPending ? t.saving : ''
  const memoryMessage = memorySaveFailed ? t.fieldSaveFailed : pendingField === 'rememberedEfforts' ? t.saving : ''
  const routeErrorText = routesAttempted && !routeCheck.ok
    ? routeCheck.error === 'empty-name'
      ? t.routesErrorEmpty
      : t.routesErrorDuplicate.replace('{name}', routeCheck.name)
    : ''

  const persistMemory = async (next: RememberedEfforts, onAccepted?: () => void): Promise<void> => {
    if (disabled) return
    setPendingField('rememberedEfforts')
    setMemorySaveFailed(false)
    try {
      const accepted = await form.set('rememberedEfforts', next)
      if (alive.current && accepted) onAccepted?.()
      if (alive.current && !accepted) setMemorySaveFailed(true)
    } catch (error) {
      console.warn('[effort-slider] remembered efforts save failed:', error)
      if (alive.current) setMemorySaveFailed(true)
    } finally {
      if (alive.current) setPendingField(null)
    }
  }

  const removeMemoryEntry = async (provider: string, model: string): Promise<void> => {
    if (disabled) return
    const next = withRememberedEffort(rememberedEfforts, provider, model, null)
    if (next === null) return
    setMemoryClearArmed(false)
    await persistMemory(next)
  }

  const clearAllMemory = async (): Promise<void> => {
    if (disabled || memoryEntries.length === 0) return
    if (!memoryClearArmed) {
      setMemorySaveFailed(false)
      setMemoryClearArmed(true)
      return
    }
    await persistMemory({}, () => setMemoryClearArmed(false))
  }

  return (
    <div className={css.page} data-effort-settings="true" data-current-style={currentStyle ?? ''}>
      <header className={css.header}>
        <div className={css.eyebrow}>{t.eyebrow}</div>
        <h2 className={css.title}>{t.title}</h2>
        <p id={descriptionId} className={css.description}>{t.description}</p>
      </header>
      <div className={css.card} aria-busy={pendingStyle !== null || snapshot.status === 'loading'}>
        <fieldset className={css.fieldset} disabled={disabled} aria-describedby={descriptionId}>
          <legend className={css.legend}>{t.legend}</legend>
          <div className={css.options}>
            {OPTIONS.map((option) => {
              const selected = selectedStyle === option.id
              return (
                <label
                  key={option.id}
                  className={css.option}
                  data-effort-style-option={option.id}
                  data-selected={selected || undefined}
                >
                  <input
                    type="radio"
                    className={css.radio}
                    name={groupName}
                    value={option.id}
                    checked={selected}
                    onChange={() => { void choose(option.id) }}
                  />
                  <span
                    className={`${css.preview} ${option.preview}`}
                    style={option.id === 'fish' ? ({
                      '--fish-preview-idle': `url("${fishPreviewIdle}")`,
                      '--fish-preview-sparks': `url("${fishPreviewSparks}")`,
                    } as CSSProperties) : option.id === 'whale' ? ({
                      '--whale-preview-head': `url("${whalePreviewHead}")`,
                      '--whale-preview-tail': `url("${whalePreviewTail}")`,
                    } as CSSProperties) : undefined}
                    aria-hidden="true"
                  />
                  <span className={css.copy}>
                    <span className={css.optionName}>{isZh ? option.zhName : option.enName}</span>
                    <span className={css.optionDetail}>{isZh ? option.zhDetail : option.enDetail}</span>
                  </span>
                </label>
              )
            })}
          </div>
        </fieldset>
        <p
          id={messageId}
          className={`${css.message}${saveFailed ? ` ${css.messageError}` : ''}`}
          role={saveFailed ? 'alert' : 'status'}
          aria-live={saveFailed ? 'assertive' : 'polite'}
        >
          {message}
        </p>
      </div>

      <ShortcutSettingsSection uid={uid} t={t} isZh={isZh} shortcuts={shortcuts} />

      <section className={css.section} aria-labelledby={`${uid}-provisioning`} data-effort-settings-section="provisioning">
        <h3 id={`${uid}-provisioning`} className={css.sectionTitle}>{t.provisioningTitle}</h3>
        <p className={css.sectionDescription}>{t.provisioningDescription}</p>
        <p className={css.cautionNotice} role="note" data-effort-provisioning-notice="true">{t.provisioningCaution}</p>
        <div className={css.card} aria-busy={pendingField !== null}>
          <fieldset className={css.fieldset} disabled={disabled}>
            <legend className={css.legend}>{t.provisioningLegend}</legend>
            <div className={css.rows}>
              <label className={css.switchRow} data-effort-setting="enabled">
                <span className={css.switchCopy}>
                  <span id={`${uid}-enabled-label`} className={css.controlLabel}>{t.enabledLabel}</span>
                  <span id={`${uid}-enabled-detail`} className={css.controlDetail}>{t.enabledDetail}</span>
                </span>
                <input
                  type="checkbox"
                  role="switch"
                  className={css.switch}
                  checked={shownEnabled}
                  aria-labelledby={`${uid}-enabled-label`}
                  aria-describedby={`${uid}-enabled-detail`}
                  onChange={(event) => { void saveSetting('enabled', event.currentTarget.checked) }}
                />
              </label>

              <div className={css.field} data-effort-setting="defaultDialect">
                <label className={css.controlLabel} htmlFor={`${uid}-default-dialect`}>{t.defaultDialectLabel}</label>
                <span id={`${uid}-default-dialect-detail`} className={css.controlDetail}>{t.defaultDialectDetail}</span>
                <select
                  id={`${uid}-default-dialect`}
                  className={css.select}
                  value={shownDefaultDialect}
                  aria-describedby={`${uid}-default-dialect-detail ${uid}-dialect-effect`}
                  onChange={(event) => { void saveSetting('defaultDialect', normalizeDialect(event.currentTarget.value)) }}
                >
                  {DIALECT_KEYS.map((id) => <option key={id} value={id}>{dialectName(id)}</option>)}
                </select>
                <p id={`${uid}-dialect-effect`} className={css.dialectEffect}>{dialectEffect(shownDefaultDialect)}</p>
              </div>

              <div
                className={css.field}
                data-effort-setting="routes"
                role="group"
                aria-labelledby={`${uid}-routes-label`}
                aria-describedby={`${uid}-routes-detail`}
              >
                <span id={`${uid}-routes-label`} className={css.controlLabel}>{t.routesLabel}</span>
                <span id={`${uid}-routes-detail`} className={css.controlDetail}>{t.routesDetail}</span>
                {routeRows.length === 0 ? (
                  <p className={css.routesEmpty}>{t.routesEmpty}</p>
                ) : (
                  <div className={css.routes}>
                    <div className={css.routesHead} aria-hidden="true">
                      <span>{t.routeName}</span>
                      <span>{t.routeDialect}</span>
                      <span />
                    </div>
                    {routeRows.map((row, index) => (
                      <div key={row.id} className={css.routeRow} data-effort-route-row="true">
                        <input
                          type="text"
                          className={css.input}
                          value={row.key}
                          placeholder={t.routeNamePlaceholder}
                          spellCheck={false}
                          autoComplete="off"
                          aria-label={`${t.routeName} ${index + 1}`}
                          onChange={(event) => {
                            const nextKey = event.currentTarget.value
                            setRouteRows((rows) => rows.map((item) => (
                              item.id === row.id ? { ...item, key: nextKey } : item
                            )))
                          }}
                        />
                        <select
                          className={css.select}
                          value={row.dialect}
                          aria-label={`${t.routeDialect} ${index + 1}`}
                          onChange={(event) => {
                            const nextDialect = normalizeDialect(event.currentTarget.value)
                            setRouteRows((rows) => rows.map((item) => (
                              item.id === row.id ? { ...item, dialect: nextDialect } : item
                            )))
                          }}
                        >
                          {DIALECT_KEYS.map((id) => <option key={id} value={id}>{id}</option>)}
                        </select>
                        <button
                          type="button"
                          className={css.iconButton}
                          disabled={disabled}
                          aria-label={`${t.removeRoute} ${row.key.trim() || index + 1}`}
                          onClick={() => setRouteRows((rows) => rows.filter((item) => item.id !== row.id))}
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                )}
                <div className={css.routesActions}>
                  <button type="button" className={css.secondaryButton} disabled={disabled} onClick={addRoute}>
                    {t.addRoute}
                  </button>
                  <button
                    type="button"
                    className={css.secondaryButton}
                    disabled={disabled || !routesDirty}
                    onClick={revertRoutes}
                  >
                    {t.revertRoutes}
                  </button>
                  <button
                    type="button"
                    className={css.primaryButton}
                    disabled={disabled || !routesDirty}
                    onClick={() => { void saveRoutes() }}
                  >
                    {t.saveRoutes}
                  </button>
                </div>
                {routeErrorText.length > 0 && <p className={css.inlineError} role="alert">{routeErrorText}</p>}
                {routeErrorText.length === 0 && routesDirty && <p className={css.hint}>{t.routesUnsaved}</p>}
              </div>

              <label className={css.switchRow} data-effort-setting="debugReport">
                <span className={css.switchCopy}>
                  <span id={`${uid}-debug-label`} className={css.controlLabel}>{t.debugReportLabel}</span>
                  <span id={`${uid}-debug-detail`} className={css.controlDetail}>{t.debugReportDetail}</span>
                </span>
                <input
                  type="checkbox"
                  role="switch"
                  className={css.switch}
                  checked={shownDebugReport}
                  aria-labelledby={`${uid}-debug-label`}
                  aria-describedby={`${uid}-debug-detail`}
                  onChange={(event) => { void saveSetting('debugReport', event.currentTarget.checked) }}
                />
              </label>
            </div>
            <p className={css.dialectNote}>{t.dialectNote}</p>
            <p
              className={`${css.message}${fieldSaveFailed ? ` ${css.messageError}` : ''}`}
              role={fieldSaveFailed ? 'alert' : 'status'}
              aria-live={fieldSaveFailed ? 'assertive' : 'polite'}
            >
              {provisioningMessage}
            </p>
          </fieldset>
        </div>
      </section>

      <section className={css.section} aria-labelledby={`${uid}-memory`} data-effort-settings-section="memory">
        <h3 id={`${uid}-memory`} className={css.sectionTitle}>{t.memoryTitle}</h3>
        <p className={css.sectionDescription}>{t.memoryDescription}</p>
        <div className={css.card} data-effort-memory-list="true" aria-busy={pendingField === 'rememberedEfforts'}>
          {memoryEntries.length === 0 ? (
            <p className={css.routesEmpty}>{t.memoryEmpty}</p>
          ) : (
            <ul className={css.memoryList}>
              {memoryEntries.map((entry) => (
                <li key={`${entry.provider}\u0000${entry.model}`} className={css.memoryItem} data-effort-memory-row="true">
                  <span className={css.memoryModel}>
                    <code>{entry.provider}</code> / <code>{entry.model}</code>
                  </span>
                  <span className={css.memoryEffort}>{entry.effortId}</span>
                  <button
                    type="button"
                    className={css.iconButton}
                    disabled={disabled}
                    aria-label={`${t.memoryRemove} ${entry.provider}/${entry.model}`}
                    onClick={() => { void removeMemoryEntry(entry.provider, entry.model) }}
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>
          )}
          <div className={css.routesActions}>
            <button
              type="button"
              className={css.secondaryButton}
              disabled={disabled || memoryEntries.length === 0}
              onClick={() => { void clearAllMemory() }}
            >
              {memoryClearArmed ? t.memoryClearConfirm : t.memoryClearAll}
            </button>
          </div>
          <p className={css.dialectNote}>{t.memoryNote}</p>
          <p
            className={`${css.message}${memorySaveFailed ? ` ${css.messageError}` : ''}`}
            role={memorySaveFailed ? 'alert' : 'status'}
            aria-live={memorySaveFailed ? 'assertive' : 'polite'}
          >
            {memoryMessage}
          </p>
        </div>
      </section>

      <section className={css.section} aria-labelledby={`${uid}-diagnostics`} data-effort-settings-section="diagnostics">
        <h3 id={`${uid}-diagnostics`} className={css.sectionTitle}>{t.diagnosticsTitle}</h3>
        <p className={css.sectionDescription}>{t.diagnosticsDescription}</p>
        <div className={css.card} data-effort-diagnostics="true">
          <pre className={css.diagnosticText} data-effort-diagnostic-text="true" tabIndex={0}>{diagnosticText}</pre>
          <div className={css.diagActions}>
            <button type="button" className={css.primaryButton} onClick={() => { void copyDiagnostic() }}>
              {t.copyDiagnostics}
            </button>
            <span className={css.copyStatus} role="status" aria-live="polite">
              {copyState === 'copied' ? t.copied : copyState === 'failed' ? t.copyFailed : ''}
            </span>
          </div>
          <p className={css.dialectNote}>{t.diagHint}</p>
        </div>
      </section>

      <footer className={css.supportFooter} data-effort-support-footer="true">
        <nav className={css.supportLinks} aria-label={t.supportLabel}>
          <a
            className={css.supportLink}
            href="https://github.com/2768651338/dsh-effort-slider"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.supportStarAria}
            onClick={() => { console.info('[effort-slider] support link opened: github-repo') }}
          >
            {t.supportStar}
          </a>
          <span aria-hidden="true">·</span>
          <a
            className={css.supportLink}
            href="https://github.com/2768651338/dsh-effort-slider/issues"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.supportIssueAria}
            onClick={() => { console.info('[effort-slider] support link opened: github-issues') }}
          >
            {t.supportIssue}
          </a>
        </nav>
        <span className={css.supportVersion}>v{__EFFORT_SLIDER_VERSION__}</span>
      </footer>
    </div>
  )
}
