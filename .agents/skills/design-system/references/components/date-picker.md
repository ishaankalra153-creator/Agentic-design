# Date Picker

Chooses a calendar date: wheels in a sheet on iOS, a calendar dialog on Android.

<!-- playground: date-picker -->

## When to use

- Bookings, deadlines and reminders

## When not to use

- A date of birth the person knows by heart: a typed Input is faster
- Date ranges, which are not built in

## Examples

### Travel dates

The return cannot be before departure.

<!-- example: date-picker/dates -->

## Choosing a variant

| Option | Use it when |
| --- | --- |
| `min` / `max` | Rule out impossible dates |
| `locale` | Match the person’s format |

## Writing the content

- Label with what the date is for.

## States and edge cases

| Situation | What happens, and what you do |
| --- | --- |
| Far-off dates | Typing is faster for birthdays |
| Time zones | The value is a local calendar day |

## Platform differences

| Aspect | iOS | Android |
| --- | --- | --- |
| Surface | Bottom sheet | Dialog |
| Control | Day, month, year wheels | Month calendar |
| Confirm | Done | OK |

## Guidelines

| Do | Don't |
| --- | --- |
| Set `min` and `max` | Allow impossible dates |
| Label the field with what the date is for | Label it “Date” |

## Interaction

| State | What happens |
| --- | --- |
| Open | Starts at the current value or today |
| Change | Held as a draft |
| Confirm | `onValueChange` fires; cancelling discards |

## Responsive behaviour

The dialog is capped at 360px; the calendar columns flex.

## Import

```tsx
import { DatePicker } from '../src';
import type { DatePickerProps } from '../src';
```

## Anatomy

```
trigger
└─ BottomSheet → WheelPicker ×3   (iOS)
└─ Dialog → month, day grid, Cancel, OK   (Android)
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| DatePicker | `label` | `string` **required** |  |
| DatePicker | `value` | `Date \| null` | Controlled |
| DatePicker | `defaultValue` | `Date \| null` |  |
| DatePicker | `onValueChange` | `(value: Date) => void` |  |
| DatePicker | `min` | `Date` | Default 100 years back |
| DatePicker | `max` | `Date` | Default 50 years ahead |
| DatePicker | `locale` | `string` (`'en-GB'`) |  |
| DatePicker | `disabled` | `boolean` |  |
| DatePicker | `platform` | `'ios' \| 'android'` (from `PlatformProvider`, else `'ios'`) |  |

## Keyboard

| Key | Action |
| --- | --- |
| Arrows | Move by day or week in the calendar |
| Page up, down | Previous or next month |
| Escape | Cancel |

## Accessibility

- The trigger reads the label and the value.
- Each day is named in full; today is marked.

## Styling hooks

Classes `ds-picker-trigger`, `ds-picker`, `ds-picker-grid`, `ds-picker-day`.

<!-- tokens: date-picker -->

## Gotchas

- Weeks start on Sunday in every locale.
- The iOS version keeps the Cancel of the sheet.

## Rules

- `rule/date-draft`: nothing changes until confirmed.
