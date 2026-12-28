import type { ModelSpec } from './types.js';
export const gemini25Flash: ModelSpec = { id: 'gemini-2.5-flash', provider: 'google', family: 'gemini-2.5', contextWindow: 1_048_576, maxOutputTokens: 65_536, pricing: { inputPer1M: 0.3, outputPer1M: 2.5, cachedInputPer1M: 0.075 }, capabilities: { vision: true, tools: true, caching: true, reasoning: true, jsonMode: true } };
