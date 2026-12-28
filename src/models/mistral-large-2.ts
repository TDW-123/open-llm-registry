import type { ModelSpec } from './types.js';
export const mistralLarge2: ModelSpec = { id: 'mistral-large-2', provider: 'mistral', family: 'mistral-large', contextWindow: 128_000, maxOutputTokens: 8_192, pricing: { inputPer1M: 2.0, outputPer1M: 6.0 }, capabilities: { vision: false, tools: true, caching: false, reasoning: false, jsonMode: true } };
