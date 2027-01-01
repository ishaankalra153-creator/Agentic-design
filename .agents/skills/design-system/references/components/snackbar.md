# Snackbar

A brief message about something that just happened, with an optional Undo. A snackbar on Android, a top banner on iOS.

<!-- playground: snackbar -->

## When to use

- Confirming a completed action
- Offering to undo it

## When not to use

- Errors that must be read: use Alert or Alert Dialog
- Web desktop apps: use Toast

## Examples

### Undo on mobile

One line, one action, at the bottom of the screen.

<!-- example: snackbar/undo -->

## Choosing a variant

| Option | Use it when |
| --- | --- |
| Snackbar | Brief confirmation on phones |
| Toast | Desktop, or richer messages |

## Writing the content

- A past-tense fact: "Trip archived".

## States and edge cases

| Situation | What happens, and what you do |
| --- | --- |
| A second message | Replaces the first |
| Tab bar | Sits above it |
| Errors that matter | Show them in the page |

## Platform differences

| Aspect | iOS | Android |
| --- | --- | --- |
| Position | Top | Bottom |
| Corners | Large radius | Small radius |

## Guidelines

| Do | Don't |
| --- | --- |
| Say what happened in one line | Write a paragraph |
| Offer Undo for reversible actions | Put the only path to something in it |
| Show one at a time | Queue many |

## Interaction

| State | What happens |
| --- | --- |
| Appear | Slides in from its edge |
| Touch or focus | The timer pauses |
| Timeout | Closes after 5 seconds by default |

## Responsive behaviour

Capped at 480px and centred; respects safe areas.

## Import

```tsx
import { Snackbar } from '../src';
import type { SnackbarProps } from '../src';
```

## Anatomy

```
portal → div[role=status] → message, action, dismiss
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| Snackbar | `open` | `boolean` **required** |  |
| Snackbar | `onOpenChange` | `(open) => void` **required** |  |
| Snackbar | `message` | `ReactNode` **required** |  |
| Snackbar | `action` | `{ label, onSelect }` |  |
| Snackbar | `duration` | `number` (`5000`) | `0` stays |
| Snackbar | `platform` | `'ios' \| 'android'` (from `PlatformProvider`, else `'ios'`) |  |

## Keyboard

| Key | Action |
| --- | --- |
| Tab | Reach the buttons |
| Escape | Dismiss when focused |

## Accessibility

- Announced politely without moving focus.
- Anything offered here should also be possible elsewhere.

## Styling hooks

Classes `ds-snackbar`, `ds-snackbar-region`, `ds-snackbar-action`. Attribute: `data-platform`.

<!-- tokens: snackbar -->

## Gotchas

- It is controlled and does not queue.
- It sits above the screen edge; offset the region if a Tab Bar is there.

## Rules

- `rule/snackbar-brief`: one line, one action.
