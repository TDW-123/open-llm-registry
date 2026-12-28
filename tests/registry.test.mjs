import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import test from 'node:test';
import { estimateCostUsd, getModel, listModels } from '../dist/index.mjs';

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
