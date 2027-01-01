import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => JSON.parse(readFileSync(join(root, 'tokens', p), 'utf8'));
const list = (d) => readdirSync(join(root, 'tokens', d)).filter((f) => f.endsWith('.json')).sort();
export const isRef = (v) => typeof v === 'string' && /^\{[^}]+\}$/.test(v);

/** Flatten a DTCG tree into Map<path, {value, type, description}>. */
export function flatten(tree, out = new Map(), path = [], type) {
  type = tree.$type ?? type;
  if ('$value' in tree) {
    out.set(path.join('.'), { value: tree.$value, type, description: tree.$description });
    return out;
  }
  for (const [k, v] of Object.entries(tree)) if (!k.startsWith('$')) flatten(v, out, [...path, k], type);
  return out;
}

function merge(files, errors) {
  const out = new Map();
  for (const f of files) for (const [k, v] of flatten(read(f))) {
    if (out.has(k)) errors.push(`${f}: duplicate token "${k}"`);
    out.set(k, v);
  }
  return out;
}

export function load() {
  const errors = [];
  const primitive = merge(list('primitive').map((f) => `primitive/${f}`), errors);
  const base = merge(['semantic/base.json'], errors);
  const themes = Object.fromEntries(['light', 'dark'].map((m) => [m, merge([`semantic/theme.${m}.json`], errors)]));
  const component = merge(list('component').map((f) => `component/${f}`), errors);
  const manifests = Object.fromEntries(list('component').flatMap((f) =>
    Object.entries(read(`component/${f}`)).map(([name, t]) => [name, t.$extensions?.ds ?? { parts: [], variants: [] }])));
  return { primitive, base, themes, component, manifests, errors };
}

export const cssName = (tier, path) => `--ds-${tier === 'primitive' ? 'ref-' : ''}${path.replaceAll('.', '-')}`;
