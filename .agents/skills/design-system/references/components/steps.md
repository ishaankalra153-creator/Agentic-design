# Steps

An ordered set of steps, with or without progress.

<!-- playground: steps -->

## When to use

- A flow with a fixed order, such as checkout
- Written instructions

## When not to use

- Views people switch between freely: use Tabs
- A percentage: use Progress

## Examples

### Progress through setup

Finished steps show a check and a solid connector; what is ahead stays dashed.

<!-- example: steps/setup -->

### Horizontal and cards

Horizontal suits short titles and folds to a column on narrow screens.

<!-- example: steps/layouts -->

## Import

```tsx
import { Steps } from '../src';
import type { StepsProps, StepItem } from '../src';
```

## Anatomy

```
ol
└─ li: marker, title, description
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| Steps | `items` | `StepItem[]`, required | `{ title, description?, icon? }` |
| Steps | `current` | `number` | From 0. Omit for instructions |
| Steps | `variant` | `'timeline' \| 'cards'` (`'timeline'`) |  |
| Steps | `orientation` | `'vertical' \| 'horizontal'` (`'vertical'`) |  |
| Steps | `...props` | `ol` props |  |

## Keyboard

Not interactive.

## Accessibility

- An ordered list, so position and count are announced.
- The current step has `aria-current="step"`; finished ones say "completed".

## Styling hooks

Classes `ds-steps`, `ds-step`. Attribute: `data-state`.

## Gotchas

- Steps does not navigate. Put buttons beside it.

## Rules

- `rule/steps-order`: Use only when order matters.
