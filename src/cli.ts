import { estimateCostUsd, listModels } from './index.js';
const argv = process.argv.slice(2);
if (argv.includes('--help') || argv.includes('-h')) {
  console.log('open-llm-registry v1.0.0\nUsage:\n  open-llm-registry list [--provider openai] [--reasoning]\n  open-llm-registry cost <model-id> <inputTokens> <outputTokens>');
  process.exit(0);
}
if (argv.includes('--version') || argv.includes('-v')) { console.log('1.0.0'); process.exit(0); }
if (argv[0] === 'cost') {
  const [, id = '', inp = '0', out = '0'] = argv;
  console.log(JSON.stringify({ model: id, costUsd: estimateCostUsd(id, { inputTokens: Number(inp), outputTokens: Number(out) }) }));
} else {
  const pIdx = argv.indexOf('--provider');
  const provider = pIdx !== -1 ? argv[pIdx + 1] : undefined;
  const reasoning = argv.includes('--reasoning') ? true : undefined;
  console.log(JSON.stringify(listModels({ provider, reasoning }), null, 2));
}
