# Toolbar

A set of related controls with one tab stop, moved through with arrow keys.

## When to use

- Formatting and canvas tools
- Several actions that apply to the same thing

## When not to use

- Page-level actions: use Buttons
- Choosing a view: use Segmented Control

## Examples

<!-- example: toolbar/basic -->

## Import

```tsx
import { Toolbar } from '../src';
import type { ToolbarProps, ToolbarItem } from '../src';
```

## Anatomy

```
Toolbar.Root
└─ Group
   ├─ Separator
   └─ Button or Toggle
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| Toolbar | `label` | `string` **required** |  |
| Toolbar | `groups` | `ToolbarItem[][]` **required** |  |
| Toolbar | `className` | `string` |  |

## Keyboard

| Key | Action |
| --- | --- |
| Tab | Enters and leaves the toolbar |
| ←/→ | Moves between controls |
| Space or Enter | Presses the control |

## Accessibility

- Icon-only controls take their `label` as the accessible name.
- Toggles announce pressed or not pressed.

## Styling hooks

Classes `ds-toolbar`, `ds-toolbar-button`. Attributes `data-pressed`, `data-disabled`.

## Gotchas

- An item is a toggle only when `pressed` is set, even to `false`.

## Rules

- `rule/toolbar-named-icons`: every icon control has a label.
