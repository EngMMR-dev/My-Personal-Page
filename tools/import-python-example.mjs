import { readFile, writeFile } from 'node:fs/promises';

// The original file contains HTML-escaped quotes and comparison operators.
const original = await readFile(new URL('../REAL SCRIPT.py', import.meta.url), 'utf8');
const entities = { '&#39;': "'", '&quot;': '"', '&lt;': '<', '&gt;': '>', '&amp;': '&' };
const source = original.replace(/&#39;|&quot;|&lt;|&gt;|&amp;/g, entity => entities[entity])
  .replace(/\r\n/g, '\n');
const lines = source.split('\n').map(line => `  ${JSON.stringify(line)},`);
const output = '// Generated from REAL SCRIPT.py by tools/import-python-example.mjs.\n'
  + 'export const pythonSource = [\n' + lines.join('\n') + "\n].join('\\n');\n";
await writeFile(new URL('../src/app/python-source.ts', import.meta.url), output, 'utf8');
