# How it works

Base UI supplies behaviour and accessibility. Tokens supply every visual value. Each component adds a small API and one stylesheet.

## Three tiers of tokens

| Tier | Example variable | Used by |
| --- | --- | --- |
| Primitive | `--ds-ref-color-pink-600` | Semantic tokens only |
| Semantic | `--ds-color-bg-primary-rest` | Component tokens and layouts |
| Component | `--ds-button-primary-bg-rest` | That component's stylesheet |

The build fails if a component stylesheet uses a primitive or a literal colour. See [Architecture](architecture.md) and [Naming](naming.md).

## Themes

Themes change semantic values only. `[data-theme]` works on the root and on nested subtrees.

## Styling a component

Pick a `variant` and `size` first. Use `className` for width and placement, not for colour or height. To change a look across the product, edit its component token file.

## State is in data attributes

Style states with the attributes each page lists under Styling hooks, such as `[data-disabled]` or `[data-popup-open]`.

## Two API shapes

- **Element components** (Button, Input, Checkbox, Switch, Card) take the props of the element or Base UI part they wrap, plus a few of their own.
- **Composed components** (Select, Dialog, Menu, Tabs, Toast) take data, such as `options` or `items`, and build the parts for you. They accept only the props listed on their page. This keeps use consistent, at the cost of custom anatomy.
