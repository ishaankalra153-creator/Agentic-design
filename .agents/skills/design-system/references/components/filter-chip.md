# Filter Chip

A compact control for turning one filter on, or showing one that is applied.

## When to use

- Several independent filters that can be on together
- Listing the filters that are narrowing a result, each removable

## When not to use

- Exactly one view must be selected: use Segmented Control or Tabs
- A setting with a sentence of explanation: use Switch
- A label that does nothing: use Badge

## Examples

### Selectable and applied

<!-- example: filter-chip/basic -->

## Import

```tsx
import { FilterChip, FilterChipGroup } from '../src';
import type { FilterChipProps, FilterChipGroupProps } from '../src';
```

## Anatomy

```
FilterChipGroup
└─ FilterChip → mark (check or icon) + value            selectable
└─ FilterChip → icon + field + value + remove button    applied
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| FilterChip | `label` | `string` **required** | The value |
| FilterChip | `field` | `string` | Applied chips only |
| FilterChip | `icon` | `ReactNode` | Replaced by the check while selected |
| FilterChip | `selected` | `boolean` | Controlled |
| FilterChip | `defaultSelected` | `boolean` |  |
| FilterChip | `onSelectedChange` | `(selected) => void` |  |
| FilterChip | `onRemove` | `() => void` | Makes it an applied chip |
| FilterChip | `size` | `'sm' \| 'md'` (`'md'`) | 40px on touch screens |
| FilterChip | `disabled` | `boolean` |  |
| FilterChip | `className` | `string` |  |
| FilterChipGroup | `children` | `ReactNode` **required** |  |
| FilterChipGroup | `overflow` | `'wrap' \| 'scroll'` (`'wrap'`) | `scroll` on phones |
| FilterChipGroup | `aria-label` | `string` **required** |  |
| FilterChipGroup | `className` | `string` |  |

## Keyboard

| Key | Action |
| --- | --- |
| Tab | Move to the next chip or remove button |
| Space, Enter | Toggle or remove |

## Accessibility

- A selectable chip is a button with a pressed state.
- The remove button is named after the field and value it removes.

## Styling hooks

Classes `ds-filter-chip`, `ds-filter-chip-group`. Attributes: `data-pressed`, `data-applied`, `data-size`.

<!-- tokens: filter-chip -->

## Gotchas

- Do not put an applied chip inside a button; it already contains one.

## Rules

- `rule/filter-chip-visible`: every filter that narrows a result is visible as a chip or a count.
