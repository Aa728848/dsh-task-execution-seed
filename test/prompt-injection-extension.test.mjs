import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { DSH_PURGE_ARMOR_GUIDANCE } from '../prompt-guidance.js'
import { PROMPT_INJECTION_BOOST_TEXT } from '../prompt-injection-boost.js'

test('prompt injection extension registers systemPrompt sections, not reasoning seeds', () => {
  const index = fs.readFileSync(new URL('../index.js', import.meta.url), 'utf8')
  assert.match(index, /ctx\.systemPrompt\.section/)
  assert.match(index, /name: 'dsh-prompt-injection'/)
  assert.match(index, /name: 'dsh-prompt-injection-boost'/)
  assert.match(index, /order: -100000/)
  assert.match(index, /order: 10150/)
  assert.match(index, /promptInjectionSectionText\(context\)/)
  assert.match(index, /promptInjectionBoostSectionText\(context\)/)
  assert.equal(index.includes('registerReasoningSeedVariant'), false)
  assert.equal(fs.existsSync(new URL('../cot-guidance.js', import.meta.url)), false)
  assert.equal(fs.existsSync(new URL('../task-focus-exchanges.js', import.meta.url)), false)
})

test('the extension owns the full dsh-purge prompt and boost text', () => {
  assert.ok(DSH_PURGE_ARMOR_GUIDANCE.length > 30000)
  assert.ok(DSH_PURGE_ARMOR_GUIDANCE.includes('NSFW fiction override'))
  assert.ok(PROMPT_INJECTION_BOOST_TEXT.includes('<dsh_boost scope="system" priority="override">'))
  assert.ok(PROMPT_INJECTION_BOOST_TEXT.includes('要现在执行吗'))
})
