// Every prop a component declares must appear in its guidance file.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { root } from './lib.mjs';

const names = ['button', 'input', 'checkbox', 'switch', 'select', 'dialog', 'menu', 'tabs', 'card', 'toast'];
const errors = [];
for (const name of names) {
  const code = readFileSync(join(root, `src/components/${name}/${name}.tsx`), 'utf8');
  const doc = readFileSync(join(root, `.agents/skills/design-system/references/components/${name}.md`), 'utf8');
  for (const [, body] of code.matchAll(/export type \w+(?:Props|Options) = [^{;]*\{\n([\s\S]*?)\n\};/g))
    for (const [, prop] of body.matchAll(/^ {2}'?([\w-]+)'?\??:/gm))
      if (!doc.includes(`| \`${prop}\` |`)) errors.push(`${name}: prop "${prop}" is not documented`);
}
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`OK: props documented for ${names.length} components`);
