# Popover

A small panel anchored to a control, for a quick task that keeps the page in view.

<!-- playground: popover -->

## Examples

### Quick edit

One field and one action.

<!-- example: popover/basic -->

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

## Patterns

Keep it to one task.

```tsx
// Don't put a long form in a popover
<Popover title="Account settings">{tenFields}</Popover>

// Do
<Dialog title="Account settings">{tenFields}</Dialog>
```

## When to use

- Filters, quick edits, extra detail

## When not to use

- A list of commands: use Menu
- A short hint: use Tooltip

## Rules

- `rule/popover-single-task`: One task per popover.
