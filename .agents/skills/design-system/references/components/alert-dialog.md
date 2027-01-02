# Alert Dialog

Interrupts for something that needs a decision now. It does not close when the backdrop is tapped.

<!-- playground: alert-dialog -->

## When to use

- Confirming an action that cannot be undone
- A problem that blocks going further

Below 640px the iOS dialog is a narrow 17rem column, as the system alert is.

## When not to use

- Reporting success: use Snackbar or Toast
- Choosing among several actions: use Action Sheet
- Anything that can wait

## Examples

### An interruption that needs an answer

The platform decides the layout; the destructive choice is marked and Cancel is always there.

<!-- example: alert-dialog/confirm -->

### Three outcomes

Use three only when leaving without saving is a real choice.

<!-- example: alert-dialog/three -->

## Choosing a variant

| Option | Use it when |
| --- | --- |
| Alert Dialog | A decision that cannot be skipped |
| Action Sheet | Choosing among actions the person asked for |
| Snackbar | Reversible actions: offer undo |

## Writing the content

- The title asks; the message states the consequence.
- Label buttons with outcomes, never "Yes" or "No".

## States and edge cases

| Situation | What happens, and what you do |
| --- | --- |
| Outside press | Does not dismiss |
| Long labels | Buttons stack |

## Platform differences

| Aspect | iOS | Android |
| --- | --- | --- |
| Text | Centred | Start-aligned |
| Buttons | Equal width, divided | Text buttons at the end |

## Guidelines

| Do | Don't |
| --- | --- |
| Ask a clear question in the title | Title it “Warning” |
| Label buttons with the result | Use Yes and No |
| Offer Cancel beside a destructive action | Leave only one way out |

## Interaction

| State | What happens |
| --- | --- |
| Open | Fades and scales from 0.95 |
| Button press | The fill darkens |
| Backdrop tap | Nothing happens |

## Responsive behaviour

Never wider than the screen less a margin.

## Import

```tsx
import { AlertDialog } from '../src';
import type { AlertDialogProps, AlertDialogAction } from '../src';
```

## Anatomy

```
AlertDialog.Root
└─ Portal → Backdrop, Popup
   ├─ title, message
   └─ actions
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| AlertDialog | `trigger` | `ReactElement` |  |
| AlertDialog | `title` | `ReactNode` **required** |  |
| AlertDialog | `message` | `ReactNode` |  |
| AlertDialog | `actions` | `AlertDialogAction[]` **required** | `label`, `onSelect`, `role` |
| AlertDialog | `open` | `boolean` | Controlled |
| AlertDialog | `onOpenChange` | `(open) => void` |  |
| AlertDialog | `platform` | `'ios' \| 'android'` (from `PlatformProvider`, else `'ios'`) |  |

## Keyboard

| Key | Action |
| --- | --- |
| Tab | Move between buttons |
| Enter, Space | Choose |
| Escape | Close without choosing |

## Accessibility

- Uses the alertdialog role with a name and description.

## Styling hooks

Classes `ds-alertdialog`, `ds-alertdialog-button`. Attributes: `data-platform`, `data-role`, `data-stacked`.

<!-- tokens: alert-dialog -->

## Gotchas

- Every button closes the dialog; for async work, control `open` and use Dialog.

## Rules

- `rule/alert-sparingly`: interrupt only when a decision is needed.
