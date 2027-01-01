/** Every page in the site. Markdown is read from the same files agents use. */
const raw = import.meta.glob<string>(
  ['../docs/**/*.md', '../.agents/skills/design-system/**/*.md', '../README.md'],
  { query: '?raw', import: 'default', eager: true },
);
export const markdown = (path: string) => raw[`../${path}`] ?? `# Missing\n\n${path}`;

export type Page = { path: string; title: string; group: string; source?: string; view?: string };

const ref = '.agents/skills/design-system/references';
export const components = ['Button', 'Input', 'Checkbox', 'Switch', 'Select', 'Dialog', 'Menu', 'Tabs', 'Card', 'Toast'];

const docs = (group: string, base: string, entries: Array<[string, string, string]>): Page[] =>
  entries.map(([slug, title, file]) => ({ path: `/${base}/${slug}`, title, group, source: file }));

export const pages: Page[] = [
  { path: '/', title: 'Introduction', group: 'Getting started', view: 'home' },
  { path: '/agents', title: 'For agents', group: 'Getting started', source: '.agents/skills/design-system/SKILL.md' },
  { path: '/decisions', title: 'Architecture decisions', group: 'Getting started', source: 'docs/decisions/architecture.md' },
  { path: '/research', title: 'Research notes', group: 'Getting started', source: 'docs/research.md' },
  ...(['color:Colour', 'typography:Typography', 'spacing-and-sizing:Spacing and sizing', 'radius-border-elevation:Radius and elevation', 'motion:Motion', 'layout:Layout and responsive'].map(
    (entry) => {
      const [slug, title] = entry.split(':') as [string, string];
      return { path: `/foundations/${slug}`, title, group: 'Foundations', source: `${ref}/foundations/${slug}.md`, view: slug };
    },
  )),
  ...docs('Tokens', 'tokens', [
    ['architecture', 'Architecture', 'docs/tokens/architecture.md'],
    ['naming', 'Naming', 'docs/tokens/naming.md'],
    ['extending', 'Using and extending', 'docs/tokens/extending.md'],
    ['reference', 'Reference', 'docs/tokens/reference.md'],
  ]),
  ...components.map((title) => ({
    path: `/components/${title.toLowerCase()}`,
    title,
    group: 'Components',
    source: `${ref}/components/${title.toLowerCase()}.md`,
    view: 'component',
  })),
  ...docs('Patterns', 'patterns', [
    ['forms', 'Forms', `${ref}/patterns/forms.md`],
    ['overlays', 'Overlays', `${ref}/patterns/overlays.md`],
    ['feedback', 'Feedback and loading', `${ref}/patterns/feedback.md`],
    ['accessibility', 'Accessibility', `${ref}/patterns/accessibility.md`],
  ]),
];

/** Resolve a relative .md link to a site route. */
export function routeFor(href: string): string | undefined {
  const file = href.split('/').pop()?.split('#')[0];
  return pages.find((p) => p.source?.endsWith(`/${file}`))?.path;
}
