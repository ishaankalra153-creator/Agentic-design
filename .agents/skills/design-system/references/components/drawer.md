# Drawer

A panel that slides from an edge for a task or detail that keeps the page in view.

<!-- playground: drawer -->

## When to use

- Editing a record beside the list it came from
- Filters and longer settings
- Detail that is too big for a Popover

## When not to use

- A short confirmation: use Dialog
- A few options: use Popover
- Navigation that is always needed: keep it on the page

## Examples

### Form

Header, scrolling body and pinned actions.

<!-- example: drawer/basic -->

### Sides

Swipe toward the edge to close.

<!-- example: drawer/sides -->

## Variants and states

| Option | Choose it when |
| --- | --- |
| `side="right"` (default) | Details and editing |
| `side="left"` | Navigation and filters |
| `side="bottom"` | Narrow screens and quick choices |
| `size` | The width a side drawer needs |

## Guidelines

| Do | Don't |
| --- | --- |
| Title it with the task | Title it “Details” |
| Keep actions in `footer` | Bury them at the end of the scroll |
| Warn before discarding typed input | Close and lose it silently |

## Best practices

- Control `open` when saving is asynchronous, and close after success.
- Do not open a Dialog or a second drawer from it.

## Interaction

| State | What happens |
| --- | --- |
| Open | Slides in over 250ms on a drawer curve |
| Swipe | Follows the finger; release past the threshold to close |
| Reduced motion | Fades without sliding |

## Responsive behaviour

Side drawers leave at least 44px of the page visible. Bottom drawers stop at 90% of the height and respect the safe area.

## Import

```tsx
import { Drawer, DrawerClose } from '../src';
import type { DrawerProps } from '../src';
```

## Anatomy

```
Drawer.Root
├─ Trigger
└─ Portal → Backdrop, Viewport → Popup
   ├─ handle (bottom)
   ├─ Title, close, Description
   ├─ Content
   └─ footer
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| Drawer | `trigger` | `ReactElement` |  |
| Drawer | `title` | `ReactNode` **required** |  |
| Drawer | `description` | `ReactNode` |  |
| Drawer | `children` | `ReactNode` | Scrolls |
| Drawer | `footer` | `ReactNode` | Pinned |
| Drawer | `side` | `'right' \| 'left' \| 'bottom'` (`'right'`) |  |
| Drawer | `size` | `'sm' \| 'md' \| 'lg'` (`'md'`) | 360, 480 or 720px |
| Drawer | `open` | `boolean` | Controlled |
| Drawer | `onOpenChange` | `(open) => void` |  |

## Keyboard

| Key | Action |
| --- | --- |
| Escape | Close |
| Tab | Cycle inside the panel |

## Accessibility

- Modal: focus is trapped and returns to the trigger.
- Swiping is never the only way to close.

## Styling hooks

Classes `ds-drawer`, `ds-drawer-backdrop`, `ds-drawer-body`, `ds-drawer-footer`. Attributes: `data-side`, `data-size`, `data-swiping`.

<!-- tokens: drawer -->

## Gotchas

- Text selection inside the panel takes priority over swiping with a mouse.

## Rules

- `rule/overlay-one`: one modal layer at a time.
