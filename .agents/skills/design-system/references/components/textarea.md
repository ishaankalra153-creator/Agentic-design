# Textarea

Several lines of text, with the same label, help and error model as Input.

<!-- playground: textarea -->

## When to use

- Descriptions, comments, messages and notes

With a `toolbar`, the tools sit under a hairline inside the field and the resize handle is removed.

## When not to use

- A single short value: use Input
- Rich formatting: this is plain text only

## Examples

### Reply composer

A toolbar inside the field, with the send action at the end, and `autoResize`.

<!-- example: textarea/composer -->

### A trip review with a limit

The count appears only when length matters.

<!-- example: textarea/review -->

### A comment composer

The field grows with the writing and the actions stay attached to it.

<!-- example: textarea/comment -->

## Writing the content

- Ask a question the person can answer.
- Say who will see it.

## States and edge cases

| Situation | What happens, and what you do |
| --- | --- |
| Pasted wall of text | The box grows, then scrolls |
| At `maxLength` | Typing stops; say why in the description if people hit it |
| Unsaved writing | Keep a draft if the person navigates away |
| Errors | Keep the text; never clear it on failure |

## Guidelines

| Do | Don't |
| --- | --- |
| Size `rows` to the answer you expect | Give a two-line box for a long description |
| State a length limit before it is reached | Cut text off silently |

```tsx
// Don't
<Textarea label="Reason" error="Invalid" />

// Do
<Textarea label="Reason" error="Write at least one sentence." />
```

## Interaction

| State | What happens |
| --- | --- |
| Focus | Edge and soft ring, as on Input |
| Resize | Vertical only, so the layout width never changes |
| Invalid | Red edge with a linked message |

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
| Textarea | `showCount` | `boolean` (`false`) | Character count, against `maxLength` when set |
| Textarea | `toolbar` | `ReactNode` | Controls inside the field; the last child sits at the end |
| Textarea | `autoResize` | `boolean` (`false`) | Grows with the text where supported |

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

## Rules

- `rule/textarea-label`: A visible label, never only a placeholder.
