# Spinner

A small turning ring for work whose length is unknown.

<!-- playground: spinner -->

## When to use

- Waits under a few seconds
- Inside a button, badge or alert

## When not to use

- Known progress: use Progress
- Content with a known shape: use Skeleton

## Examples

### Alone and inside components

Button, Badge and Alert draw it for you when `loading` is set.

<!-- example: spinner/in-context -->

## Import

```tsx
import { Spinner } from '../src';
import type { SpinnerProps } from '../src';
```

## Anatomy

```
span
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| Spinner | `size` | `'sm' \| 'md' \| 'lg'` (`'sm'`) |  |
| Spinner | `label` | `string` | Announced as a status |
| Spinner | `...props` | `span` props |  |

## Keyboard

Not focusable.

## Accessibility

- Without `label` it is decorative.
- Under reduced motion it turns slowly instead of stopping, so it never looks frozen.

## Styling hooks

Class `ds-spinner`. It takes the current text colour.

## Gotchas

- Do not put one on every row of a list; load the list.

## Rules

- `rule/spinner-name`: A spinner with no text beside it needs `label`.
