/** Every page in the site. Markdown is read from the same files agents use. */
import list from './pages.json';
import { expand } from './expand.mjs';

const raw = import.meta.glob<string>(
  ['../docs/**/*.md', '../.agents/skills/design-system/**/*.md', './examples/**/*.tsx', './examples/patterns/*.css', '../tokens/component/*.json'],
  { query: '?raw', import: 'default', eager: true },
);
export const read = (path: string) =>
  raw[path.startsWith('site/') ? `./${path.slice(5)}` : `../${path}`] ?? `# Missing\n\n${path}`;

export type Page = { path: string; title: string; group: string; source: string; category?: string };
export const pages: Page[] = list;

export const pageMarkdown = (page: Page) => expand(read(page.source), read, page.path === '/' || page.path === '/components' ? pages : undefined);

/** Resolve a relative .md link to a site route. */
export function routeFor(href: string): string | undefined {
  const file = href.split('/').pop()?.split('#')[0];
  return pages.find((p) => p.source.endsWith(`/${file}`))?.path;
}
