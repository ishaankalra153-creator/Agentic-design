# Input

A single-line text field with its label, help text and error wired together. Use it for short free text.

<!-- playground: input -->

## Examples

### Label and description

Help text sits under the field and is announced with it.

<!-- example: input/basic -->

### Invalid

Passing `error` marks the field invalid and shows the message.

<!-- example: input/invalid -->

### Disabled and read-only

Use `readOnly` when the value should still be selectable.

<!-- example: input/disabled -->

### Controlled

Read each change with `onValueChange`.

<!-- example: input/controlled -->

## Import

```tsx
import { Input } from '../src';
import type { InputProps } from '../src';
```

## Anatomy

```
Field
├─ Label
├─ Control (input)
├─ Description   (optional)
└─ Error         (when `error` is set)
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| Input | `label` | `ReactNode` **required** | Visible label |
| Input | `description` | `ReactNode` | Help text |
| Input | `error` | `ReactNode` | Marks the field invalid |
| Input | `disabled` | `boolean` (`false`) |  |
| Input | `value` | `string` | Controlled value |
| Input | `defaultValue` | `string \| number` | Initial value |
| Input | `onValueChange` | `(value, eventDetails) => void` | Fires on each change |
| Input | `type` | `string` (`'text'`) | Any native input type |
| Input | `className` | `string \| (state) => string` | On the `input` |
| Input | `...props` | `input` attributes except `size` | `name`, `required`, `inputMode`, `autoComplete`, `placeholder` |

## Keyboard

| Key | Action |
| --- | --- |
| Tab | Move focus into and out of the field |

## Accessibility

- Label, description and error are linked by Base UI.
- Errors are text, not colour alone.

## Styling hooks

Classes `ds-field`, `ds-input`. Attributes on the input: `data-invalid`, `data-disabled`, `data-focused`, `data-filled`.

<!-- tokens: input -->

## Gotchas

- There is no size or icon prop yet.
- `error` is what you pass; the component does not validate for you.
- A placeholder disappears on typing, so never use it as the label.

## Patterns

Say how to fix it.

```tsx
// Don't
<Input label="Email" error="Invalid input" />

// Do
<Input label="Email" error="Enter an address like name@example.com." />
```

## When to use

- Names, email, search and other short text

## When not to use

- A fixed set of options: use Select
- Yes or no: use Checkbox or Switch
- Several lines: not covered yet

## Rules

- `rule/input-label-visible`: Always pass a visible `label`.
- `rule/input-error-fix`: Write errors that say how to fix the problem.
- `rule/input-input-type`: Set `type`, `inputMode` and `autoComplete` for phone keyboards.
