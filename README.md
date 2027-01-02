# Agentic Design System

Foundation-first design system: design tokens first, Base UI components second.

Seventy components on Base UI, a documentation site that renders them, and guidance files for coding agents.

Accordion, Alert, Avatar, Badge, Button, Card, Checkbox, Dialog, Input, Menu, Popover, Radio Group, Segmented Control, Select, Slider, Switch, Tabs, Textarea, Toast, Tooltip.

```bash
npm install
npm run dev      # documentation site
npm run check    # token rules, contrast, style lint, prop docs, types
npm run build    # check, then build the site into site-dist/
```

Requires Node 20.19 or later.

## Use the components

The source is consumed directly; it is not published to npm yet.

```tsx
import { Button, ToastProvider } from './src';
```

## Layout

| Path | Contents |
| --- | --- |
| `tokens/` | Token source (DTCG JSON) |
| `dist/tokens.css` | Generated CSS variables |
| `src/components/` | One folder per component |
| `site/` | Documentation site and demos |
| `.agents/skills/design-system/` | Guidance for agents, also rendered by the site |
| `scripts/` | Token build and checks |
| `docs/` | Token docs, decisions, research notes |

## Use the tokens

```css
@import "./dist/tokens.css";
```

Set `data-theme="dark"` on `<html>` or any subtree for dark mode.

Geist is the typeface. The tokens name it but do not load it: load `geist` or `@fontsource-variable/geist` in the consuming app.

## Docs

1. [Architecture](docs/tokens/architecture.md)
2. [Naming](docs/tokens/naming.md)
3. [Using and extending](docs/tokens/extending.md)
4. [Foundations](docs/tokens/foundations.md)
5. [Reference](docs/tokens/reference.md) (generated)

## Documentation site

- Pages are listed in `site/pages.json`; their text is the Markdown in `docs/` and `.agents/skills/design-system/`.
- Live examples are in `site/examples/<component>/`, playgrounds in `site/playgrounds.tsx`.
- The build also writes each page as Markdown, plus `llms.txt` and `llms-full.txt`.
