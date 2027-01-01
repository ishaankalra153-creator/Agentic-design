# Dialog

A modal task or decision with a title, optional body and actions. Centred on wide screens, a bottom sheet below 640px.

<!-- playground: dialog -->

## Examples

### Confirmation

State the consequence; put the action last.

<!-- example: dialog/confirm -->

### Form

Control `open` to close after saving.

<!-- example: dialog/form -->

## Import

```tsx
import { Dialog, DialogClose } from '../src';
import type { DialogProps } from '../src';
```

## Anatomy

```
Dialog.Root
├─ Trigger
└─ Portal
   ├─ Backdrop
   └─ Popup
      ├─ Title + close button
      ├─ Description
      ├─ children
      └─ footer
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| Dialog | `title` | `ReactNode` **required** | Names the dialog |
| Dialog | `trigger` | `ReactElement` | Opens it |
| Dialog | `description` | `ReactNode` |  |
| Dialog | `children` | `ReactNode` | Body |
| Dialog | `footer` | `ReactNode` | Actions, primary last |
| Dialog | `initialFocus` | `RefObject<HTMLElement \| null>` | Focused on open; first focusable by default |
| Dialog | `open` | `boolean` | Controlled |
| Dialog | `onOpenChange` | `(open: boolean) => void` | Fires for Escape, backdrop, close and trigger |
| DialogClose | `render` | `ReactElement` | Usually a `Button` |

## Keyboard

| Key | Action |
| --- | --- |
| Escape | Close |
| Tab, Shift+Tab | Cycle inside the dialog |
| Enter, Space | Press the focused button |

## Accessibility

- Focus is trapped and returns to the trigger.
- `title` and `description` are announced.

## Styling hooks

Classes `ds-dialog`, `ds-dialog-backdrop`, `ds-dialog-footer`. Attributes: `data-open`, `data-closed`, `data-starting-style`, `data-ending-style`.

<!-- tokens: dialog -->

## Gotchas

- On phones the footer is reversed visually, so the last action appears on top.
- There is no size prop; width comes from `--ds-dialog-width`.
- Reset form state yourself when it closes.

## Patterns

Do not nest dialogs.

```tsx
// Don't
<Dialog title="Settings"><Dialog title="Confirm" /></Dialog>

// Do
<Dialog title="Delete project?" />
```

## When to use

- Confirming destructive actions
- A short form that must finish first

## When not to use

- Passing feedback: use Toast
- Long flows: use a page

## Rules

- `rule/dialog-no-nesting`: Never open a dialog from a dialog.
- `rule/dialog-title-question`: Title a confirmation with the action.
