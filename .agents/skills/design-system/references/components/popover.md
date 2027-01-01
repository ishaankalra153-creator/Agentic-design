# Popover

A small non-modal panel anchored to the control that opened it.

<!-- playground: popover -->

## When to use

- Extra detail or a few related settings
- Content people can dismiss and lose nothing

## When not to use

- A decision that blocks progress: use Dialog
- A list of actions: use Menu
- A one-line hint: use Tooltip

## Examples

### Quick edit

One field and one action.

<!-- example: popover/basic -->

## Guidelines

| Do | Don't |
| --- | --- |
| Keep it to a glance of content | Put a long form inside |
| Open it on click | Open important content on hover only |

```tsx
// Don't put a long form in a popover
<Popover title="Account settings">{tenFields}</Popover>

// Do
<Dialog title="Account settings">{tenFields}</Dialog>
```

## Interaction

| State | What happens |
| --- | --- |
| Open | Grows from the trigger side over 200ms |
| Dismiss | Escape or a click outside; focus returns to the trigger |
| Position | Flips and shifts to stay on screen |

## Import

```tsx
import { Popover, PopoverClose } from '../src';
import type { PopoverProps } from '../src';
```

## Anatomy

```
Popover.Root
├─ Popover.Trigger
└─ Popover.Portal
   └─ Popover.Positioner
      └─ Popover.Popup
         ├─ Popover.Title
         ├─ Popover.Description
         └─ children
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| Popover | `trigger` | `ReactElement` **required** | The control |
| Popover | `title` | `ReactNode` **required** | Names the panel |
| Popover | `description` | `ReactNode` |  |
| Popover | `children` | `ReactNode` | Body |
| Popover | `side` | `top` \| `bottom` \| `left` \| `right` (`bottom`) |  |
| Popover | `align` | `start` \| `center` \| `end` (`center`) |  |
| Popover | `open` | `boolean` | Controlled |
| Popover | `onOpenChange` | `(open: boolean) => void` |  |

## Keyboard

| Key | Action |
| --- | --- |
| Enter, Space | Open or close |
| Tab | Move through the panel |
| Escape | Close and return focus |

## Accessibility

- Announced as a dialog named by `title`.
- Focus returns to the trigger on close.

## Styling hooks

Classes `ds-popover`, `ds-popover-title`, `ds-popover-description`. Attributes: `data-starting-style`, `data-ending-style`.

<!-- tokens: popover -->

## Gotchas

- It does not block the page. For decisions that must be made, use Dialog.
- It grows from the trigger, unlike Dialog which grows from the centre.

## Rules

- `rule/popover-single-task`: One task per popover.
