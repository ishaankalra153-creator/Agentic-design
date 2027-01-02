import { load, isRef, cssName } from './lib.mjs';

const { primitive, base, themes, component, manifests, errors } = load();
const fail = (m) => errors.push(m);
const semantic = new Map([...base, ...themes.light]);

const SEGMENT = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const CATEGORIES = new Set([...primitive.keys(), ...semantic.keys()].map((k) => k.split('.')[0]));
const COLOR_PROPS = ['color', 'bg', 'fg', 'border'];
const ROLES = ['canvas', 'surface', 'overlay', 'muted', 'disabled', 'scrim', 'inverse', 'solid', 'neutral', 'focus', 'primary', 'secondary', 'destructive', 'success', 'warning', 'info', 'violet', 'sky', 'teal', 'plum', 'crimson'];
const MODIFIERS = ['rest', 'hover', 'active', 'subtle', 'muted', 'strong', 'disabled', 'on', 'text'];
const PROPS = ['bg', 'fg', 'border', 'border-width', 'radius', 'height', 'width', 'padding', 'padding-x', 'padding-y', 'gap', 'shadow', 'gradient', 'layer', 'duration', 'easing'];
const STATES = ['rest', 'hover', 'active', 'focus', 'disabled', 'invalid', 'checked', 'selected', 'highlighted'];
const SIZES = ['xs', 'sm', 'md', 'lg', 'xl'];

for (const k of [...primitive.keys(), ...semantic.keys(), ...component.keys()])
  for (const s of k.split('.')) if (!SEGMENT.test(s)) fail(`${k}: segment "${s}" must be lowercase kebab-case`);

// Tier 1: raw values only
for (const [k, t] of primitive) if (JSON.stringify(t.value).includes('{')) fail(`${k}: primitives must not reference other tokens`);

// Tier 2: references to primitives only
for (const [label, map] of [['base', base], ['light', themes.light], ['dark', themes.dark]])
  for (const [k, t] of map) {
    const values = t.type === 'typography' ? Object.values(t.value) : [t.value];
    for (const v of values) {
      if (!isRef(v)) fail(`${label} ${k}: semantic tokens must reference a primitive, got ${JSON.stringify(v)}`);
      else if (!primitive.has(v.slice(1, -1))) fail(`${label} ${k}: ${v} is not a primitive`);
    }
    const p = k.split('.');
    if (p[0] === 'color') {
      if (p.length !== 4) fail(`${k}: semantic colour is color.{property}.{role}.{modifier}`);
      else if (!['bg', 'fg', 'border'].includes(p[1]) || !ROLES.includes(p[2]) || !MODIFIERS.includes(p[3]))
        fail(`${k}: property, role or modifier is not in the vocabulary`);
    }
  }

// Themes must expose the same contract
for (const k of themes.light.keys()) if (!themes.dark.has(k)) fail(`dark theme is missing ${k}`);
for (const k of themes.dark.keys()) if (!themes.light.has(k)) fail(`light theme is missing ${k}`);

// Tier 3
for (const [k, t] of component) {
  const [name, ...rest] = k.split('.');
  if (CATEGORIES.has(name)) fail(`${k}: component name "${name}" collides with a token category`);
  const last = rest.at(-1);
  const hasSuffix = STATES.includes(last) || SIZES.includes(last);
  const suffix = hasSuffix ? rest.pop() : undefined;
  const prop = rest.pop();
  if (!PROPS.includes(prop)) { fail(`${k}: "${prop}" is not an allowed property`); continue; }
  const isColor = COLOR_PROPS.includes(prop);
  if (isColor && !STATES.includes(suffix)) fail(`${k}: colour tokens must end in a state`);
  const { parts, variants } = manifests[name];
  for (const s of rest) if (!parts.includes(s) && !variants.includes(s)) fail(`${k}: "${s}" is not a declared part or variant`);

  if (!isRef(t.value)) { fail(`${k}: component tokens must be references`); continue; }
  const target = t.value.slice(1, -1);
  const themed = isColor || ['shadow', 'gradient', 'duration', 'easing', 'layer'].includes(prop);
  if (!semantic.has(target) && !primitive.has(target)) fail(`${k}: ${t.value} does not exist (component tokens cannot reference each other)`);
  else if (themed && !semantic.has(target)) fail(`${k}: "${prop}" must go through a semantic token`);
}

// Flattened CSS names must be unique
const seen = new Map();
for (const [tier, map] of [['primitive', primitive], ['semantic', semantic], ['component', component]])
  for (const k of map.keys()) {
    const n = cssName(tier, k);
    if (seen.has(n)) fail(`${k}: CSS name ${n} collides with ${seen.get(n)}`);
    seen.set(n, k);
  }

// WCAG contrast
function luminance(value) {
  const [L, C, H] = value.match(/oklch\(([^)/]+)/)[1].trim().split(/\s+/).map(Number);
  const a = C * Math.cos((H * Math.PI) / 180), b = C * Math.sin((H * Math.PI) / 180);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const [r, g, bl] = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ].map((x) => Math.min(1, Math.max(0, x)));
  return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
}
const pairs = [];
const surfaces = ['bg.canvas.rest', 'bg.surface.rest', 'bg.muted.rest'];
for (const s of surfaces) for (const f of ['neutral.rest', 'neutral.muted']) pairs.push([`fg.${f}`, s, 4.5]);
for (const r of ['primary', 'secondary', 'destructive'])
  for (const st of ['rest', 'hover', 'active']) pairs.push([`fg.${r}.on`, `bg.${r}.${st}`, 4.5]);
for (const r of ['success', 'warning', 'info']) pairs.push([`fg.${r}.on`, `bg.${r}.rest`, 4.5]);
for (const r of ['primary', 'destructive', 'success', 'warning', 'info']) {
  pairs.push([`fg.${r}.text`, 'bg.canvas.rest', 4.5], [`fg.${r}.text`, `bg.${r}.subtle`, 4.5]);
}
pairs.push(['fg.primary.on', 'bg.neutral.strong', 3]);
for (const f of ['on', 'muted']) pairs.push([`fg.inverse.${f}`, 'bg.inverse.rest', 4.5]);
for (const s of ['rest', 'hover', 'active']) pairs.push(['fg.solid.on', `bg.solid.${s}`, 4.5]);
for (const h of ['violet', 'sky', 'teal', 'plum', 'crimson']) pairs.push([`fg.${h}.text`, `bg.${h}.subtle`, 4.5]);
for (const b of ['focus.rest', 'neutral.strong', 'destructive.rest']) pairs.push([`border.${b}`, 'bg.canvas.rest', 3], [`border.${b}`, 'bg.surface.rest', 3]);

let checked = 0;
for (const [mode, map] of Object.entries(themes)) for (const [f, b, min] of pairs) {
  const get = (p) => {
    const value = primitive.get(map.get(`color.${p}`)?.value?.slice(1, -1))?.value;
    return value && luminance(value);
  };
  if (get(f) === undefined || get(b) === undefined) { fail(`contrast ${mode}: ${f} on ${b} has a missing token`); continue; }
  const [hi, lo] = [get(f), get(b)].sort((x, y) => y - x);
  const ratio = (hi + 0.05) / (lo + 0.05);
  checked++;
  if (ratio < min) fail(`contrast ${mode}: ${f} on ${b} is ${ratio.toFixed(2)}, needs ${min}`);
}

if (errors.length) { console.error(errors.join('\n')); console.error(`\n${errors.length} problem(s)`); process.exit(1); }
console.log(`OK: ${primitive.size} primitive, ${semantic.size} semantic, ${component.size} component tokens; ${checked} contrast pairs pass`);
