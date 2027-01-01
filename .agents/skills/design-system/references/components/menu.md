# Menu

A list of actions opened from a trigger button.

<!-- playground: menu -->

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

## Patterns

Never hide the only route behind hover.

```tsx
// Don't
<div onMouseEnter={openMenu}>Row</div>

// Do
<Menu trigger={<Button variant="ghost">Row actions</Button>} groups={groups} />
```

## When to use

- Secondary actions on an item

## When not to use

- Choosing a form value: use Select
- The main action: show a Button

## Rules

- `rule/menu-destructive-last`: Destructive actions go in the last group.
- `rule/menu-no-hover-only`: No action is reachable only by hover.
