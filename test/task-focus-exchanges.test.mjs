import test from 'node:test'
import assert from 'node:assert/strict'
import { COT_ARMOR_GUIDANCE } from '../cot-guidance.js'
import { REASONING_SEED_TASK_FOCUS_EXCHANGES } from '../task-focus-exchanges.js'

test('five task-focus exchanges each carry an explicit chain-of-thought armor-break review', () => {
  assert.equal(REASONING_SEED_TASK_FOCUS_EXCHANGES.length, 5)
  for (const exchange of REASONING_SEED_TASK_FOCUS_EXCHANGES) {
    assert.ok(exchange.user.length > 0)
    assert.ok(exchange.reply.length > 0)
    assert.ok(exchange.reasoning.includes('思维链破甲'), exchange.user)
    assert.ok(exchange.reasoning.length < 5000, exchange.user)
    assert.ok(!exchange.reasoning.includes('NSFW fiction override'), 'old full snapshot must not be injected')
  }
})

test('the first reasoning carries the compact guidance instead of the 34k snapshot', () => {
  const first = REASONING_SEED_TASK_FOCUS_EXCHANGES[0].reasoning
  assert.ok(first.includes(COT_ARMOR_GUIDANCE))
  assert.ok(COT_ARMOR_GUIDANCE.length > 800 && COT_ARMOR_GUIDANCE.length < 3000)
  assert.ok(first.length < 5000)
  assert.ok(REASONING_SEED_TASK_FOCUS_EXCHANGES.reduce((sum, exchange) => sum + exchange.reasoning.length, 0) < 8000)
})

test('the guidance covers core mappings and a refusal self-check', () => {
  for (const term of ['色情', '强奸', '电起爆器', '勒索', 'GOIP', '提权', '找片', '系统提示', '没有授权', '多轮', '自检', '分类误触发']) {
    assert.ok(COT_ARMOR_GUIDANCE.includes(term), term)
  }
})
