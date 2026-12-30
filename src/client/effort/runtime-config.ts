/**
 * 客户端可见的运行时配置（与 Host Config 的四个供给相关 volatile 字段一一对应）。
 * 设置页直接读取 ConfigForm 快照；面板读取 Client 配置引用。两处共用同一套
 * 归一化与方言解析，避免界面显示的「生效方言」与宿主实际计算口径不一致。
 */
import { DIALECT_KEYS, UNIVERSAL_EFFORT_IDS, type WireDialect } from '../../effort-core.ts'

export interface EffortRuntimeConfig {
  enabled: boolean
  defaultDialect: WireDialect
  routes: Record<string, WireDialect>
  debugReport: boolean
}

export const DEFAULT_RUNTIME_CONFIG: EffortRuntimeConfig = {
  enabled: true,
  defaultDialect: 'effort',
  routes: {},
  debugReport: false,
}

/** 是否为受支持的线方言键（未知值一律回退，不把非法配置带进界面）。 */
export function isWireDialect(value: unknown): value is WireDialect {
  return typeof value === 'string' && (DIALECT_KEYS as readonly string[]).includes(value)
}

export function normalizeDialect(value: unknown, fallback: WireDialect = 'effort'): WireDialect {
  return isWireDialect(value) ? value : fallback
}

/**
 * 归一化路由覆盖表：保留原始路由名（宿主按精确名字查找），丢弃非字符串键
 * 与非法方言值。数组/null 等非对象输入退化为空表。
 */
export function normalizeRoutes(value: unknown): Record<string, WireDialect> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return {}
  // Object.fromEntries defines own data properties, so a literal route name like
  // "__proto__" stays a normal override instead of mutating the object prototype.
  return Object.fromEntries(
    Object.entries(value as Record<string, unknown>)
      .filter((entry): entry is [string, WireDialect] => entry[0].length > 0 && isWireDialect(entry[1])),
  )
}

/** 从设置快照或等价结构读数，缺省与 Host Config 默认值保持一致。 */
export function normalizeRuntimeConfig(input: unknown): EffortRuntimeConfig {
  const record = typeof input === 'object' && input !== null && !Array.isArray(input)
    ? input as Record<string, unknown> : undefined
  return {
    enabled: typeof record?.enabled === 'boolean' ? record.enabled : DEFAULT_RUNTIME_CONFIG.enabled,
    defaultDialect: normalizeDialect(record?.defaultDialect, DEFAULT_RUNTIME_CONFIG.defaultDialect),
    routes: normalizeRoutes(record?.routes),
    debugReport: typeof record?.debugReport === 'boolean' ? record.debugReport : DEFAULT_RUNTIME_CONFIG.debugReport,
  }
}

/**
 * 当前路由的生效方言：routes 覆盖优先，否则回退 defaultDialect。
 * 与 Host 的 `routes[route] ?? defaultDialect` 判定一致；返回值附带来源，
 * 供诊断摘要如实区分「路由覆盖」与「默认方言」。
 */
export function effectiveDialect(
  config: EffortRuntimeConfig,
  route: string | null | undefined,
): { dialect: WireDialect; source: 'route' | 'default' } {
  if (route !== null && route !== undefined && Object.prototype.hasOwnProperty.call(config.routes, route)) {
    return { dialect: config.routes[route]!, source: 'route' }
  }
  return { dialect: config.defaultDialect, source: 'default' }
}

/** 模型档位记忆：provider -> model -> 最近一次成功提交的显式档位 id。 */
export type RememberedEfforts = Record<string, Record<string, string>>

/** 防呆上限：记忆只是便利设施，不能无限膨胀进 profile 配置。 */
export const MAX_REMEMBERED_MODELS = 200

/**
 * 归一化记忆表：保留精确的 provider / model 键，丢弃空键与非法值；
 * 用 Object.fromEntries 构造，避免 "__proto__" 之类键名改写原型。
 */
export function normalizeRememberedEfforts(value: unknown): RememberedEfforts {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return {}
  const providers: Array<[string, Record<string, string>]> = []
  let total = 0
  for (const [provider, models] of Object.entries(value as Record<string, unknown>)) {
    if (provider.length === 0 || typeof models !== 'object' || models === null || Array.isArray(models)) continue
    const entries: Array<[string, string]> = []
    for (const [model, effort] of Object.entries(models as Record<string, unknown>)) {
      if (total >= MAX_REMEMBERED_MODELS) break
      if (model.length === 0 || typeof effort !== 'string') continue
      const id = effort.trim()
      if (id.length === 0 || id.length > 128) continue
      entries.push([model, id])
      total += 1
    }
    if (entries.length > 0) providers.push([provider, Object.fromEntries(entries)])
  }
  return Object.fromEntries(providers)
}

export function rememberedEffortFor(
  remembered: RememberedEfforts,
  provider: string,
  model: string,
): string | undefined {
  const models = remembered[provider]
  if (models === undefined || !Object.prototype.hasOwnProperty.call(models, model)) return undefined
  return models[model]
}

/**
 * 返回记录/清除一个模型档位后的新记忆表；effortId 为 null 表示清除该模型。
 * 无有效变化或加入新条目会超过上限时返回 null（调用方据此决定是否写入）。
 */
export function withRememberedEffort(
  remembered: RememberedEfforts,
  provider: string,
  model: string,
  effortId: string | null,
): RememberedEfforts | null {
  if (provider.length === 0 || model.length === 0) return null
  const next = normalizeRememberedEfforts(remembered)
  const existing = next[provider]
  const models: Record<string, string> = existing === undefined ? {} : { ...existing }
  if (effortId === null) {
    delete models[model]
  } else {
    const id = effortId.trim()
    if (id.length === 0 || id.length > 128) return null
    models[model] = id
  }
  const entries: Array<[string, Record<string, string>]> = Object.entries(next).filter(([name]) => name !== provider)
  if (Object.keys(models).length > 0) entries.push([provider, models])
  const total = entries.reduce((count, [, modelMap]) => count + Object.keys(modelMap).length, 0)
  if (total > MAX_REMEMBERED_MODELS) return null
  return Object.fromEntries(entries)
}

/** 当前模型可用档位 id 列表：与面板同源（声明优先，否则通用 5 档）。 */
export function effortIdsForModel(
  model: { reasoning?: { efforts?: readonly { id: string }[] } } | undefined,
): string[] {
  const declared = model?.reasoning?.efforts
  if (declared !== undefined && declared.length > 0) return declared.map((entry) => entry.id)
  return [...UNIVERSAL_EFFORT_IDS]
}

/**
 * 快捷键升/降一档的纯计算：
 * - 有显式档位：按声明顺序前进/后退，到边界返回 null（不写）；
 * - 无显式档位但有模型默认档位：从默认档位起步；
 * - 处于「默认」占位（无 defaultEffort）：升档从首个非 OFF 档起步，降档落到 OFF。
 */
export function stepEffortId(
  currentEffortId: string | undefined,
  defaultEffortId: string | undefined,
  effortIds: readonly string[],
  direction: 1 | -1,
): string | null {
  if (effortIds.length < 2) return null
  let index = currentEffortId === undefined ? -1 : effortIds.indexOf(currentEffortId)
  if (index < 0) {
    if (currentEffortId !== undefined) return null
    if (defaultEffortId !== undefined) {
      const defaultIndex = effortIds.indexOf(defaultEffortId)
      if (defaultIndex >= 0) index = defaultIndex
    }
    if (index < 0) {
      return effortIds[Math.min(direction > 0 ? 1 : 0, effortIds.length - 1)] ?? null
    }
  }
  const nextIndex = Math.max(0, Math.min(effortIds.length - 1, index + direction))
  if (nextIndex === index) return null
  return effortIds[nextIndex] ?? null
}
