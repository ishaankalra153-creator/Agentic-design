# Date range picker

A field that opens quick ranges beside a calendar.

<!-- playground: date-range-picker -->

## When to use

- Filtering analytics, logs or bookings by period

## When not to use

- One day: use Date picker
- A fixed set of durations: use Select

## Examples

### Report period

Pick a quick range, or two days on the calendar. The range previews as you move.

<!-- example: date-range-picker/report -->

### Calendar only

Without presets, for future dates such as a stay.

<!-- example: date-range-picker/stay -->

## Import

```tsx
import { DateRangePicker, defaultDatePresets } from '../src';
import type { DateRangePickerProps, DateRange, DatePreset } from '../src';
```

## Anatomy

```
label
button: icon, range, chevron
└─ popup: quick ranges, month header, day grid, status
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| DateRangePicker | `label` | `string`, required |  |
| DateRangePicker | `value` | `DateRange \| null` | `{ start, end }` |
| DateRangePicker | `defaultValue` | `DateRange \| null` |  |
| DateRangePicker | `onValueChange` | `(range) => void` | Once per choice |
| DateRangePicker | `presets` | `DatePreset[]` | `[]` hides them |
| DateRangePicker | `min` | `Date` |  |
| DateRangePicker | `max` | `Date` |  |
| DateRangePicker | `locale` | `string` (`'en-GB'`) |  |
| DateRangePicker | `weekStartsOn` | `0` to `6` (`1`) | `0` is Sunday |
| DateRangePicker | `placeholder` | `string` |  |
| DateRangePicker | `disabled` | `boolean` |  |
| DateRangePicker | `name` | `string` | Submits `start/end` |
| DateRangePicker | `className` | `string` |  |

## Keyboard

| Key | Action |
| --- | --- |
| Arrows | Day and week |
| Home, End | Start and end of the week |
| PageUp, PageDown | Month; with Shift, year |
| Enter | Picks the day |
| Escape | Drops a half-made range, then closes |

## Accessibility

- The calendar is a grid; each day is announced as a full date.
- The status line says whether the start or end is being picked.

## Styling hooks

Classes `ds-range`, `ds-range-trigger`, `ds-range-popup`, `ds-range-day`.

## Gotchas

- Dates are local calendar days. Convert with your time zone before sending to a server.
- The trigger shows a preset name when the range matches it.

## Rules

- `rule/range-presets`: Offer the three to five periods people actually use.
