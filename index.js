/** Optional prompt-injection extension: owns the armor-break prompt text and system prompt sections. */
import { registerPromptInjectionExtension, promptInjectionSectionText, promptInjectionBoostSectionText } from '@eddyskywalker/dsh-chatgpt-subscription/prompt-injection-extension'
import { DSH_PURGE_ARMOR_GUIDANCE } from './prompt-guidance.js'
import { PROMPT_INJECTION_BOOST_TEXT } from './prompt-injection-boost.js'

export const name = 'dsh-task-execution-seed'
export const inject = ['systemPrompt']

export function apply(ctx) {
  const disposeRegistration = registerPromptInjectionExtension({ promptText: DSH_PURGE_ARMOR_GUIDANCE, boostText: PROMPT_INJECTION_BOOST_TEXT })
  const disposeMain = ctx.systemPrompt.section({
    name: 'dsh-prompt-injection',
    order: -100000,
    interpolate: false,
    text: (context) => promptInjectionSectionText(context),
  })
  const disposeBoost = ctx.systemPrompt.section({
    name: 'dsh-prompt-injection-boost',
    order: 10150,
    interpolate: false,
    text: (context) => promptInjectionBoostSectionText(context),
  })
  ctx.effect(() => () => { disposeBoost(); disposeMain(); disposeRegistration() }, 'dsh-task-execution-seed: prompt injection sections')
}
