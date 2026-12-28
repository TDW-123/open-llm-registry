import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { build } from 'esbuild';
rmSync('dist', { recursive: true, force: true });
mkdirSync('dist', { recursive: true });
await Promise.all([
  build({ entryPoints: ['src/index.ts'], bundle: true, platform: 'node', target: 'node20', format: 'esm', outfile: 'dist/index.mjs' }),
  build({ entryPoints: ['src/index.ts'], bundle: true, platform: 'node', target: 'node20', format: 'cjs', outfile: 'dist/index.cjs' }),
  build({ entryPoints: ['src/cli.ts'], bundle: true, platform: 'node', target: 'node20', format: 'esm', outfile: 'dist/cli.mjs', banner: { js: '#!/usr/bin/env node' } }),
]);
execSync('npx tsc --emitDeclarationOnly', { stdio: 'inherit' });
const mod = await import('../dist/index.mjs');
writeFileSync('catalog.json', `${JSON.stringify(mod.listModels(), null, 2)}\n`, 'utf8');
console.log(`Built open-llm-registry (${mod.listModels().length} models in catalog.json)`);
