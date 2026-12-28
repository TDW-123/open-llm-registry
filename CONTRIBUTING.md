# Contributing to open-llm-registry

## First PR in 2 Minutes
1. Create `src/models/<model-id>.ts` exporting a `ModelSpec`.
2. Add it to `src/models/registry.ts`.
3. Run `npm run typecheck && npm run build && npm test` (auto-updates `catalog.json`).
4. Commit your model file + `catalog.json`.
5. Open a PR with a link to official pricing docs.
