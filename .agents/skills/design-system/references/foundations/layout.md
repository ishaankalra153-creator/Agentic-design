# Layout

Design the narrow screen first, then add columns as width allows.

## Breakpoints

<!-- demo: breakpoints -->

## Containers

| Token | Width | For |
| --- | --- | --- |
| `size.container.menu` | 200px | Menus |
| `size.container.toast` | 360px | Toasts and small dialogs |
| `size.container.dialog` | 480px | Dialogs |
| `size.container.prose` | 720px | Reading columns |
| `size.container.page` | 1200px | Page content |

## Grids

Let the column count follow the space with a fluid grid, and take gaps from spacing tokens.

```css
.grid { display: grid; gap: var(--ds-space-gap-lg); grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr)); }
```

## Edges

| Rule | Value |
| --- | --- |
| Page gutter on phones | `space.inset.md` |
| Page gutter on desktop | `space.inset.xl` |
| Anything fixed to an edge | Add `env(safe-area-inset-*)` |

## Scope

These components are React DOM components for desktop and mobile web, including web views. React Native would reuse the tokens but needs its own components.

## Rules

- `rule/layout-mobile-first`: design the narrow layout first.
- `rule/layout-input-method`: adapt to pointer type, not only width.
