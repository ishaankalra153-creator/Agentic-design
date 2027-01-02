# Alert

A message that stays in the page next to what it is about.

<!-- playground: alert -->

## When to use

- A condition that lasts, such as a failed payment
- Context someone needs before acting

Below 640px, action buttons share the width at a touch height and the dismiss target is 44px.

## When not to use

- Confirming a finished action: use Toast
- One field's problem: use that field's `error`
- A decision: use Dialog

## Examples

### A problem that needs action

The title says what happened, the body what it means, and the action fixes it.

<!-- example: alert/page-banner -->

### Context beside the decision

Warnings and notes sit next to the control they affect, not at the top of the page.

<!-- example: alert/inline -->

### All tones

Only `destructive` interrupts a screen reader.

<!-- example: alert/variants -->

### Actions, progress and banners

Actions sit under the message. Work in progress swaps the icon for a spinner. A banner runs across the top of a page or panel.

<!-- example: alert/treatments -->

## Choosing a variant

| Option | Use it when |
| --- | --- |
| `neutral` | A fact worth knowing that is not a status |
| `info` | Something new or helpful |
| `success` | A lasting result; use Toast for a passing one |
| `warning` | A risk the person can still avoid |
| `destructive` | Something failed and needs attention now |

## Writing the content

- Put the fact in the title, not a category such as "Warning".
- Say what happens next and by when.
- One action. Link to details instead of explaining everything.

## States and edge cases

| Situation | What happens, and what you do |
| --- | --- |
| Narrow container | The action wraps under the text |
| Several at once | Show the most severe; summarise the rest |
| Dismissal | Only dismiss information the person can find again |
| Appears after load | `destructive` is announced; for others, move focus or use Toast |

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
| Alert | `action` | `ReactNode` | One or two small Buttons |
| Alert | `children` | `ReactNode` | Description |
| Alert | `...props` | `div` props |  |
| Alert | `onDismiss` | `() => void` | Adds a dismiss button |
| Alert | `layout` | `'default' \| 'banner'` (`'default'`) | `banner` spans a page or panel |
| Alert | `icon` | `ReactNode` | `null` removes it |
| Alert | `loading` | `boolean` | Spinner in the icon slot |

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
