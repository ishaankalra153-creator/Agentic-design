# Toast

A short message that does not interrupt.

## When to use
- Confirming a finished action
- Reporting a background failure

## When not to use
- Errors the user must fix in a form: show them on the field
- Decisions: use Dialog

## Implementation
```tsx
import { Button, ToastProvider, useToast } from '../src';

function Save() {
  const { toast } = useToast();
  return <Button onClick={() => toast({ title: 'Changes saved', variant: 'success' })}>Save changes</Button>;
}

<ToastProvider><Save /></ToastProvider>
```

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `title` | `string` |  | Required |
| `description` | `string` |  |  |
| `variant` | `'default' \| 'success' \| 'destructive'` | 'default' |  |
| `timeout` | `number` | 5000 | 0 keeps it open |
| `action` | `{ label, onClick }` |  |  |

## Variants and states
- Default, success, destructive; entering, visible, leaving

## Interaction
- Swipe right or down to dismiss
- Timers pause on hover or focus; at most 3 show

## Accessibility
- Announced politely; destructive ones assertively
- F6 moves focus to the toast region

## Responsive and touch
- Bottom corner, clear of the safe area, nearly full width on phones

## Rules
- `rule/toast-not-only`: Never put the only route to an action in a toast that times out.
- `rule/toast-short`: Keep the title under about six words.

## Do
- Offer Undo when it is possible

## Don't
- Stack several for one action
