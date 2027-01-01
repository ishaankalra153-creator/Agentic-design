# Agentic Design System

Foundation-first design system: design tokens first, Base UI components second.

**Status:** foundations and token architecture. No components yet.

```bash
npm run validate   # tier rules, naming, references, theme parity, contrast
npm run build      # validate, then generate dist/tokens.css and the reference page
```

No dependencies to install. Node 18 or later.

## Use the tokens

```css
@import "./dist/tokens.css";
```

Set `data-theme="dark"` on `<html>` or any subtree for dark mode.

Geist is the typeface. The tokens name it but do not load it: install the `geist` package (or self-host the fonts) in the app that consumes them.

## Docs

1. [Architecture](docs/tokens/architecture.md)
2. [Naming](docs/tokens/naming.md)
3. [Using and extending](docs/tokens/extending.md)
4. [Foundations](docs/tokens/foundations.md)
5. [Reference](docs/tokens/reference.md) (generated)
