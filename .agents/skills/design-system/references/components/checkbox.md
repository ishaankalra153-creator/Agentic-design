# Checkbox

Includes or excludes an option. The value applies when the form is submitted.

<!-- playground: checkbox -->

## When to use

- Selecting any number of items from a list
- A single yes or no inside a form, such as accepting terms
- A parent that selects a group, using `indeterminate`

## When not to use

- A setting that applies at once: use Switch
- Exactly one of several: use Radio Group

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

### With description

Explain the consequence under the label.

<!-- example: checkbox/description -->

## Guidelines

| Do | Don't |
| --- | --- |
| Phrase the label positively | Write “Don't not send email” |
| Use `description` for consequences | Pack a paragraph into the label |
| Leave consent unchecked | Pre-tick agreement for people |

```tsx
// Don't
<Checkbox label="Don't send me email" />

// Do
<Checkbox label="Email me about updates" />
```

## Interaction

| State | What happens |
| --- | --- |
| Press | The box scales to 0.97 |
| Check | The mark scales and fades in |
| Hit area | The whole label row toggles it |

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
| Checkbox | `description` | `ReactNode` | Detail under the label |
| Checkbox | `variant` | `'default' \| 'card'` (`'default'`) | Bordered selectable row |
| Checkbox | `error` | `ReactNode` | Marks invalid and explains why |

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

## Rules

- `rule/checkbox-positive-label`: Checked should mean yes.
