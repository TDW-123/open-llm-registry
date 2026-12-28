import type { ModelSpec } from './types.js';
export const gemini25Pro: ModelSpec = { id: 'gemini-2.5-pro', provider: 'google', family: 'gemini-2.5', contextWindow: 1_048_576, maxOutputTokens: 65_536, pricing: { inputPer1M: 1.25, outputPer1M: 10.0, cachedInputPer1M: 0.31 }, capabilities: { vision: true, tools: true, caching: true, reasoning: true, jsonMode: true } };
