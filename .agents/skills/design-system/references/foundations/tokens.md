# Design tokens

A token is a named design decision. Components read names, never values, so one change in one file reaches every place that made the same decision.

## Three tiers

| Tier | Answers | Example | Lives in | Who edits it |
| --- | --- | --- | --- | --- |
| Primitive | What values exist? | `color.blue.600` | `tokens/primitive/` | System maintainers, rarely |
| Semantic | What is this value for? | `color.bg.primary.rest` | `tokens/semantic/` | Designers, when meaning or theme changes |
| Component | Which decision does this part use? | `button.primary.bg.rest` | `tokens/component/` | Whoever builds the component |

References only point one way: component to semantic to primitive. The validator fails the build if a tier skips ahead for a themed value, or if two component tokens point at each other.

## Follow one decision

Pick something on screen and see where its value comes from. Only the middle step changes between themes.

<!-- demo: token-trace -->

## Naming

A name is read from general to specific, so tokens sort and autocomplete in useful groups.

<!-- demo: token-names -->

### Roles

| Role | Means |
| --- | --- |
| `canvas`, `surface`, `overlay`, `muted` | Depth: the page, what sits on it, what floats, what recedes |
| `neutral` | Quiet chrome with no meaning of its own |
| `primary` | The brand blue: the main action, selection, links and focus |
| `secondary` | The action beside the main one |
| `destructive`, `success`, `warning`, `info` | Status. Never decoration |
| `inverse`, `solid` | Dark-on-light surfaces such as tooltips |

### Modifiers

| Modifier | Means |
| --- | --- |
| `rest`, `hover`, `active`, `disabled` | Interaction state |
| `subtle` | A tint behind content of the same role |
| `strong` | An edge or fill that must reach 3:1 |
| `on` | Content placed on the role's solid fill |
| `text` | The role as readable text on a normal surface |
| `muted` | Supporting content |

## How primitives map to semantics

The same semantic name points at a different primitive in each theme. This table is generated from the token files.

<!-- demo: token-mapping -->

## How components use them

Each component declares its own tokens, and each one points at a semantic token.

<!-- demo: token-components -->

## Theming

Set `data-theme` on any element. Everything inside it resolves against that theme, with no component changes. Both panels below are the same markup.

<!-- demo: token-theming -->

## Scaling the system

- A new component adds a file in `tokens/component/` and reuses existing semantics.
- A new brand colour changes one primitive ramp; roles, components and contrast checks stay.
- A new theme is one more semantic file that defines the same names. The validator rejects a theme with a missing name.
- Add a semantic token only when a decision has a distinct meaning that no existing name covers.

## For designers

- Bind Figma variables to semantic names, not to swatches. Name them as they appear here.
- Choose the surface first, then the foreground that belongs to it.
- Check both themes before handing off. A pair that works in light can fail in dark.
- Ask for a new token when no name fits, instead of detaching a value.

## For engineers

- In component CSS use that component's `--ds-{component}-…` variables.
- In product layouts use semantic variables such as `--ds-color-fg-neutral-muted`.
- Never use `--ds-ref-*` or a literal value in either place.
- Edit the JSON and run `npm run tokens`; `dist/tokens.css` is generated.

```css
/* Don't: skips the meaning, and will not follow the theme */
.receipt-total { color: var(--ds-ref-color-neutral-950); }

/* Do */
.receipt-total { color: var(--ds-color-fg-neutral-rest); }
```
