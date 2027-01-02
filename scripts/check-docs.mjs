// Every prop a component declares must appear in its guidance file.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { root } from './lib.mjs';

const names = ['button', 'input', 'checkbox', 'switch', 'select', 'dialog', 'menu', 'tabs', 'card', 'toast', 'badge', 'avatar', 'tooltip', 'popover', 'accordion', 'radio-group', 'segmented-control', 'slider', 'textarea', 'alert', 'combobox', 'number-field', 'toggle-group', 'filter-chip', 'progress', 'skeleton', 'empty-state', 'table', 'pagination', 'breadcrumb', 'drawer', 'top-bar', 'tab-bar', 'bottom-sheet', 'action-sheet', 'alert-dialog', 'fab', 'list', 'search-bar', 'snackbar', 'wheel-picker', 'date-picker', 'time-picker', 'button-group', 'kbd', 'otp-input', 'command', 'spinner', 'code-block', 'steps', 'tree', 'chart', 'image-view', 'middle-truncate', 'collapsible', 'date-range-picker', 'color-picker', 'scroll-area', 'divider', 'link', 'menubar', 'hover-card', 'toolbar', 'meter', 'file-upload', 'tag-input', 'rating', 'stat', 'timeline', 'description-list'];
const errors = [];
for (const name of names) {
  const code = readFileSync(join(root, `src/components/${name}/${name}.tsx`), 'utf8');
  const doc = readFileSync(join(root, `.agents/skills/design-system/references/components/${name}.md`), 'utf8');
  for (const [, id] of doc.matchAll(/<!-- example: ([\w/-]+) -->/g))
    if (!existsSync(join(root, `site/examples/${id}.tsx`))) errors.push(`${name}: example "${id}" is missing`);
  for (const heading of ['Examples', 'Import', 'Anatomy', 'Props', 'Keyboard', 'Accessibility', 'Styling hooks', 'Gotchas', 'When to use', 'Rules'])
    if (!doc.includes(`## ${heading}\n`)) errors.push(`${name}: section "${heading}" is missing`);
  for (const [, body] of code.matchAll(/export type \w+(?:Props|Options)(?:<\w+>)? = [^{;]*\{\n([\s\S]*?)\n\};/g))
    for (const [, prop] of body.matchAll(/^ {2}'?([\w-]+)'?\??:/gm))
      if (!doc.includes(`| \`${prop}\` |`)) errors.push(`${name}: prop "${prop}" is not documented`);
}
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`OK: props documented for ${names.length} components`);
