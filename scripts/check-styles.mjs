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
// Geometry rules for component CSS: numbers that have a token must use it.
// A deliberate exception is written on the same line as: /* allow: reason */
const platformType = /(action-sheet|alert-dialog|bottom-sheet|date-picker|tab-bar|top-bar|wheel-picker)\.css$/;
const tokenSizes = new Set([12, 16, 20, 24, 28, 32, 40, 44, 48]);
const px = (value) => [...value.replace(/var\([^()]*\)/g, '').matchAll(/(?<![\w.-])(\d*\.?\d+)(px|rem)\b/g)].map(([, n, u]) => Number(n) * (u === 'rem' ? 16 : 1));
for (const file of files.filter((f) => f.startsWith('src'))) {
  readFileSync(join(root, file), 'utf8').split('\n').forEach((line, i) => {
    if (line.includes('/* allow:')) return;
    const at = `${file}:${i + 1} rule/`;
    for (const [, prop, value] of line.replace(/\/\*.*?\*\//g, '').matchAll(/(?<![\w-])((?:min-)?(?:width|height)|(?:padding|margin|gap|row-gap|column-gap)[a-z-]*|border[a-z-]*radius|font-size):\s*([^;{}]+)/g)) {
      const found = px(value);
      if (/radius/.test(prop) && found.some((n) => n > 0)) errors.push(`${at}radius-token: ${prop}: ${value.trim()} - use a radius token`);
      else if (/^(padding|margin|gap|row-gap|column-gap)/.test(prop) && found.some((n) => n > 2)) errors.push(`${at}space-token: ${prop}: ${value.trim()} - use a space token`);
      else if (/^(min-)?(width|height)$/.test(prop) && found.some((n) => tokenSizes.has(n))) errors.push(`${at}size-token: ${prop}: ${value.trim()} - use a size token`);
      else if (prop === 'font-size' && found.length && !platformType.test(file)) errors.push(`${at}type-token: ${prop}: ${value.trim()} - use a typography token`);
    }
  });
}
if (errors.length) { console.error([...new Set(errors)].join('\n')); process.exit(1); }
console.log(`OK: ${files.length} stylesheets follow the style rules`);
