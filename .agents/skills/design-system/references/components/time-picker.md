# Time Picker

Chooses a time on a 24-hour clock with hour and minute wheels.

<!-- playground: time-picker -->

## When to use

- Alarms, reminders and meeting times

## When not to use

- Durations
- A handful of fixed slots: use Radio Group

## Examples

### Platforms

With a 15 minute step.

<!-- example: time-picker/basic -->

## Platform differences

| Aspect | iOS | Android |
| --- | --- | --- |
| Confirm | Done | OK |
| Control | Wheels | Wheels, not the Material clock dial |

## Guidelines

| Do | Don't |
| --- | --- |
| Use `minuteStep` where only some times work | Offer every minute for bookings |

## Interaction

| State | What happens |
| --- | --- |
| Open | Starts at the current value, or 09:00 |
| Confirm | `onValueChange` receives `HH:MM` |

## Responsive behaviour

A bottom sheet at every width.

## Import

```tsx
import { TimePicker } from '../src';
import type { TimePickerProps } from '../src';
```

## Anatomy

```
trigger
└─ BottomSheet → WheelPicker : WheelPicker
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| TimePicker | `label` | `string` **required** |  |
| TimePicker | `value` | `string` | `HH:MM` |
| TimePicker | `defaultValue` | `string` |  |
| TimePicker | `onValueChange` | `(value) => void` |  |
| TimePicker | `minuteStep` | `number` (`1`) |  |
| TimePicker | `disabled` | `boolean` |  |
| TimePicker | `platform` | `'ios' \| 'android'` (from `PlatformProvider`, else `'ios'`) |  |

## Keyboard

| Key | Action |
| --- | --- |
| Tab | Move between columns |
| Arrows | Change the value |
| Escape | Cancel |

## Accessibility

- Each column is a named listbox.

## Styling hooks

Classes `ds-picker-trigger`, `ds-time-wheels`.

<!-- tokens: time-picker -->

## Gotchas

- No 12-hour clock yet.
- Android differs from Material 3, which uses a dial or typed input.

## Rules

- `rule/time-24`: values are always 24-hour `HH:MM`.
