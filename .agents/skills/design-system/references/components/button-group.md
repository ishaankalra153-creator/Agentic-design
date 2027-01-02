# Button Group

Joins related buttons into one control with a single ring.

<!-- playground: button-group -->

## When to use

- Previous and next
- A primary action with a menu of alternatives

## When not to use

- Choosing one option: use Segmented Control
- Unrelated actions: space them apart

## Examples

### Pagination and split button

Segments keep their own tab stop. The group owns the ring and the seams.

<!-- example: button-group/toolbar -->

## Import

```tsx
import { Button, ButtonGroup } from '../src';
import type { ButtonGroupProps } from '../src';
```

## Anatomy

```
div[role=group]
└─ Button × n
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| ButtonGroup | `label` | `string`, required | Names the set |
| ButtonGroup | `...props` | `div` props |  |

## Keyboard

| Key | Action |
| --- | --- |
| Tab | Moves through each button |

## Accessibility

- The group is named by `label`.
- Icon-only segments need their own `aria-label`.

## Styling hooks

Class `ds-button-group`.

## Gotchas

- Segments must be direct children.
- Mixing variants gives uneven seams.

## Rules

- `rule/group-one-style`: One variant and size per group.
