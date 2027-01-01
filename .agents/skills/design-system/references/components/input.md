# Input

A single line of text with its label, help text and error message wired together.

<!-- playground: input -->

## When to use

- Short free text such as a name, email or search term
- Values the person knows and can type

## When not to use

- More than one line: use Textarea
- Picking from known options: use Select or Radio Group
- A number in a bounded range where feel matters: use Slider

## Examples

### Inviting a teammate

Adornments carry the fixed part of a value so people type only what changes. The error says how to fix it.

<!-- example: input/invite -->

### Workspace settings

Prefixes show where the value lands. Units sit after the number.

<!-- example: input/workspace -->

### Search and filter bar

Small inputs match small buttons. A search icon replaces a visible prefix, never the label.

<!-- example: input/toolbar -->

## Choosing a variant

| Option | Use it when |
| --- | --- |
| `size="sm"` | Toolbars and table filters |
| `size="lg"` | Sign-in and checkout |
| `prefix` / `suffix` | Part of the value is fixed or has a unit |
| `iconStart` | The field type has a recognised symbol |
| `optional` | Most fields are required and this one is not |

## Writing the content

- Label with a noun: "Work email".
- Use placeholders for an example value only.
- Errors say what to do, not only what is wrong.

## States and edge cases

| Situation | What happens, and what you do |
| --- | --- |
| Value longer than the field | Scrolls while typing and shows an ellipsis at rest |
| Long error | Wraps under the field |
| Read-only | Tinted, focusable and copyable; use instead of disabled when the value matters |
| Touch devices | Text is 16px so iOS does not zoom |
| Validation timing | Validate on blur or submit, then live while correcting |

## Guidelines

| Do | Don't |
| --- | --- |
| Keep the label visible | Use the placeholder as the label |
| Say how to fix the error: “Add an @ to the email” | Say only “Invalid input” |
| Set `type` and `autoComplete` | Make people retype what the browser knows |

```tsx
// Don't
<Input label="Email" error="Invalid input" />

// Do
<Input label="Email" error="Enter an address like name@example.com." />
```

## Interaction

| State | What happens |
| --- | --- |
| Hover | The edge darkens slightly |
| Focus | The edge turns to the focus colour with a soft outer ring |
| Invalid | Red edge, and the message below is linked to the field |
| Disabled | Muted fill, not-allowed cursor |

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
| Input | `size` | `'sm' \| 'md' \| 'lg'` (`'md'`) | Height matches Button |
| Input | `iconStart` | `ReactNode` | Decorative icon inside the field |
| Input | `prefix` | `ReactNode` | Fixed text before the value |
| Input | `suffix` | `ReactNode` | Unit or small control after the value |
| Input | `optional` | `boolean` (`false`) | Adds an Optional marker |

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

## Rules

- `rule/input-label-visible`: Always pass a visible `label`.
- `rule/input-error-fix`: Write errors that say how to fix the problem.
- `rule/input-input-type`: Set `type`, `inputMode` and `autoComplete` for phone keyboards.
