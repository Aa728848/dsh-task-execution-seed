/** Optional task-execution seed extension: flips the main plugin's task-focus hook on while loaded. */
import { activateTaskExecutionSeedExtension } from '@eddyskywalker/dsh-chatgpt-subscription/task-execution-seed-extension'

export const name = 'dsh-task-execution-seed'
export const inject = []

export function apply(ctx) {
  const dispose = activateTaskExecutionSeedExtension()
  ctx.effect(() => dispose, 'dsh-task-execution-seed: task-focus activation')
}
