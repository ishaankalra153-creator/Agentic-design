# Command

A searchable list of actions and destinations in a modal, opened with a shortcut.

<!-- playground: command -->

## When to use

- Jumping anywhere in a large product
- Actions people know by name

## When not to use

- Picking a form value: use Combobox
- Actions on one object: use Menu

## Examples

### Grouped actions and destinations

The search field and results are raised surfaces on a tinted shell. Matches are marked and destinations show where they live.

<!-- example: command/palette -->

## Import

```tsx
import { Command } from '../src';
import type { CommandProps, CommandItem, CommandGroup } from '../src';
```

## Anatomy

```
Dialog
├─ search field
├─ groups of items
└─ key hints
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| Command | `title` | `string`, required | Read by screen readers |
| Command | `groups` | `CommandGroup[]`, required | `{ label, items }` |
| Command | `trigger` | element |  |
| Command | `open` | `boolean` |  |
| Command | `onOpenChange` | `(open) => void` |  |
| Command | `placeholder` | `string` |  |
| Command | `context` | `ReactNode` | What the commands act on |
| Command | `loading` | `boolean` |  |
| Command | `empty` | `ReactNode` | Nothing matched |

## Keyboard

| Key | Action |
| --- | --- |
| Up and Down | Move between results |
| Enter | Runs the highlighted result |
| Escape | Closes |

## Accessibility

- Focus stays in the search field; the highlighted result is announced.
- Focus returns to the trigger on close.
- Bind the opening shortcut yourself, and always offer a visible trigger.

## Styling hooks

Classes `ds-command`, `ds-command-item`, `ds-command-mark`.

## Gotchas

- Each item needs a unique `id`.
- Pass `open` and `onOpenChange` together.

## Rules

- `rule/command-trigger`: A palette is never the only way to do something.
