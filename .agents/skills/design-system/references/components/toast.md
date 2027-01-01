# Toast

A short, non-blocking message. Mount `ToastProvider` once, then call `toast()` from `useToast`.

<!-- playground: toast -->

## Examples

### Variants

Default, success and destructive.

<!-- example: toast/variants -->

### With an action

Offer Undo or Retry, and keep it open with `timeout: 0` if it matters.

<!-- example: toast/action -->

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
| toast() | `variant` | `default` \| `success` \| `destructive` (`'default'`) |  |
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

## Patterns

Do not put the only route in a toast that expires.

```tsx
// Don't
toast({ title: 'Invoice ready', action: { label: 'Download', onClick } });

// Do
toast({ title: 'Invoice ready. Find it in Billing.' });
```

## When to use

- Confirming a finished action
- Reporting a background failure

## When not to use

- Form errors: show them on the field
- Decisions: use Dialog

## Rules

- `rule/toast-not-only`: Never the only route to an action if it times out.
- `rule/toast-short`: Titles under about six words.
