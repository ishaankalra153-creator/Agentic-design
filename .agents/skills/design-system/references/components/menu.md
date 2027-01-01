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

### Groups

Groups are separated; destructive actions go last.

<!-- example: menu/basic -->

### Handling a choice

`onSelect` runs and the menu closes.

<!-- example: menu/select -->

### Alignment and disabled items

Align to the end for triggers at the right edge.

<!-- example: menu/align -->

### Icons and shortcuts

Help people scan and learn the keys.

<!-- example: menu/icons -->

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
import { Menu } from '../src';
import type { MenuAction, MenuProps } from '../src';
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
