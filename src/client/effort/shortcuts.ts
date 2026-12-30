/**
 * 使用 DSH 官方 client shortcuts 服务注册的推理强度快捷键命令。
 * 插件不自建全局键盘监听：默认键位、平台约束、冲突检测、用户改绑与目录展示
 * 全部交给宿主；这里只声明命令并同步解析可执行目标。
 */

export type EffortShortcutModifier = 'primary' | 'control' | 'alt' | 'shift' | 'meta'

export type EffortShortcutRegion = 'page' | 'editable' | 'terminal'

/** 与 DSH ShortcutBinding 结构一致：物理 code + 精确修饰键集合。 */
export interface EffortShortcutBinding {
  readonly code: string
  readonly secondCode?: string
  readonly modifiers: readonly EffortShortcutModifier[]
}

export type EffortShortcutProfile =
  | 'desktop:macos'
  | 'desktop:windows'
  | 'desktop:linux'
  | 'web:macos'
  | 'web:windows'
  | 'web:linux'

export interface EffortShortcutContext {
  readonly region: string
  readonly modal: string | null
  readonly target?: Element | null
}

export type EffortShortcutResolution =
  | { readonly status: 'handled'; run(): void }
  | { readonly status: 'pass' }

export interface EffortShortcutCommand {
  readonly id: string
  readonly label: () => string
  readonly aliases: readonly string[]
  readonly defaults: Readonly<Partial<Record<EffortShortcutProfile, EffortShortcutBinding>>>
  readonly regions: readonly EffortShortcutRegion[]
  readonly modals: readonly string[]
  resolve(context: EffortShortcutContext): EffortShortcutResolution
}

export interface ShortcutsServiceLike {
  register(command: EffortShortcutCommand): () => void
  readonly runtime?: string
  readonly catalog?: {
    getSnapshot(): readonly ShortcutCatalogEntryLike[]
    subscribe(listener: () => void): () => void
  }
  readonly config?: {
    getSnapshot(): ShortcutConfigSnapshotLike
    subscribe(listener: () => void): () => void
  }
  describeBinding?(binding: EffortShortcutBinding | null): {
    binding: EffortShortcutBinding | null
    keys: readonly string[]
    issue: string | null
    conflicts: readonly string[]
  }
  edit?(edit: ShortcutEditLike, revision: unknown): Promise<ShortcutSaveResultLike>
  recording?(active: boolean): Promise<void>
}

/** DSH shortcuts.catalog 行（本插件只依赖结构，不导入宿主运行时包）。 */
export interface ShortcutCatalogEntryLike {
  readonly id: string
  readonly label: string
  readonly keys: readonly string[]
  readonly binding: EffortShortcutBinding | null
  readonly modified: boolean
  readonly conflicts: readonly string[]
  readonly issue: string | null
}

export interface ShortcutConfigSnapshotLike {
  readonly revision: unknown
  readonly status: string
  readonly error?: string | null
}

export type ShortcutEditLike =
  | { type: 'set'; id: string; binding: EffortShortcutBinding | null }
  | { type: 'reset'; id: string }
  | { type: 'reset-all' }

export interface ShortcutSaveResultLike {
  readonly status: string
  readonly issue?: string
  readonly conflicts?: readonly string[]
}

export const EFFORT_SHORTCUT_IDS = {
  open: 'dsh-effort-slider.open',
  up: 'dsh-effort-slider.effort-up',
  down: 'dsh-effort-slider.effort-down',
  styleNext: 'dsh-effort-slider.style-next',
  stylePrev: 'dsh-effort-slider.style-prev',
} as const

/** 物理键位：主修饰键 + Alt；Web Linux 只允许宿主白名单组合，因此留空由用户自行绑定。 */
export function effortShortcutDefaults(): Readonly<Partial<Record<EffortShortcutProfile, EffortShortcutBinding>>> {
  const primaryAlt = (code: string): EffortShortcutBinding => ({ code, modifiers: ['primary', 'alt'] })
  return {
    'desktop:macos': primaryAlt('KeyE'),
    'desktop:windows': primaryAlt('KeyE'),
    'desktop:linux': primaryAlt('KeyE'),
    'web:macos': primaryAlt('KeyE'),
    'web:windows': primaryAlt('KeyE'),
  }
}

export interface EffortShortcutHandlers {
  /** 同步解析「打开/收起」目标；返回 null 表示当前不接管（如 native 样式、无可用会话）。 */
  resolveOpen(context: EffortShortcutContext): (() => void) | null
  /** 同步解析「升/降一档」目标；返回 null 表示边界或当前不可写。 */
  resolveStep(direction: 1 | -1, context: EffortShortcutContext): (() => void) | null
  /** 同步解析「下/上一种滑块样式」目标；配置表单不可写或未注入时返回 null。 */
  resolveStyleStep?(direction: 1 | -1, context: EffortShortcutContext): (() => void) | null
}

const PASS: EffortShortcutResolution = { status: 'pass' }

function handled(run: (() => void) | null): EffortShortcutResolution {
  return run === null ? PASS : { status: 'handled', run }
}

/**
 * 构造五个命令：打开/收起面板、升一档、降一档、下一种样式、上一种样式。
 * 只在 body 页面区域（非输入框/编辑器/终端）且没有模态层时解析目标；
 * 目标的实际写入/失败处理由 run 闭包负责，符合 DSH 的同步解析契约。
 */
export function buildEffortShortcutCommands(handlers: EffortShortcutHandlers, zh: boolean): EffortShortcutCommand[] {
  const defaults = effortShortcutDefaults()
  const openDefaults: Readonly<Partial<Record<EffortShortcutProfile, EffortShortcutBinding>>> = defaults
  const stepDefaults = (code: string): Readonly<Partial<Record<EffortShortcutProfile, EffortShortcutBinding>>> => {
    const binding: EffortShortcutBinding = { code, modifiers: ['primary', 'alt'] }
    return {
      'desktop:macos': binding,
      'desktop:windows': binding,
      'desktop:linux': binding,
      'web:macos': binding,
      'web:windows': binding,
    }
  }
  const command = (
    id: string,
    label: string,
    aliases: readonly string[],
    commandDefaults: Readonly<Partial<Record<EffortShortcutProfile, EffortShortcutBinding>>>,
    handler: (context: EffortShortcutContext) => (() => void) | null,
  ): EffortShortcutCommand => ({
    id,
    label: () => label,
    aliases,
    defaults: commandDefaults,
    // 面板滑块是原生 input，DSH 会把焦点在其上的按键归类为 editable；
    // 这些命令因此在回调内自行判断：仅 page 或插件自身面板内的目标才响应。
    regions: ['page', 'editable'],
    modals: [],
    resolve: (context) => {
      if (context.modal !== null) return PASS
      return handled(handler(context))
    },
  })
  return [
    command(
      EFFORT_SHORTCUT_IDS.open,
      zh ? '打开 / 收起推理强度面板' : 'Open / toggle reasoning effort panel',
      ['Effort Slider: Open or toggle panel', '推理强度面板：打开或收起'],
      openDefaults,
      (context) => handlers.resolveOpen(context),
    ),
    command(
      EFFORT_SHORTCUT_IDS.up,
      zh ? '推理强度升一档' : 'Increase reasoning effort',
      ['Effort Slider: Increase effort', '推理强度：升一档'],
      stepDefaults('BracketRight'),
      (context) => handlers.resolveStep(1, context),
    ),
    command(
      EFFORT_SHORTCUT_IDS.down,
      zh ? '推理强度降一档' : 'Decrease reasoning effort',
      ['Effort Slider: Decrease effort', '推理强度：降一档'],
      stepDefaults('BracketLeft'),
      (context) => handlers.resolveStep(-1, context),
    ),
    command(
      EFFORT_SHORTCUT_IDS.styleNext,
      zh ? '切换到下一种滑块样式' : 'Switch to next slider style',
      ['Effort Slider: Next slider style', '滑块样式：切换到下一种'],
      stepDefaults('Period'),
      (context) => handlers.resolveStyleStep?.(1, context) ?? null,
    ),
    command(
      EFFORT_SHORTCUT_IDS.stylePrev,
      zh ? '切换到上一种滑块样式' : 'Switch to previous slider style',
      ['Effort Slider: Previous slider style', '滑块样式：切换到上一种'],
      // 不能用 Comma：DSH 官方 settings.open 在 web:macos / web:windows 已占用 Primary+Alt+Comma，
      // 默认键冲突会被宿主拒绝注册。改用相邻且不冲突的 Minus（Primary+Alt+-）。
      stepDefaults('Minus'),
      (context) => handlers.resolveStyleStep?.(-1, context) ?? null,
    ),
  ]
}

/**
 * 注册全部命令；某个命令注册失败（例如与宿主默认快捷键冲突）只记录告警，
 * 不影响其它命令或插件本体。返回幂等清理器（重复调用只释放一次）。
 */
export function registerEffortShortcuts(
  service: ShortcutsServiceLike,
  handlers: EffortShortcutHandlers,
  zh: boolean,
): () => void {
  const stops: Array<() => void> = []
  for (const command of buildEffortShortcutCommands(handlers, zh)) {
    try {
      const stop = service.register(command)
      if (typeof stop === 'function') stops.push(stop)
    } catch (error) {
      console.warn(`[effort-slider] shortcut registration failed for ${command.id}:`, error)
    }
  }
  let disposed = false
  return () => {
    if (disposed) return
    disposed = true
    for (const stop of stops.splice(0)) stop()
  }
}

/** 设置页展示的一条快捷键快照。 */
export interface ShortcutCommandView {
  readonly id: string
  readonly label: string
  readonly keys: readonly string[]
  readonly modified: boolean
  readonly issue: string | null
  readonly conflicts: readonly string[]
  readonly binding: EffortShortcutBinding | null
}

export interface ShortcutSettingsSnapshot {
  readonly status: 'loading' | 'ready' | 'unavailable'
  readonly commands: readonly ShortcutCommandView[]
  readonly canEdit: boolean
  readonly notice: 'unreadable' | null
}

export interface ShortcutDescribeResult {
  readonly binding: EffortShortcutBinding | null
  readonly keys: readonly string[]
  readonly issue: string | null
  readonly conflicts: readonly string[]
}

export interface ShortcutSaveOutcome {
  readonly ok: boolean
  readonly status: string
  readonly issue?: string
  readonly conflicts?: readonly string[]
}

/** 设置页使用的快捷键读写适配器：读 catalog/config，写操作走 DSH 官方 edit(revision)。 */
export interface ShortcutsSettingsAdapter {
  getSnapshot(): ShortcutSettingsSnapshot
  subscribe(listener: () => void): () => void
  describeBinding(binding: EffortShortcutBinding | null): ShortcutDescribeResult
  setBinding(id: string, binding: EffortShortcutBinding | null): Promise<ShortcutSaveOutcome>
  resetBinding(id: string): Promise<ShortcutSaveOutcome>
  setRecording(active: boolean): void
  refresh(): void
}

const UNAVAILABLE_SHORTCUTS: ShortcutSettingsSnapshot = {
  status: 'unavailable',
  commands: [],
  canEdit: false,
  notice: null,
}

export function createShortcutsSettingsAdapter(
  getService: () => ShortcutsServiceLike | null,
  ids: readonly string[],
): ShortcutsSettingsAdapter {
  let attached: ShortcutsServiceLike | null = null
  let unsubscribe: Array<() => void> = []
  let snapshot: ShortcutSettingsSnapshot = { status: 'loading', commands: [], canEdit: false, notice: null }
  const listeners = new Set<() => void>()
  const emit = (): void => { for (const listener of [...listeners]) listener() }
  const attach = (): void => {
    const service = getService()
    if (service === attached) return
    for (const off of unsubscribe) {
      try { off() } catch { /* the host service owns its subscription lifetime */ }
    }
    unsubscribe = []
    attached = service
    if (service !== null) {
      try {
        if (service.catalog !== undefined) unsubscribe.push(service.catalog.subscribe(() => { refresh() }))
        if (service.config !== undefined) unsubscribe.push(service.config.subscribe(() => { refresh() }))
      } catch (error) {
        console.warn('[effort-slider] shortcut catalog subscription unavailable:', error)
      }
    }
  }
  const read = (service: ShortcutsServiceLike | null): ShortcutSettingsSnapshot => {
    if (service === null || service.catalog === undefined) return UNAVAILABLE_SHORTCUTS
    let catalog: readonly ShortcutCatalogEntryLike[]
    let config: ShortcutConfigSnapshotLike | undefined
    try {
      catalog = service.catalog.getSnapshot()
      config = service.config?.getSnapshot()
    } catch (error) {
      console.warn('[effort-slider] shortcut snapshot unavailable:', error)
      return UNAVAILABLE_SHORTCUTS
    }
    const commands: ShortcutCommandView[] = []
    for (const id of ids) {
      const entry = catalog.find((row) => row.id === id)
      if (entry === undefined) continue
      commands.push({
        id,
        label: entry.label,
        keys: [...entry.keys],
        modified: entry.modified,
        issue: entry.issue,
        conflicts: [...entry.conflicts],
        binding: entry.binding,
      })
    }
    if (commands.length === 0) {
      return config?.status === 'loading'
        ? { status: 'loading', commands: [], canEdit: false, notice: null }
        : UNAVAILABLE_SHORTCUTS
    }
    return {
      status: 'ready',
      commands,
      canEdit: typeof service.edit === 'function' && config?.status === 'ready',
      notice: config?.status === 'unreadable' ? 'unreadable' : null,
    }
  }
  const refresh = (): void => {
    attach()
    snapshot = read(attached)
    emit()
  }
  const runEdit = async (edit: ShortcutEditLike): Promise<ShortcutSaveOutcome> => {
    const service = getService()
    const config = service?.config?.getSnapshot()
    if (service === null || typeof service.edit !== 'function' || config === undefined) {
      return { ok: false, status: 'unavailable' }
    }
    if (config.status !== 'ready') return { ok: false, status: 'not-ready' }
    try {
      const result = await service.edit(edit, config.revision)
      return { ok: result.status === 'saved', status: result.status, issue: result.issue, conflicts: result.conflicts }
    } catch (error) {
      console.warn('[effort-slider] shortcut edit failed:', error)
      return { ok: false, status: 'write-failed' }
    } finally {
      refresh()
    }
  }
  return {
    getSnapshot: () => {
      attach()
      return snapshot
    },
    subscribe: (listener) => {
      listeners.add(listener)
      return () => { listeners.delete(listener) }
    },
    describeBinding: (binding) => {
      const service = getService()
      if (binding === null) return { binding: null, keys: [], issue: null, conflicts: [] }
      if (service === null || typeof service.describeBinding !== 'function') {
        return { binding, keys: [], issue: 'unsupported-key', conflicts: [] }
      }
      try {
        const result = service.describeBinding(binding)
        return { binding: result.binding ?? binding, keys: [...result.keys], issue: result.issue, conflicts: [...result.conflicts] }
      } catch {
        return { binding, keys: [], issue: 'unsupported-key', conflicts: [] }
      }
    },
    setBinding: (id, binding) => runEdit({ type: 'set', id, binding }),
    resetBinding: (id) => runEdit({ type: 'reset', id }),
    setRecording: (active) => {
      const service = getService()
      if (service?.runtime !== 'desktop' || typeof service.recording !== 'function') return
      try {
        void service.recording(active).catch((error) => {
          console.warn('[effort-slider] shortcut recording bridge failed:', error)
        })
      } catch (error) {
        console.warn('[effort-slider] shortcut recording bridge failed:', error)
      }
    },
    refresh,
  }
}
