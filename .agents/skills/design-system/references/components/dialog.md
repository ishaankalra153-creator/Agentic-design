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

### Creating something

A short task that keeps the page behind it. The primary button stays disabled until the task can succeed.

<!-- example: dialog/new-issue -->

### Confirming a destructive action

Name the thing and the consequence. Typing the name is for losses that affect other people.

<!-- example: dialog/confirm -->

## Choosing a variant

| Option | Use it when |
| --- | --- |
| `size="sm"` | A confirmation |
| `size="md"` | A short form |
| `size="lg"` | Side by side content or a preview |
| Drawer instead | Long forms, or the page must stay readable |
| Popover instead | A small edit tied to one control |

## Writing the content

- The title is a question or a task: "Delete Wayfare Labs?"
- Buttons repeat the verb. Avoid "Yes" and "OK".

## States and edge cases

| Situation | What happens, and what you do |
| --- | --- |
| Tall content | The body scrolls; title and actions stay |
| Small screens | Becomes a bottom sheet with full-width actions |
| Unsaved input | Confirm before closing by Escape or outside press |
| Dialog on dialog | Avoid; replace the content instead |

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
