import type { ModelSpec } from './types.js';
export const deepseekR1: ModelSpec = { id: 'deepseek-r1', provider: 'deepseek', family: 'deepseek-r', contextWindow: 128_000, maxOutputTokens: 8_192, pricing: { inputPer1M: 0.55, outputPer1M: 2.19, cachedInputPer1M: 0.14 }, capabilities: { vision: false, tools: false, caching: true, reasoning: true, jsonMode: true } };
