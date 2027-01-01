# Textarea

A multi-line text field with a label, help and error.

<!-- playground: textarea -->

## Examples

### States

Description, error and disabled.

<!-- example: textarea/basic -->

## Import

```tsx
import { Textarea } from '../src';
import type { TextareaProps } from '../src';
```

## Anatomy

```
Field.Root
├─ Field.Label
├─ Field.Control (textarea)
├─ Field.Description
└─ Field.Error
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| Textarea | `label` | `ReactNode` **required** | Visible label |
| Textarea | `description` | `ReactNode` | Help text |
| Textarea | `error` | `ReactNode` | Marks invalid |
| Textarea | `...props` | `textarea` props | `rows` defaults to 4 |

## Keyboard

| Key | Action |
| --- | --- |
| Tab | Move focus |
| Enter | New line |

## Accessibility

- Label, description and error are linked to the field.

## Styling hooks

Classes `ds-field`, `ds-textarea`. Attributes: `data-invalid`, `data-disabled`.

<!-- tokens: textarea -->

## Gotchas

- It resizes vertically only.
- On touch screens the text is 16px so iOS does not zoom.

## Patterns

Say how to fix the error.

```tsx
// Don't
<Textarea label="Reason" error="Invalid" />

// Do
<Textarea label="Reason" error="Write at least one sentence." />
```

## When to use

- Free text longer than one line

## When not to use

- Single-line values: use Input

## Rules

- `rule/textarea-label`: A visible label, never only a placeholder.
