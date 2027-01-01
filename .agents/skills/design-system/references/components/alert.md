# Alert

A message that stays in the page next to what it is about.

<!-- playground: alert -->

## When to use

- A condition that lasts, such as a failed payment
- Context someone needs before acting

## When not to use

- Confirming a finished action: use Toast
- One field's problem: use that field's `error`
- A decision: use Dialog

## Examples

### Variants

Each has its own icon, so colour is not the only signal.

<!-- example: alert/variants -->

### With an action

One follow-up control.

<!-- example: alert/action -->

### Dismissible

Remove it yourself in `onDismiss`.

<!-- example: alert/dismiss -->

## Guidelines

| Do | Don't |
| --- | --- |
| Say what happened and what to do | Show an error code alone |
| Offer one action | Stack several alerts and buttons |

```tsx
// Don't
<Alert variant="destructive" title="Error" />

// Do
<Alert variant="destructive" title="Deploy failed">Raise the memory limit and retry.</Alert>
```

## Interaction

| State | What happens |
| --- | --- |
| Arrival | Appears without motion; it is part of the page |
| Dismiss | Optional, with `onDismiss` |
| Announcement | `destructive` interrupts screen readers; other variants do not |

## Import

```tsx
import { Alert } from '../src';
import type { AlertProps } from '../src';
```

## Anatomy

```
div (role="note" or "alert")
├─ icon
├─ title and description
└─ action
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| Alert | `variant` | `neutral` \| `info` \| `success` \| `warning` \| `destructive` (`info`) |  |
| Alert | `title` | `ReactNode` **required** |  |
| Alert | `action` | `ReactNode` | Usually a small Button |
| Alert | `children` | `ReactNode` | Description |
| Alert | `...props` | `div` props |  |
| Alert | `onDismiss` | `() => void` | Adds a dismiss button |

## Keyboard

Not interactive: nothing to focus or press.

## Accessibility

- `destructive` uses `role="alert"` and is announced at once; the others are notes.

## Styling hooks

Classes `ds-alert`, `ds-alert-icon`, `ds-alert-description`. Attribute: `data-variant`.

<!-- tokens: alert -->

## Gotchas

- It does not dismiss itself. For passing confirmations use Toast.

## Rules

- `rule/alert-persistent`: The condition is still true while it shows.
