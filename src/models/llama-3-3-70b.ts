import type { ModelSpec } from './types.js';
export const llama3370b: ModelSpec = { id: 'llama-3.3-70b-instruct', provider: 'meta', family: 'llama-3.3', contextWindow: 128_000, maxOutputTokens: 8_192, pricing: { inputPer1M: 0.59, outputPer1M: 0.79 }, capabilities: { vision: false, tools: true, caching: false, reasoning: false, jsonMode: true } };
