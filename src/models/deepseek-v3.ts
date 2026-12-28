import type { ModelSpec } from './types.js';
export const deepseekV3: ModelSpec = { id: 'deepseek-v3', provider: 'deepseek', family: 'deepseek-v', contextWindow: 128_000, maxOutputTokens: 8_192, pricing: { inputPer1M: 0.27, outputPer1M: 1.1, cachedInputPer1M: 0.07 }, capabilities: { vision: false, tools: true, caching: true, reasoning: false, jsonMode: true } };
