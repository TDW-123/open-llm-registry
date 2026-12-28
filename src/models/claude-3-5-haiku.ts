import type { ModelSpec } from './types.js';
export const claude35Haiku: ModelSpec = { id: 'claude-3-5-haiku', provider: 'anthropic', family: 'claude-3.5', contextWindow: 200_000, maxOutputTokens: 8_192, pricing: { inputPer1M: 0.8, outputPer1M: 4.0, cachedInputPer1M: 0.08 }, capabilities: { vision: false, tools: true, caching: true, reasoning: false, jsonMode: true } };
