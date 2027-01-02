// Lints component CSS. Only rules that code can check reliably live here.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { root } from './lib.mjs';

const dirs = ['src', 'site/examples/patterns'];
const files = dirs.flatMap((dir) => readdirSync(join(root, dir), { recursive: true }).filter((f) => f.endsWith('.css')).map((f) => join(dir, f)));
const defined = new Set(readFileSync(join(root, 'dist/tokens.css'), 'utf8').match(/--ds-[a-z0-9-]+(?=:)/g));
const errors = [];
const rules = [
  ['color-literal', /#[0-9a-f]{3,8}\b|\b(rgb|hsl|oklch)a?\(/i, 'use a colour token'],
  ['no-primitive', /--ds-ref-(color|space|radius|shadow|duration|z)-/, 'use a semantic or component token'],
  ['motion-no-all', /transition:\s*all\b/, 'name the properties'],
  ['motion-no-ease-in', /\bease-in\b(?!-out)/, 'use an ease-out token'],
  ['layer-tokens', /z-index:\s*-?\d/, 'use a layer token'],
];

for (const file of files) {
  const css = readFileSync(join(root, file), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  css.split('\n').forEach((line, i) => {
    for (const [id, pattern, fix] of rules) if (pattern.test(line)) errors.push(`${file}:${i + 1} rule/${id}: ${fix}`);
    if (line.includes(':hover') && !line.includes('@media (hover: hover)')) errors.push(`${file}:${i + 1} rule/motion-hover: gate hover behind @media (hover: hover)`);
  });
  for (const [, name] of css.matchAll(/var\((--ds-[a-z0-9-]+)/g)) if (!defined.has(name)) errors.push(`${file}: ${name} is not a token`);
}
if (errors.length) { console.error([...new Set(errors)].join('\n')); process.exit(1); }
console.log(`OK: ${files.length} stylesheets follow the style rules`);
