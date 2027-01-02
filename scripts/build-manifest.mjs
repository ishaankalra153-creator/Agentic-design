// Writes manifest.json: one machine-readable entry per component, read from its source and guidance file.
// `--check` fails when the committed file is out of date.
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { root } from './lib.mjs';

const skill = '.agents/skills/design-system';
const read = (path) => readFileSync(join(root, path), 'utf8');
const section = (doc, title) => doc.split(`\n## ${title}\n`)[1]?.split('\n## ')[0]?.trim() ?? '';
const bullets = (text) => text.split('\n').filter((l) => l.startsWith('- ')).map((l) => l.slice(2));

const components = readdirSync(join(root, 'src/components')).sort().map((name) => {
  const docPath = `${skill}/references/components/${name}.md`;
  const doc = read(docPath);
  const code = readdirSync(join(root, `src/components/${name}`)).filter((f) => /\.tsx?$/.test(f) && f !== 'index.ts').sort().map((f) => read(`src/components/${name}/${f}`)).join('\n');
  const css = `src/components/${name}/${name}.css`;
  const exported = [...code.matchAll(/^export (?:function|const) (\w+)/gm)].map((m) => m[1]);
  const props = section(doc, 'Props').split('\n').filter((l) => l.startsWith('|')).slice(2).map((l) => {
    const [part, prop, values] = l.split(/(?<!\\)\|/).slice(1).map((c) => c.trim().replace(/\\\|/g, '|').replace(/`|\*\*/g, ''));
    return { part, prop, values };
  });
  return {
    name,
    summary: doc.split('\n').find((l, i) => i > 0 && l.trim())?.trim(),
    exports: exported,
    useWhen: bullets(section(doc, 'When to use')),
    avoidWhen: bullets(section(doc, 'When not to use')),
    props,
    rules: bullets(section(doc, 'Rules')),
    docs: docPath,
    source: `src/components/${name}/${name}.tsx`,
    ...(existsSync(join(root, css)) ? { styles: css } : {}),
  };
});

const out = JSON.stringify({ package: 'agentic-design', components }, null, 2) + '\n';
const path = join(root, skill, 'manifest.json');
if (process.argv.includes('--check')) {
  if (!existsSync(path) || readFileSync(path, 'utf8') !== out) { console.error('manifest.json is out of date: run npm run manifest'); process.exit(1); }
  console.log(`OK: manifest lists ${components.length} components`);
} else {
  writeFileSync(path, out);
  console.log(`Wrote ${components.length} components to ${skill}/manifest.json`);
}
