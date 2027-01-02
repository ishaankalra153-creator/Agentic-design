# Rating

A score out of five: pick one, or show an average.

## When to use

- Reviews of a stay, product or call
- Showing an average beside its count

## When not to use

- Yes or no: use Switch or two Buttons
- A precise number: use Number Field or Slider

## Examples

<!-- example: rating/basic -->

## Import

```tsx
import { Rating } from '../src';
import type { RatingProps } from '../src';
```

## Anatomy

```
fieldset
└─ label (per star) → radio + star
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| Rating | `label` | `string` **required** |  |
| Rating | `value` | `number` |  |
| Rating | `defaultValue` | `number` (`0`) |  |
| Rating | `onValueChange` | `(value: number) => void` |  |
| Rating | `max` | `number` (`5`) |  |
| Rating | `readOnly` | `boolean` |  |
| Rating | `className` | `string` |  |

## Keyboard

| Key | Action |
| --- | --- |
| Tab | Focuses the group |
| ←/→ | Changes the score |

## Accessibility

- Native radios, so arrows and screen readers work as expected.
- Read-only ratings are one image with a text value.

## Styling hooks

Classes `ds-rating`, `ds-rating-star`. Attribute `data-on`.

## Gotchas

- Show the number and the review count next to an average.

## Rules

- `rule/rating-with-count`: an average is shown with how many it came from.
