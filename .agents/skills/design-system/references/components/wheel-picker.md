# Wheel Picker

A scrolling column that snaps to a value, the basis of the date and time pickers.

<!-- playground: wheel-picker -->

## When to use

- Choosing from an ordered, familiar set on a phone

## When not to use

- Unordered or long lists: use a List
- Desktop forms: use Select

## Examples

### Choosing from a short ordered set

The selected row is announced as it changes.

<!-- example: wheel-picker/passengers -->

## Choosing a variant

| Option | Use it when |
| --- | --- |
| Wheel | Ordered values people flick through |
| Select | Unordered or long lists |

## Writing the content

- Include the unit in each label.

## States and edge cases

| Situation | What happens, and what you do |
| --- | --- |
| Mouse and keyboard | Arrows and click work |
| Reduced motion | No momentum animation |

## Platform differences

| Aspect | iOS | Android |
| --- | --- | --- |
| Row height | 36px | 48dp |
| Use | Standard in iOS pickers | Use sparingly; used here for time |

## Guidelines

| Do | Don't |
| --- | --- |
| Keep options short | Use sentences |
| Order them predictably | Shuffle |

## Interaction

| State | What happens |
| --- | --- |
| Scroll | Snaps, then reports the centred value |
| Tap | Moves to that value |

## Responsive behaviour

Columns share the row. Five rows are visible.

## Import

```tsx
import { WheelPicker } from '../src';
import type { WheelPickerProps, WheelOption } from '../src';
```

## Anatomy

```
div → div[role=listbox] → div[role=option]
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| WheelPicker | `label` | `string` **required** |  |
| WheelPicker | `options` | `WheelOption[]` **required** | `value`, `label` |
| WheelPicker | `value` | `string` **required** |  |
| WheelPicker | `onValueChange` | `(value) => void` **required** |  |
| WheelPicker | `platform` | `'ios' \| 'android'` (from `PlatformProvider`, else `'ios'`) |  |
| WheelPicker | `className` | `string` |  |

## Keyboard

| Key | Action |
| --- | --- |
| Arrow up, down | Previous or next |
| Page up, down | Five at a time |
| Home, End | First or last |

## Accessibility

- A named listbox with the selected option announced.

## Styling hooks

Classes `ds-wheel`, `ds-wheel-list`, `ds-wheel-option`. Attribute: `data-platform`.

<!-- tokens: wheel-picker -->

## Gotchas

- It does not loop, and has no haptics.

## Rules

- `rule/wheel-ordered`: ordered values only.
