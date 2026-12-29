# open-llm-registry

[![CI](https://github.com/TDW-123/open-llm-registry/actions/workflows/ci.yml/badge.svg)](https://github.com/TDW-123/open-llm-registry/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Dependencies](https://img.shields.io/badge/dependencies-0-brightgreen.svg)](package.json)

**Zero-dependency TypeScript package, CLI, and auto-generated `catalog.json` of LLM pricing per 1M tokens, context windows, and capabilities — 1 file = 1 model PR.**

## Why This Exists

Every AI app hardcodes model pricing tables that go stale immediately. `open-llm-registry` keeps every model as a standalone file under `src/models/` and automatically generates `catalog.json` on build.

## Benchmark

Measured on Node.js (`npm run bench`):

| Models | Workload | Total Time | Throughput |
| ---: | --- | ---: | --- |
| 12 | 100,000 cost calculations | 17.50 ms | **5,712,947 ops/sec** |

## Quick Start

```ts
import { estimateCostUsd, listModels } from 'open-llm-registry';

const reasoningModels = listModels({ reasoning: true });
const cost = estimateCostUsd('claude-sonnet-4', { inputTokens: 12000, outputTokens: 1500, cachedInputTokens: 8000 });
```

## Compare models for a workload

`cheapestFor` accepts the same filters as `listModels`. It ranks matching models by USD per million total tokens, assuming no cache hits. The optional second argument is the input share (0 to 1), defaulting to equal input and output. Ties keep catalog order. If no models match, the result is an empty array.

```ts
import { cheapestFor } from 'open-llm-registry';

// 750,000 input tokens and 250,000 output tokens across requests
const [best] = cheapestFor({ vision: true, tools: true }, 0.75);
if (best) console.log(best.model.id, best.usdPer1M);
```

## Contributing

Add a new model in 2 minutes — see [CONTRIBUTING.md](CONTRIBUTING.md).

## 15 Good First Issues

1. Add `gpt-4o-mini` model entry
2. Add `o4-mini` model entry
3. Add `claude-opus-4` model entry
4. Add `gemini-2.0-flash` model entry
5. Add `grok-3` model entry
6. Add `command-r-plus` (Cohere) model entry
7. Add `qwen-2.5-coder-32b` model entry
8. Add `mistral-small-3` model entry
9. Add `llama-4-scout` model entry
10. Add `phi-4` model entry
11. Add batch discount pricing metadata
12. Add `compareModels()` CLI command
13. Add `cheapestFor()` helper ranking models by capability & cost
14. Add CSV/Markdown table exporter script
15. Add JSON Schema validation test for `catalog.json`

## License

[MIT](LICENSE) © TDW-123
