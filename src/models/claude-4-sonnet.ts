import type { ModelSpec } from './types.js';
export const claude4Sonnet: ModelSpec = { id: 'claude-sonnet-4', provider: 'anthropic', family: 'claude-4', contextWindow: 200_000, maxOutputTokens: 64_000, pricing: { inputPer1M: 3.0, outputPer1M: 15.0, cachedInputPer1M: 0.3 }, capabilities: { vision: true, tools: true, caching: true, reasoning: true, jsonMode: true } };
