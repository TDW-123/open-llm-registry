import type { ModelSpec } from './types.js';
export const gpt4o: ModelSpec = { id: 'gpt-4o', provider: 'openai', family: 'gpt-4', contextWindow: 128_000, maxOutputTokens: 16_384, pricing: { inputPer1M: 2.5, outputPer1M: 10.0, cachedInputPer1M: 1.25 }, capabilities: { vision: true, tools: true, caching: true, reasoning: false, jsonMode: true } };
