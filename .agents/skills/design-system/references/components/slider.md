# Slider

Picks a number from a range by dragging or with the keyboard.

<!-- playground: slider -->

## When to use

- Values where the relative position matters, such as volume or opacity
- Settings that preview as they change

## When not to use

- An exact figure: use Input with a numeric type
- A handful of fixed options: use Segmented Control

## Examples

### Filtering by price

Two thumbs set a range, and the result count updates with it.

<!-- example: slider/price -->

### Approximate settings

Use a slider when the feel of "more or less" matters more than an exact figure.

<!-- example: slider/limits -->

## Choosing a variant

| Option | Use it when |
| --- | --- |
| One thumb | A single level or limit |
| Two thumbs (array) | A from–to range |
| Number Field instead | The exact figure matters |

## Writing the content

- Put the unit in the label or format.

## States and edge cases

| Situation | What happens, and what you do |
| --- | --- |
| Fine steps on touch | Offer a field beside it |
| Range thumbs meeting | They cannot cross |
| Live results | Update on release if it is expensive |

## Guidelines

| Do | Don't |
| --- | --- |
| Show the current value with its unit | Make people guess from the thumb position |
| Choose a `step` people care about | Offer 1000 indistinguishable positions |

```tsx
// Don't
<Slider label="Size" />

// Do
<Slider label="Size" format={{ style: 'unit', unit: 'megabyte' }} />
```

## Interaction

| State | What happens |
| --- | --- |
| Drag | Follows the pointer with no easing, so it feels attached |
| Keyboard | Arrows step, Page keys jump, Home and End go to the limits |
| Value | Shown beside the label with tabular figures |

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
| Slider | `value` | `number \| [number, number]` | A pair draws a range |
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

## Rules

- `rule/slider-approximate`: Precision is not critical.
