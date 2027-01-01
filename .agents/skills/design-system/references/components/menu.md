# Menu

A list of actions opened from a trigger.

## When to use
- Secondary actions on an item

## When not to use
- Choosing a form value: use Select
- The main action of a screen: show a Button

## Implementation
```tsx
import { Button, Menu } from '../src';

<Menu
  trigger={<Button variant="secondary">Actions</Button>}
  groups={[[{ label: 'Rename' }, { label: 'Duplicate' }], [{ label: 'Delete', variant: 'destructive' }]]}
/>
```

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `trigger` | `ReactElement` |  | Required |
| `groups` | `MenuAction[][]` |  | `label`, `onSelect`, `variant`, `disabled`; labels are unique in a group |
| `align` | `'start' \| 'center' \| 'end'` | 'start' |  |

## Variants and states
- Closed, open, highlighted, disabled, destructive

## Interaction
- Arrow keys move, Enter selects, Escape closes
- Scales from the trigger; no animation from the keyboard

## Accessibility
- Menu roles and roving focus come from Base UI

## Responsive and touch
- Items are 44px on touch
- Opens on press, never on hover

## Rules
- `rule/menu-destructive-last`: Put destructive actions in the last group.
- `rule/menu-no-hover-only`: Never hide the only route to an action behind hover.

## Do
- Use short verb labels

## Don't
- Nest submenus
