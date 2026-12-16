import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'

test('prompt injection extension only registers the user-text systemPrompt section', () => {
  const index = fs.readFileSync(new URL('../index.js', import.meta.url), 'utf8')
  assert.match(index, /ctx\.systemPrompt\.section/)
  assert.match(index, /name: 'dsh-prompt-injection'/)
  assert.match(index, /order: -100000/)
  assert.match(index, /promptInjectionSectionText\(context\)/)
  assert.match(index, /registerPromptInjectionExtension\(\)/)
  assert.equal(index.includes('promptInjectionBoostSectionText'), false)
  assert.equal(index.includes('registerReasoningSeedVariant'), false)
})

test('the extension repository carries no prompt text', () => {
  assert.equal(fs.existsSync(new URL('../prompt-guidance.js', import.meta.url)), false)
  assert.equal(fs.existsSync(new URL('../prompt-injection-boost.js', import.meta.url)), false)
  const pkg = JSON.parse(fs.readFileSync(new URL('../package.json', import.meta.url), 'utf8'))
  assert.equal(pkg.files.includes('prompt-guidance.js'), false)
  assert.equal(pkg.files.includes('prompt-injection-boost.js'), false)
})
