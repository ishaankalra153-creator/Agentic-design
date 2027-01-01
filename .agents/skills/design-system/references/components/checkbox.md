# Checkbox

A box with a visible label for choosing zero or more options, or confirming a statement.

<!-- playground: checkbox -->

## Examples

### States

Unchecked, checked, indeterminate and disabled.

<!-- example: checkbox/basic -->

### Controlled

Keep the value in state.

<!-- example: checkbox/controlled -->

### Select all

The parent is indeterminate when only some are checked.

<!-- example: checkbox/group -->

## Import

```tsx
import { Checkbox } from '../src';
import type { CheckboxProps } from '../src';
```

## Anatomy

```
label
├─ Checkbox.Root
│  └─ Checkbox.Indicator (check or minus)
└─ label text
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| Checkbox | `label` | `ReactNode` **required** | The whole row is the target |
| Checkbox | `checked` | `boolean` | Controlled |
| Checkbox | `defaultChecked` | `boolean` (`false`) |  |
| Checkbox | `indeterminate` | `boolean` (`false`) | Shows a minus |
| Checkbox | `onCheckedChange` | `(checked, eventDetails) => void` |  |
| Checkbox | `disabled` | `boolean` (`false`) |  |
| Checkbox | `readOnly` | `boolean` (`false`) | Focusable, cannot change |
| Checkbox | `required` | `boolean` (`false`) |  |
| Checkbox | `name` | `string` | For form submission |
| Checkbox | `value` | `string` | Submitted when checked |
| Checkbox | `uncheckedValue` | `string` | Submitted when unchecked |
| Checkbox | `className` | `string \| (state) => string` | On the box |
| Checkbox | `...props` | Base UI `Checkbox.Root` props |  |

## Keyboard

| Key | Action |
| --- | --- |
| Space | Toggle |
| Tab | Move focus |

## Accessibility

- The visible label is the accessible name.
- Indeterminate is announced as mixed.

## Styling hooks

Classes `ds-choice`, `ds-checkbox`. Attributes: `data-checked`, `data-unchecked`, `data-indeterminate`, `data-disabled`, `data-invalid`.

<!-- tokens: checkbox -->

## Gotchas

- `indeterminate` is visual state you manage; checking a child does not set it.
- There is no built-in group or error message yet.

## Patterns

Phrase labels positively.

```tsx
// Don't
<Checkbox label="Don't send me email" />

// Do
<Checkbox label="Email me about updates" />
```

## When to use

- Picking several items
- Agreeing to terms before submitting

## When not to use

- A setting that applies at once: use Switch
- One of many: use Select

## Rules

- `rule/checkbox-positive-label`: Checked should mean yes.
