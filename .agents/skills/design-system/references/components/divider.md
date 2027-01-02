# Divider

A hairline between groups, with an optional label.

<!-- playground: divider -->

## When to use

- Separating groups that spacing alone does not
- "Or" between two ways to continue

## When not to use

- Between every row: let the list or table draw them

## Examples

### Label, dashed and vertical



<!-- example: divider/basic -->

## Import

```tsx
import { Divider } from '../src';
import type { DividerProps } from '../src';
```

## Anatomy

```
div[role=separator], or line, label, line
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| Divider | `orientation` | `'horizontal' \| 'vertical'` | Default `horizontal` |
| Divider | `label` | `ReactNode` | Horizontal only |
| Divider | `align` | `'start' \| 'center' \| 'end'` | Default `center` |
| Divider | `variant` | `'solid' \| 'dashed'` | Default `solid` |
| Divider | `...props` | `div` props |  |

## Keyboard

Not interactive.

## Accessibility

- An unlabelled divider is a separator; a labelled one is read as its text.

## Styling hooks

Class `ds-divider`. Attributes `data-orientation`, `data-variant`.

## Gotchas

- A vertical divider needs a flex parent to get its height.

## Rules

- `rule/divider-space`: Try spacing first.
