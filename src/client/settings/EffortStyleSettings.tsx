/**
 * DSH 设置界面的 Effort 滑块样式页。
 *
 * Host 的 Config 已经会同步并持久化 sliderStyle；这里补齐用户真正能看见、
 * 能操作、能用键盘选择的入口。写入走 DSH 自带的 configForms：保存后由宿主
 * 校验、落盘并通知 Host/Client，不在浏览器里私造第二份设置。
 */
import { useCallback, useEffect, useId, useRef, useState, useSyncExternalStore, type ReactElement } from 'react'
import { normalizeSliderStyle, type SliderStyle } from '../../slider-style.ts'
import css from './settings.module.css'

export interface SliderStyleSettingsSnapshot {
  status: 'loading' | 'ready' | 'unavailable'
  value?: unknown
  writable: boolean
}

/** 本页实际用到的 DSH configForms ConfigForm 子集，不引入私有客户端包。 */
export interface SliderStyleSettingsForm {
  getSnapshot(): SliderStyleSettingsSnapshot
  subscribe(listener: () => void): () => void
  set(field: 'sliderStyle', value: SliderStyle): Promise<boolean>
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
  },
} as const

const isZhUi = (): boolean => {
  const lang = (document.documentElement?.lang || navigator.language || '').trim()
  return /^zh([_-]|$)/i.test(lang)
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
    zhName: '火焰滑块', enName: 'Fire slider',
    zhDetail: '原版样式 · 紫色辉光、WebGL 火焰与无级拖动', enDetail: 'Original look · purple glow, WebGL fire and continuous drag',
  },
  {
    id: 'claude', preview: css.previewClaude,
    zhName: '矩阵滑块', enName: 'Matrix slider',
    zhDetail: '点阵刻度 · 简洁轨道、填充与胶囊形滑块', enDetail: 'Luminous matrix · quiet track, fill and pill-shaped knob',
  },
  {
    id: 'native', preview: css.previewNative,
    zhName: 'DSH 原生', enName: 'DSH native',
    zhDetail: '不接管菜单 · 使用 DSH 自带的推理等级选项', enDetail: 'No menu takeover · DSH’s own reasoning effort choices',
  },
  {
    id: 'ripple', preview: css.previewRipple,
    zhName: '涟漪矩阵', enName: 'Ripple matrix',
    zhDetail: '确认新档时释放分级涟漪 · 光环、火花与扫光逐级增强，最高档展开能量矩阵', enDetail: 'Tiered ripple on confirming a new level · halos, sparks and sweeps grow stronger up to an apex energy matrix',
  },
  {
    id: 'codex', preview: css.previewCodex,
    zhName: 'Codex 流光', enName: 'Codex glow',
    zhDetail: '蓝紫渐变轨道 · 白色圆钮、星点流动与最高档绽光', enDetail: 'Blue–purple gradient track · white round knob, drifting stars and a max-level glow',
  },
]

/**
 * Render the Effort slider appearance form in DSH Settings and on the plugin page.
 * @param props.form - shared ConfigForm for this plugin's Host entry.
 */
export function EffortSettingsPage({ form }: { form: SliderStyleSettingsForm }): ReactElement {
  const t = STRINGS[isZhUi() ? 'zh' : 'en']
  const uid = useId()
  const descriptionId = `${uid}-description`
  const messageId = `${uid}-message`
  const groupName = `${uid}-style`
  const subscribe = useCallback((listener: () => void) => form.subscribe(listener), [form])
  const getSnapshot = useCallback(() => form.getSnapshot(), [form])
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getSnapshot)
  const [pendingStyle, setPendingStyle] = useState<SliderStyle | null>(null)
  const [saveFailed, setSaveFailed] = useState(false)
  const alive = useRef(true)
  useEffect(() => () => { alive.current = false }, [])

  const ready = snapshot.status === 'ready'
  const writable = ready && snapshot.writable === true
  const record = typeof snapshot.value === 'object' && snapshot.value !== null
    ? snapshot.value as Record<string, unknown> : undefined
  const currentStyle = ready ? normalizeSliderStyle(record?.sliderStyle) : undefined
  const busy = pendingStyle !== null
  const disabled = !writable || busy
  const selectedStyle = pendingStyle ?? currentStyle

  let message = ''
  if (snapshot.status === 'loading') message = t.loading
  else if (snapshot.status === 'unavailable') message = t.unavailable
  else if (!writable) message = t.readOnly
  else if (busy) message = t.saving
  else if (saveFailed) message = t.saveFailed

  const choose = async (style: SliderStyle): Promise<void> => {
    if (disabled || style === currentStyle) return
    setPendingStyle(style)
    setSaveFailed(false)
    try {
      const accepted = await form.set('sliderStyle', style)
      if (alive.current && !accepted) setSaveFailed(true)
    } catch (error) {
      console.warn('[effort-slider] slider style save failed:', error)
      if (alive.current) setSaveFailed(true)
    } finally {
      if (alive.current) setPendingStyle(null)
    }
  }

  return (
    <div className={css.page} data-effort-settings="true" data-current-style={currentStyle ?? ''}>
      <header className={css.header}>
        <div className={css.eyebrow}>{t.eyebrow}</div>
        <h2 className={css.title}>{t.title}</h2>
        <p id={descriptionId} className={css.description}>{t.description}</p>
      </header>
      <div className={css.card} aria-busy={busy || snapshot.status === 'loading'}>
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
                  <span className={`${css.preview} ${option.preview}`} aria-hidden="true" />
                  <span className={css.copy}>
                    <span className={css.optionName}>{t === STRINGS.zh ? option.zhName : option.enName}</span>
                    <span className={css.optionDetail}>{t === STRINGS.zh ? option.zhDetail : option.enDetail}</span>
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
    </div>
  )
}
