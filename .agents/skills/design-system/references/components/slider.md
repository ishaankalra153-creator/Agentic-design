# Slider

Picks a number from a range by dragging or with the arrow keys.

<!-- playground: slider -->

## Examples

### Formats and states

The value uses tabular figures so it does not jitter.

<!-- example: slider/basic -->

## Import

```tsx
import { Slider } from '../src';
import type { SliderProps } from '../src';
```

## Anatomy

```
Slider.Root
├─ Slider.Label, Slider.Value
└─ Slider.Control
   └─ Slider.Track
      ├─ Slider.Indicator
      └─ Slider.Thumb
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| Slider | `label` | `ReactNode` **required** |  |
| Slider | `value` | `number` | Controlled |
| Slider | `defaultValue` | `number` (`0`) |  |
| Slider | `onValueChange` | `(value: number) => void` |  |
| Slider | `min` | `number` (`0`) |  |
| Slider | `max` | `number` (`100`) |  |
| Slider | `step` | `number` (`1`) |  |
| Slider | `format` | `Intl.NumberFormatOptions` | Shown value |
| Slider | `showValue` | `boolean` (`true`) |  |
| Slider | `disabled` | `boolean` |  |
| Slider | `name` | `string` |  |
| Slider | `className` | `string` |  |

## Keyboard

| Key | Action |
| --- | --- |
| Arrow keys | Change by one step |
| Page Up, Page Down | Change by a larger step |
| Home, End | Jump to the limits |

## Accessibility

- The thumb is a native range input named by `label`.

## Styling hooks

Classes `ds-slider`, `ds-slider-track`, `ds-slider-fill`, `ds-slider-thumb`. Attributes: `data-disabled`, `data-dragging`.

<!-- tokens: slider -->

## Gotchas

- Only a single thumb is supported.
- For exact values, pair it with an Input.

## Patterns

Give the number a unit.

```tsx
// Don't
<Slider label="Size" />

// Do
<Slider label="Size" format={{ style: 'unit', unit: 'megabyte' }} />
```

## When to use

- Approximate values where the range matters

## When not to use

- Exact values: use Input

## Rules

- `rule/slider-approximate`: Precision is not critical.
