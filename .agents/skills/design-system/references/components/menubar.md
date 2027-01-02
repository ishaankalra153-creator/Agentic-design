# Menubar

A row of menus for an application with many commands, as in a desktop editor.

## When to use

- Editors and builders with dozens of commands
- Commands people expect under File, Edit and View

## When not to use

- A few actions: use Buttons or one Menu
- Navigation between pages: use Tabs

## Examples

<!-- example: menubar/basic -->

## Import

```tsx
import { Menubar } from '../src';
import type { MenubarProps } from '../src';
```

## Anatomy

```
Menubar
└─ Menu.Root (per menu)
   ├─ Trigger
   └─ Popup
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| Menubar | `label` | `string` **required** |  |
| Menubar | `menus` | `{ label, groups }[]` **required** |  |
| Menubar | `className` | `string` |  |

## Keyboard

| Key | Action |
| --- | --- |
| ←/→ | Moves between menus |
| ↓ or Enter | Opens the menu |
| Esc | Closes it |

## Accessibility

- Announced as a menubar with its label.
- One tab stop; arrows move inside.

## Styling hooks

Classes `ds-menubar`, `ds-menubar-trigger`. Attribute `data-popup-open`.

## Gotchas

- Below 640px each menu opens as a bottom sheet, as `Menu` does.

## Rules

- `rule/menubar-apps-only`: use a menubar for application commands, not site navigation.
