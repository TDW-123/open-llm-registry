import type { ModelSpec } from './types.js';
export const claude37Sonnet: ModelSpec = { id: 'claude-3-7-sonnet', provider: 'anthropic', family: 'claude-3.7', contextWindow: 200_000, maxOutputTokens: 64_000, pricing: { inputPer1M: 3.0, outputPer1M: 15.0, cachedInputPer1M: 0.3 }, capabilities: { vision: true, tools: true, caching: true, reasoning: true, jsonMode: true } };
