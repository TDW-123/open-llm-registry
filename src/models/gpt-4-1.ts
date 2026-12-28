import type { ModelSpec } from './types.js';
export const gpt41: ModelSpec = { id: 'gpt-4.1', provider: 'openai', family: 'gpt-4.1', contextWindow: 1_047_576, maxOutputTokens: 32_768, pricing: { inputPer1M: 2.0, outputPer1M: 8.0, cachedInputPer1M: 0.5 }, capabilities: { vision: true, tools: true, caching: true, reasoning: false, jsonMode: true } };
