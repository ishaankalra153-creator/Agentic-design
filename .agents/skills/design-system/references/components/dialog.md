# Dialog

A modal task or decision. Centred on wide screens, a bottom sheet below 640px.

<!-- playground: dialog -->

## When to use

- Confirming something destructive
- A short form that has to finish before continuing

## When not to use

- Passing feedback: use Toast
- Extra detail or light settings: use Popover
- Long or multi-step work: use a page

## Examples

### Confirmation

State the consequence; put the action last.

<!-- example: dialog/confirm -->

### Form

Control `open` to close after saving.

<!-- example: dialog/form -->

### Sizes

Narrow for a confirmation, wide for a form.

<!-- example: dialog/sizes -->

## Guidelines

| Do | Don't |
| --- | --- |
| Title it with the action: “Delete project?” | Title it “Are you sure?” |
| Put the main action last | Open a dialog from a dialog |

```tsx
// Don't
<Dialog title="Settings"><Dialog title="Confirm" /></Dialog>

// Do
<Dialog title="Delete project?" />
```

## Interaction

| State | What happens |
| --- | --- |
| Open | Scales from 0.96 and fades over 250ms; on phones it slides up with a drawer curve |
| Focus | Moves inside, is trapped, and returns to the trigger |
| Dismiss | Escape, the close button or the backdrop |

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
| Dialog | `size` | `'sm' \| 'md' \| 'lg'` (`'md'`) | Width on wide screens |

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
- Reset form state yourself when it closes.

## Rules

- `rule/dialog-no-nesting`: Never open a dialog from a dialog.
- `rule/dialog-title-question`: Title a confirmation with the action.
