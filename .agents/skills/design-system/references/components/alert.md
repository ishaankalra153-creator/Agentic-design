# Alert

A message that stays on the page next to what it is about.

<!-- playground: alert -->

## Examples

### Variants

Each has its own icon, so colour is not the only signal.

<!-- example: alert/variants -->

### With an action

One follow-up control.

<!-- example: alert/action -->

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
| Alert | `variant` | `info` \| `success` \| `warning` \| `destructive` (`info`) |  |
| Alert | `title` | `ReactNode` **required** |  |
| Alert | `action` | `ReactNode` | Usually a small Button |
| Alert | `children` | `ReactNode` | Description |
| Alert | `...props` | `div` props |  |

## Keyboard

Not interactive: nothing to focus or press.

## Accessibility

- `destructive` uses `role="alert"` and is announced at once; the others are notes.

## Styling hooks

Classes `ds-alert`, `ds-alert-icon`, `ds-alert-description`. Attribute: `data-variant`.

<!-- tokens: alert -->

## Gotchas

- It does not dismiss itself. For passing confirmations use Toast.

## Patterns

Put the fix in the message.

```tsx
// Don't
<Alert variant="destructive" title="Error" />

// Do
<Alert variant="destructive" title="Deploy failed">Raise the memory limit and retry.</Alert>
```

## When to use

- Persistent conditions the reader should know

## When not to use

- Confirming an action: use Toast
- Blocking decisions: use Dialog

## Rules

- `rule/alert-persistent`: The condition is still true while it shows.
