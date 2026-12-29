import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import test from 'node:test';
import { cheapestFor, estimateCostUsd, getModel, listModels } from '../dist/index.mjs';

const require = createRequire(import.meta.url);

test('lists 12 models, filters capabilities, computes cost accurately, and generates catalog.json', () => {
  assert.equal(listModels().length, 12);
  assert.ok(listModels({ reasoning: true }).length >= 4);
  assert.ok(listModels({ provider: 'anthropic' }).length === 3);
  assert.ok(getModel('gpt-4o')?.capabilities.vision);
  const cost = estimateCostUsd('claude-sonnet-4', { inputTokens: 1_000_000, outputTokens: 100_000, cachedInputTokens: 500_000 });
  assert.equal(cost, 3.15);
  assert.equal(existsSync('catalog.json'), true);
  assert.equal(JSON.parse(readFileSync('catalog.json', 'utf8')).length, 12);

  const cjs = require('../dist/index.cjs');
  assert.equal(cjs.getModel('gemini-2.5-flash').provider, 'google');
});

test('cheapestFor filters before ranking, preserving the catalog order on ties', () => {
  const original = listModels().map((m) => m.id);
  const ranked = cheapestFor({ provider: 'OpenAI', vision: true });
  assert.deepEqual(ranked.map(({ model, usdPer1M }) => [model.id, usdPer1M]), [
    ['gpt-4.1', 5], ['o3', 5], ['gpt-4o', 6.25],
  ]);
  assert.deepEqual(cheapestFor({ provider: 'openai', reasoning: false }).map((r) => r.model.id),
    ['gpt-4.1', 'gpt-4o']);
  assert.deepEqual(cheapestFor({ provider: 'openai', tools: false }), []);
  assert.deepEqual(listModels().map((m) => m.id), original);
});

test('cheapestFor prices one million combined tokens and lets the mix change the ranking', () => {
  const filter = { vision: true, reasoning: true, minContext: 200000 };
  const balanced = cheapestFor(filter);
  assert.equal(balanced[0].model.id, 'gemini-2.5-flash');
  assert.equal(balanced[0].usdPer1M, 1.4);
  const cjs = require('../dist/index.cjs');
  assert.deepEqual(cjs.cheapestFor(filter), balanced);

  const tools = { tools: true, vision: false };
  assert.equal(cheapestFor(tools, 1)[0].model.id, 'deepseek-v3');
  assert.equal(cheapestFor(tools, 0)[0].model.id, 'llama-3.3-70b-instruct');
  assert.equal(cheapestFor({ provider: 'openai', reasoning: true }, 0.75)[0].usdPer1M, 3.5);
  for (const share of [-0.1, 1.1, NaN, Infinity]) {
    assert.throws(() => cheapestFor({}, share), RangeError);
  }
});
