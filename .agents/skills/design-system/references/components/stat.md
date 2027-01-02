# Stat

A headline number with its label and how it changed.

## When to use

- Dashboard headlines
- Two to five numbers that answer a question

## When not to use

- Many figures to compare: use Table
- A level against a limit: use Meter

## Examples

<!-- example: stat/basic -->

## Import

```tsx
import { Stat, StatGroup } from '../src';
import type { StatProps, StatGroupProps } from '../src';
```

## Anatomy

```
StatGroup (dl)
└─ Stat
   ├─ dt label
   └─ dd value, change
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| Stat | `label` | `ReactNode` **required** |  |
| Stat | `value` | `ReactNode` **required** |  |
| Stat | `change` | `string` |  |
| Stat | `direction` | `'up' \| 'down'` |  |
| Stat | `tone` | `'neutral' \| 'good' \| 'bad'` (`'neutral'`) |  |
| Stat | `children` | `ReactNode` **required** |  |
| Stat | `className` | `string` |  |

## Keyboard

| Key | Action |
| --- | --- |
| None | Stats are not focusable |

## Accessibility

- A description list, so each value is read with its label.
- The change is written out; colour and arrow only support it.

## Styling hooks

Classes `ds-stat-group`, `ds-stat`. Attribute `data-tone`.

## Gotchas

- A rise can be bad news. Set `tone` from meaning, not direction.

## Rules

- `rule/stat-change-in-words`: write the change, not only an arrow.
