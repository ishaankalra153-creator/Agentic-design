# Dialog

A modal task or decision. A bottom sheet on narrow screens.

## When to use
- Confirming a destructive action
- A short form that must finish before continuing

## When not to use
- Passing feedback: use Toast
- Long or multi-step flows: use a page

## Implementation
```tsx
import { Button, Dialog, DialogClose } from '../src';

<Dialog
  trigger={<Button variant="destructive">Delete project</Button>}
  title="Delete project?"
  description="This removes the project and its files. It cannot be undone."
  footer={
    <>
      <DialogClose render={<Button variant="secondary" />}>Cancel</DialogClose>
      <DialogClose render={<Button variant="destructive" />}>Delete project</DialogClose>
    </>
  }
/>
```

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `title` | `ReactNode` |  | Required |
| `trigger` | `ReactElement` |  | Opens the dialog |
| `description` | `ReactNode` |  |  |
| `children` | `ReactNode` |  | Body |
| `footer` | `ReactNode` |  | Actions |
| `open` | `boolean` |  | Controlled |
| `onOpenChange` | `(open: boolean) => void` |  |  |

## Variants and states
- Closed, opening, open, closing

## Interaction
- Escape, backdrop press and the close button dismiss it
- Centred and scaled on wide screens; slides up below 640px

## Accessibility
- Focus is trapped and returns to the trigger
- `title` names the dialog

## Responsive and touch
- Footer actions stack on phones, primary on top
- Respects the safe area

## Rules
- `rule/dialog-no-nesting`: Never open a dialog from a dialog.
- `rule/dialog-title-question`: Title a confirmation with the action, such as Delete project?

## Do
- Say what will happen and whether it can be undone

## Don't
- Open one without a user action
