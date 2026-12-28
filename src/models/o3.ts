import type { ModelSpec } from './types.js';
export const o3Model: ModelSpec = { id: 'o3', provider: 'openai', family: 'o-series', contextWindow: 200_000, maxOutputTokens: 100_000, pricing: { inputPer1M: 2.0, outputPer1M: 8.0, cachedInputPer1M: 0.5 }, capabilities: { vision: true, tools: true, caching: true, reasoning: true, jsonMode: true } };
