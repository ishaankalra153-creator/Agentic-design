# Number Field

A numeric input with buttons to step the value, and locale-aware formatting.

<!-- playground: number-field -->

## When to use

- Quantities people nudge, such as seats or copies
- Money, percentages and units that need formatting

## When not to use

- Identifiers such as phone numbers, PINs or years: use Input
- A position on a range where exactness does not matter: use Slider

## Examples

### Basic

With limits.

<!-- example: number-field/basic -->

### Formatted

Currency and percent through `Intl.NumberFormat`.

<!-- example: number-field/format -->

### Sizes and states

Small, invalid and disabled.

<!-- example: number-field/states -->

## Variants and states

| Option | Choose it when |
| --- | --- |
| `size="md"` (default) | Forms |
| `size="sm"` | Dense tables and toolbars |
| `format` | The number is money, a percentage or a unit |
| `readOnly` | The value can be copied but not changed |

## Guidelines

| Do | Don't |
| --- | --- |
| Set `min` and `max` when they exist | Validate limits only after submit |
| Choose the step people think in | Step money by 1 |
| State the unit through `format` | Put the unit in the label only |

## Best practices

- Percent formatting works on fractions: 0.15 shows as 15%.
- Treat `null` as “empty”, not zero.

## Interaction

| State | What happens |
| --- | --- |
| Press | The sign scales to 0.97 and the fill darkens |
| Hold | The value keeps stepping |
| Limit | The button at the limit is disabled |
| Blur | The value is clamped and formatted |

## Responsive behaviour

Fills its container. Buttons are as wide as the field is tall, and grow to 44px on touch devices.

## Import

```tsx
import { NumberField } from '../src';
import type { NumberFieldProps } from '../src';
```

## Anatomy

```
Field
└─ NumberField.Root
   ├─ label
   └─ Group → Decrement, Input, Increment
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| NumberField | `label` | `ReactNode` **required** |  |
| NumberField | `value` | `number \| null` | Controlled |
| NumberField | `defaultValue` | `number` |  |
| NumberField | `onValueChange` | `(value: number \| null) => void` |  |
| NumberField | `min` | `number` |  |
| NumberField | `max` | `number` |  |
| NumberField | `step` | `number` (`1`) | Shift steps by ten |
| NumberField | `format` | `Intl.NumberFormatOptions` |  |
| NumberField | `size` | `'sm' \| 'md'` (`'md'`) |  |
| NumberField | `description` | `ReactNode` |  |
| NumberField | `error` | `ReactNode` | Marks invalid |
| NumberField | `disabled` | `boolean` (`false`) |  |
| NumberField | `readOnly` | `boolean` (`false`) |  |
| NumberField | `required` | `boolean` (`false`) |  |
| NumberField | `name` | `string` |  |

## Keyboard

| Key | Action |
| --- | --- |
| Arrow up, Arrow down | Step |
| Shift + arrows | Larger step |
| Home, End | Minimum or maximum |

## Accessibility

- The buttons are named Increase and Decrease.
- The visible label names the input.

## Styling hooks

Classes `ds-number`, `ds-number-input`, `ds-number-button`. Attributes: `data-size`, `data-invalid`, `data-disabled`.

<!-- tokens: number-field -->

## Gotchas

- Typing is limited to characters valid for the format.
- `min` and `max` clamp on blur, not while typing.

## Rules

- `rule/number-not-id`: never use for identifiers that only look like numbers.
