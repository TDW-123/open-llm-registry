import { performance } from 'node:perf_hooks';
import { estimateCostUsd, listModels } from '../dist/index.mjs';
const iterations = 100_000;
const start = performance.now();
for (let i = 0; i < iterations; i += 1) {
  estimateCostUsd('claude-sonnet-4', { inputTokens: 12000, outputTokens: 1500, cachedInputTokens: 8000 });
}
const elapsedMs = performance.now() - start;
console.log(JSON.stringify({ models: listModels().length, workload: '100,000 cost calculations', elapsedMs: Number(elapsedMs.toFixed(2)), opsPerSec: Math.round((iterations / elapsedMs) * 1000) }, null, 2));
