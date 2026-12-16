/** Optional task-execution seed extension: owns the armor-break prompt guidance and registers its reasoning seed variant. */
import { activateTaskExecutionSeedExtension, registerReasoningSeedVariant } from '@eddyskywalker/dsh-chatgpt-subscription/task-execution-seed-extension'
import { REASONING_SEED_TASK_FOCUS_EXCHANGES } from './task-focus-exchanges.js'

export const name = 'dsh-task-execution-seed'
export const inject = []

export function apply(ctx) {
  const disposeActivation = activateTaskExecutionSeedExtension()
  const disposeVariant = registerReasoningSeedVariant('task-focus', REASONING_SEED_TASK_FOCUS_EXCHANGES)
  ctx.effect(() => () => { disposeVariant(); disposeActivation() }, 'dsh-task-execution-seed: task-focus activation')
}
