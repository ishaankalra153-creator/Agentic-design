# Color picker

A hex field with a swatch that opens a picker.

<!-- playground: color-picker -->

## When to use

- A brand, accent or background colour setting

## When not to use

- A fixed set of colours: use Radio group

## Examples

### Brand colour

Type a hex code, rgb(), a colour name, or pick. Presets sit under the sliders.

<!-- example: color-picker/brand -->

## Import

```tsx
import { ColorPicker, parseColor } from '../src';
import type { ColorPickerProps } from '../src';
```

## Anatomy

```
label
field: swatch button, text input
└─ popup: saturation area, hue slider, current colour, eyedropper, presets
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| ColorPicker | `label` | `string`, required |  |
| ColorPicker | `value` | `string` | `#RRGGBB` |
| ColorPicker | `defaultValue` | `string` (`'#000000'`) |  |
| ColorPicker | `onValueChange` | `(hex) => void` | Every change |
| ColorPicker | `swatches` | `string[]` | Presets |
| ColorPicker | `description` | `ReactNode` |  |
| ColorPicker | `disabled` | `boolean` |  |
| ColorPicker | `name` | `string` | For forms |
| ColorPicker | `className` | `string` |  |

## Keyboard

| Key | Action |
| --- | --- |
| Arrows | Saturation and brightness, or hue |
| Shift + Arrows | Larger steps in the colour area |
| Enter | Applies typed text |
| Escape | Discards typed text, or closes |

## Accessibility

- The area is a slider that reads both values.
- Unreadable text is reported, and the last good colour is kept.

## Styling hooks

Classes `ds-color`, `ds-color-field`, `ds-color-popup`.

## Gotchas

- Output is opaque. Opacity is not supported.
- The eyedropper only appears in browsers that provide it.

## Rules

- `rule/color-contrast`: If people choose a text or button colour, check its contrast and warn them.
