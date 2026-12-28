export interface ModelCapabilities {
  readonly vision: boolean;
  readonly tools: boolean;
  readonly caching: boolean;
  readonly reasoning: boolean;
  readonly jsonMode: boolean;
}

export interface ModelPricing {
  readonly inputPer1M: number;
  readonly outputPer1M: number;
  readonly cachedInputPer1M?: number | undefined;
}

export interface ModelSpec {
  readonly id: string;
  readonly provider: string;
  readonly family: string;
  readonly contextWindow: number;
  readonly maxOutputTokens: number;
  readonly pricing: ModelPricing;
  readonly capabilities: ModelCapabilities;
}
