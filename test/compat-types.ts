/** Keep our erased structural faces assignable from the pinned official DSH packages. */
import type { ModelDirectory } from '@deepseek-ai/dsh-client-ui-model-selection/client'
import type { ISessions } from '@deepseek-ai/dsh-api-session-controller/client'
import type { ShortcutCommandId, Shortcuts } from '@deepseek-ai/dsh-client-shortcuts/client'
import type { ModelDirectoryLike, SessionsLike } from '../src/client/effort/directory.ts'
import type { EffortShortcutCommand, ShortcutsServiceLike } from '../src/client/effort/shortcuts.ts'

type Compatible<Expected, Actual extends Expected> = Actual
export type DirectoryCompatibility = Compatible<ModelDirectoryLike, ModelDirectory>
export type SessionsCompatibility = Compatible<SessionsLike, ISessions>
// Our commands declare plain string ids and are branded by the host service;
// every other field must satisfy the official 0.4 ShortcutCommand contract.
type BrandedEffortCommand = Omit<EffortShortcutCommand, 'id'> & { readonly id: ShortcutCommandId }
export type ShortcutCommandCompatibility =
  Compatible<Parameters<Shortcuts['register']>[0], BrandedEffortCommand>
export type ShortcutsServiceCompatibility =
  Compatible<Omit<ShortcutsServiceLike, 'register'>, Omit<Shortcuts, 'register'>>
