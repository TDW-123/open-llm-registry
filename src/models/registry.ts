import { claude35Haiku } from './claude-3-5-haiku.js';
import { claude37Sonnet } from './claude-3-7-sonnet.js';
import { claude4Sonnet } from './claude-4-sonnet.js';
import { deepseekR1 } from './deepseek-r1.js';
import { deepseekV3 } from './deepseek-v3.js';
import { gemini25Flash } from './gemini-2-5-flash.js';
import { gemini25Pro } from './gemini-2-5-pro.js';
import { gpt41 } from './gpt-4-1.js';
import { gpt4o } from './gpt-4o.js';
import { llama3370b } from './llama-3-3-70b.js';
import { mistralLarge2 } from './mistral-large-2.js';
import { o3Model } from './o3.js';
import type { ModelSpec } from './types.js';

const MODELS: readonly ModelSpec[] = [
  gpt4o, gpt41, o3Model,
  claude4Sonnet, claude37Sonnet, claude35Haiku,
  gemini25Pro, gemini25Flash,
  deepseekR1, deepseekV3,
  llama3370b, mistralLarge2,
];

const BY_ID = new Map<string, ModelSpec>(MODELS.map((m) => [m.id, m]));

export interface ModelFilter {
  readonly provider?: string | undefined;
  readonly minContext?: number | undefined;
  readonly vision?: boolean | undefined;
  readonly tools?: boolean | undefined;
  readonly caching?: boolean | undefined;
  readonly reasoning?: boolean | undefined;
  readonly jsonMode?: boolean | undefined;
}

export function listModels(filter?: ModelFilter): ModelSpec[] {
  return MODELS.filter((m) => {
    if (filter?.provider && m.provider.toLowerCase() !== filter.provider.toLowerCase()) return false;
    if (filter?.minContext !== undefined && m.contextWindow < filter.minContext) return false;
    if (filter?.vision !== undefined && m.capabilities.vision !== filter.vision) return false;
    if (filter?.tools !== undefined && m.capabilities.tools !== filter.tools) return false;
    if (filter?.caching !== undefined && m.capabilities.caching !== filter.caching) return false;
    if (filter?.reasoning !== undefined && m.capabilities.reasoning !== filter.reasoning) return false;
    if (filter?.jsonMode !== undefined && m.capabilities.jsonMode !== filter.jsonMode) return false;
    return true;
  });
}

/** Rank matching models by USD per million combined tokens, assuming no cache hits. */
export function cheapestFor(filter?: ModelFilter, inputShare = 0.5) {
  if (!Number.isFinite(inputShare) || inputShare < 0 || inputShare > 1) {
    throw new RangeError('inputShare must be between 0 and 1');
  }
  return listModels(filter)
    .map((model) => ({
      model,
      usdPer1M: inputShare * model.pricing.inputPer1M + (1 - inputShare) * model.pricing.outputPer1M,
    }))
    .sort((a, b) => a.usdPer1M - b.usdPer1M);
}

export function getModel(id: string): ModelSpec | undefined {
  return BY_ID.get(id);
}

export function estimateCostUsd(
  id: string,
  usage: { readonly inputTokens: number; readonly outputTokens: number; readonly cachedInputTokens?: number | undefined },
): number {
  const model = BY_ID.get(id);
  if (!model) throw new Error(`Unknown model "${id}"`);
  const cached = usage.cachedInputTokens ?? 0;
  const cachedRate = model.pricing.cachedInputPer1M ?? model.pricing.inputPer1M;
  const regularInput = Math.max(0, usage.inputTokens - cached);
  return Number((
    (regularInput / 1_000_000) * model.pricing.inputPer1M +
    (cached / 1_000_000) * cachedRate +
    (usage.outputTokens / 1_000_000) * model.pricing.outputPer1M
  ).toFixed(6));
}

export type { ModelCapabilities, ModelPricing, ModelSpec } from './types.js';
