# Toast

A short report on something that just happened, shown briefly in a corner.

<!-- playground: toast -->

## When to use

- Confirming a save, send or delete
- Offering Undo

## When not to use

- Errors tied to a field: show them on the field
- Messages that must be read: use Alert or Dialog

## Examples

### Variants

Default, success and destructive.

<!-- example: toast/variants -->

### With an action

Offer Undo or Retry, and keep it open with `timeout: 0` if it matters.

<!-- example: toast/action -->

## Guidelines

| Do | Don't |
| --- | --- |
| Keep the title to one line | Put paragraphs in a toast |
| Offer Undo for reversible actions | Ask for confirmation first |

```tsx
// Don't
toast({ title: 'Invoice ready', action: { label: 'Download', onClick } });

// Do
toast({ title: 'Invoice ready. Find it in Billing.' });
```

## Interaction

| State | What happens |
| --- | --- |
| Enter | Slides up from below over 400ms and reverses on exit |
| Swipe | Drag right or down to dismiss |
| Stack | At most three; hovering pauses the timer |

## Import

```tsx
import { ToastProvider, useToast } from '../src';
import type { ToastOptions, ToastVariant } from '../src';
```

## Anatomy

```tsx
<ToastProvider>
  <App />
</ToastProvider>
```

```
Viewport → Toast → icon + Title + Description + Action + Close
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| ToastProvider | `children` | `ReactNode` **required** | Your app |
| toast() | `title` | `string` **required** |  |
| toast() | `description` | `string` |  |
| toast() | `variant` | `default` \| `success` \| `warning` \| `destructive` (`'default'`) |  |
| toast() | `timeout` | `number` (`5000`) | Milliseconds; `0` stays open |
| toast() | `action` | `{ label: string; onClick: () => void }` |  |
| useToast() | `toast` | `(options: ToastOptions) => string` | Returns the id |
| useToast() | `dismiss` | `(id?: string) => void` | Closes one, or all |

## Keyboard

| Key | Action |
| --- | --- |
| F6 | Move focus to the toast region |
| Tab | Move between toasts and their buttons |
| Escape | Close the focused toast |

## Accessibility

- Messages are announced politely; destructive ones urgently.
- Timers pause while hovered or focused.

## Styling hooks

Classes `ds-toast-viewport`, `ds-toast`, `ds-toast-title`, `ds-toast-description`. Attributes: `data-type`, `data-swiping`, `data-starting-style`, `data-ending-style`, `data-limited`.

<!-- tokens: toast -->

## Gotchas

- `useToast` works only inside `ToastProvider`.
- At most three show; older ones are hidden.
- Position is fixed at the bottom end.

## Rules

- `rule/toast-not-only`: Never the only route to an action if it times out.
- `rule/toast-short`: Titles under about six words.
