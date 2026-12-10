import { createRequire } from 'node:module';
import { readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDir = dirname(fileURLToPath(import.meta.url));
const pluginDir = resolve(scriptDir, '..');
const require = createRequire(import.meta.url);
const tailwindPath = require.resolve('@tailwindcss/postcss');
const requireTw = createRequire(tailwindPath);
const postcss = requireTw('postcss');
const tailwind = requireTw('@tailwindcss/postcss');

const sourcePath = resolve(pluginDir, 'src/plugin.css');
const source = await readFile(sourcePath, 'utf8');
const result = await postcss([tailwind()]).process(source, { from: sourcePath });
await writeFile(
  resolve(pluginDir, 'src/generated-css.js'),
  `export const TAILWIND_CSS = ${JSON.stringify(result.css)};\n`,
);
console.log(`tailwind: ${result.css.length} bytes -> src/generated-css.js`);
