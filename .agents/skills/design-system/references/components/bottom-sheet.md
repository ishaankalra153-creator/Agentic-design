# Bottom Sheet

A panel from the bottom edge for a short task or extra detail, dismissed by swiping down.

<!-- playground: bottom-sheet -->

## When to use

- Creating or editing something small without leaving the screen
- Detail about a selected item, such as a place on a map

## When not to use

- A list of commands: use Action Sheet
- A decision that must be made: use Alert Dialog
- A long flow: push a new screen

## Examples

### A task over the current screen

The page stays visible behind a short form.

<!-- example: bottom-sheet/seat -->

### Resizable browsing

Opens at half height and expands by dragging or pressing the handle.

<!-- example: bottom-sheet/detents -->

## Choosing a variant

| Option | Use it when |
| --- | --- |
| `detents={["medium","large"]}` | Browsable content |
| `action` | A form that needs confirming |

## Writing the content

- Title with the task.

## States and edge cases

| Situation | What happens, and what you do |
| --- | --- |
| Keyboard open | Keep the field and action visible |
| Scroll versus drag | The list scrolls first |

## Platform differences

| Aspect | iOS | Android |
| --- | --- | --- |
| Header | Cancel, centred title, action | Start-aligned title, action, Close |
| Detents | medium and large | partially and fully expanded |

## Guidelines

| Do | Don't |
| --- | --- |
| Use `detents` for browsable content | Use them for a two-field form |
| Keep a visible close button | Rely on swiping |
| Keep one sheet open | Stack sheets |

## Interaction

| State | What happens |
| --- | --- |
| Open | Slides up over 250ms |
| Drag | Follows the finger and snaps to a detent or closes |
| Handle press | With two detents, moves to the other |
| Reduced motion | Fades |

## Responsive behaviour

Full width on phones, capped at 720px on tablets. Adds the bottom safe area.

## Import

```tsx
import { BottomSheet, BottomSheetClose } from '../src';
import type { BottomSheetProps, SheetDetent } from '../src';
```

## Anatomy

```
Drawer.Root
└─ Portal → Backdrop, Viewport → Popup
   ├─ handle
   ├─ close · title · action
   └─ Content
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| BottomSheet | `trigger` | `ReactElement` |  |
| BottomSheet | `title` | `ReactNode` **required** |  |
| BottomSheet | `description` | `ReactNode` |  |
| BottomSheet | `children` | `ReactNode` | Scrolls |
| BottomSheet | `detents` | `('medium' \| 'large')[]` | Default fits content |
| BottomSheet | `action` | `ReactNode` | Confirming button |
| BottomSheet | `open` | `boolean` | Controlled |
| BottomSheet | `onOpenChange` | `(open) => void` |  |
| BottomSheet | `platform` | `'ios' \| 'android'` (from `PlatformProvider`, else `'ios'`) |  |

## Keyboard

| Key | Action |
| --- | --- |
| Escape | Close |
| Tab | Cycle inside the sheet |
| Enter on handle | Change detent |

## Accessibility

- Modal, with focus trapped and returned.
- Dragging always has a button alternative.

## Styling hooks

Classes `ds-sheet`, `ds-sheet-grab`, `ds-sheet-header`, `ds-sheet-body`. Attributes: `data-platform`, `data-detents`, `data-swiping`.

<!-- tokens: bottom-sheet -->

## Gotchas

- Only modal sheets are built in.

## Rules

- `rule/overlay-one`: one modal layer at a time.
