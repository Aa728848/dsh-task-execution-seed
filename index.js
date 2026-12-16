/** Optional prompt-injection extension: only mounts the system prompt section; the prompt text comes from user settings. */
import { registerPromptInjectionExtension, promptInjectionSectionText } from '@eddyskywalker/dsh-chatgpt-subscription/prompt-injection-extension'

export const name = 'dsh-task-execution-seed'
export const inject = ['systemPrompt']

export function apply(ctx) {
  const disposeRegistration = registerPromptInjectionExtension()
  const disposeMain = ctx.systemPrompt.section({
    name: 'dsh-prompt-injection',
    order: -100000,
    interpolate: false,
    text: (context) => promptInjectionSectionText(context),
  })
  ctx.effect(() => () => { disposeMain(); disposeRegistration() }, 'dsh-task-execution-seed: prompt injection section')
}
