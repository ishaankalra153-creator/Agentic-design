# Floating Action Button

The one main action of an Android screen, floating above the content. Android only.

<!-- playground: fab -->

## When to use

- One clear primary action, such as compose or add

## When not to use

- iOS: put the action in the Top Bar
- Destructive or minor actions
- More than one per screen

## Examples

### Sizes

Default, large and extended.

<!-- example: fab/basic -->

## Platform differences

| Aspect | iOS | Android |
| --- | --- | --- |
| Availability | Not used | 56dp, large 80dp |

## Guidelines

| Do | Don't |
| --- | --- |
| Place it at the bottom end, above the Tab Bar | Cover content that cannot scroll clear |
| Use a familiar icon | Use an abstract one |

## Interaction

| State | What happens |
| --- | --- |
| Press | Scales to 0.97 and darkens |

## Responsive behaviour

Fixed size; you position it.

## Import

```tsx
import { Fab } from '../src';
import type { FabProps } from '../src';
```

## Anatomy

```
button → icon, label
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| Fab | `icon` | `ReactNode` **required** |  |
| Fab | `label` | `string` **required** | Accessible name |
| Fab | `extended` | `boolean` (`false`) | Shows the label |
| Fab | `size` | `'md' \| 'lg'` (`'md'`) |  |
| Fab | `className` | `string` |  |

## Keyboard

| Key | Action |
| --- | --- |
| Enter, Space | Activate |

## Accessibility

- Named by `label` even when only the icon shows.

## Styling hooks

Class `ds-fab`. Attributes: `data-size`, `data-extended`.

<!-- tokens: fab -->

## Gotchas

- It passes other button attributes through, such as `onClick` and `disabled`.

## Rules

- `rule/fab-one`: one per screen.
