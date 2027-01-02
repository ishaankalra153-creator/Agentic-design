# Menu

A list of actions that opens from a button.

<!-- playground: menu -->

## When to use

- Several actions on one object
- Secondary actions that do not deserve a button each

## When not to use

- Picking a form value: use Select
- Site navigation: use links
- One or two actions: show Buttons

## Examples

### Actions on a row

Group by intent, keep destructive actions last and apart.

<!-- example: menu/row -->

### Display options

Checkable items keep view settings in one place, under headings.

<!-- example: menu/display -->

### Settings, submenus and sheets

A menu can hold a pick-one setting and a submenu. Below 640px it opens as a sheet from the bottom edge.

<!-- example: menu/settings -->

## Choosing a variant

| Option | Use it when |
| --- | --- |
| Plain item | A command |
| `description` | The outcome is not obvious, or why it is disabled |
| `checked` | A setting that stays on |
| `variant="destructive"` | Removes or revokes |
| Group `label` | Two or more kinds of action |

### Right-click and long press

`ContextMenu` opens the same groups where the person points. It is a shortcut, so keep a visible `Menu` button for the same actions. See the [Command menu](/patterns/command-menu) pattern.

## Writing the content

- Verbs for commands, nouns for toggles.
- End with an ellipsis when more input follows: "Move…".

## States and edge cases

| Situation | What happens, and what you do |
| --- | --- |
| Long label | Wraps |
| Many items | Scrolls; consider a Combobox above about ten |
| Shortcuts | Displayed only: bind them yourself |
| Touch | Targets stay large |

## Guidelines

| Do | Don't |
| --- | --- |
| Start each label with a verb | Use labels that only name a thing |
| Group, and put destructive actions last | Mix delete among everyday actions |

```tsx
// Don't
<div onMouseEnter={openMenu}>Row</div>

// Do
<Menu trigger={<Button variant="ghost">Row actions</Button>} groups={groups} />
```

## Interaction

| State | What happens |
| --- | --- |
| Open | Grows from the trigger over 200ms; keyboard opening is instant |
| Highlight | Follows pointer and arrows with no delay |
| Keyboard | Arrows move, typing jumps, Escape closes and restores focus |

## Import

```tsx
import { ContextMenu, Menu } from '../src';
import type { ContextMenuProps, MenuAction, MenuProps } from '../src';
```

## Anatomy

```
Menu.Root
├─ Trigger (your element)
└─ Portal → Positioner → Popup → Group → Item (Separator between groups)
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| Menu | `trigger` | `ReactElement` **required** | Usually a `Button` |
| Menu | `groups` | `MenuAction[][]` **required** |  |
| Menu | `align` | `start` \| `center` \| `end` (`'start'`) |  |
| ContextMenu | `children` | `ReactElement` **required** | The right-click or long-press area |
| ContextMenu | `groups` | `MenuAction[][]` **required** | Same shape as `Menu` |
| MenuAction | `label` | `string` **required** | Unique within its group |
| MenuAction | `onSelect` | `() => void` |  |
| MenuAction | `variant` | `default` \| `destructive` (`'default'`) |  |
| MenuAction | `disabled` | `boolean` (`false`) |  |
| MenuAction | `icon` | `ReactNode` | 16px decorative icon |
| MenuAction | `shortcut` | `string` | Displayed only; bind the key yourself |
| MenuAction | `description` | `string` | Second line |
| MenuAction | `checked` | `boolean` | Toggle item with a check mark |

## Keyboard

| Key | Action |
| --- | --- |
| Enter, Space, Arrow down | Open |
| Arrow up, Arrow down | Move |
| Typing | Jump to a match |
| Enter | Run the item |
| Escape | Close |

## Accessibility

- Menu roles and roving focus come from Base UI.
- An icon-only trigger needs `aria-label`.

## Styling hooks

Classes `ds-menu-popup`, `ds-menu-item`, `ds-menu-separator`. Attributes: `data-highlighted`, `data-disabled`, `data-variant`, `data-popup-open` on the trigger.

<!-- tokens: menu -->

## Gotchas

- No submenus, icons, checkbox or radio items yet.
- Items are actions; for links, navigate in `onSelect` or use a nav list.

## Rules

- `rule/menu-destructive-last`: Destructive actions go in the last group.
- `rule/menu-no-hover-only`: No action is reachable only by hover.
