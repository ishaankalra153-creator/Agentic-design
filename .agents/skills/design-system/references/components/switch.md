# Switch

An on and off control for a setting that takes effect immediately.

<!-- playground: switch -->

## Examples

### States

On, off and disabled.

<!-- example: switch/basic -->

### Controlled

Apply the change in the handler.

<!-- example: switch/controlled -->

## Import

```tsx
import { Switch } from '../src';
import type { SwitchProps } from '../src';
```

## Anatomy

```
label
├─ Switch.Root
│  └─ Switch.Thumb
└─ label text
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| Switch | `label` | `ReactNode` **required** | Names the setting |
| Switch | `checked` | `boolean` | Controlled |
| Switch | `defaultChecked` | `boolean` (`false`) |  |
| Switch | `onCheckedChange` | `(checked, eventDetails) => void` |  |
| Switch | `disabled` | `boolean` (`false`) |  |
| Switch | `readOnly` | `boolean` (`false`) |  |
| Switch | `required` | `boolean` (`false`) |  |
| Switch | `name` | `string` | For form submission |
| Switch | `value` | `string` | Submitted when on |
| Switch | `uncheckedValue` | `string` | Submitted when off |
| Switch | `className` | `string \| (state) => string` | On the track |
| Switch | `...props` | Base UI `Switch.Root` props |  |

## Keyboard

| Key | Action |
| --- | --- |
| Space, Enter | Toggle |
| Tab | Move focus |

## Accessibility

- Announced as a switch with its state.
- The label must not change with the state.

## Styling hooks

Classes `ds-switch`, `ds-switch-thumb`. Attributes: `data-checked`, `data-unchecked`, `data-disabled`.

<!-- tokens: switch -->

## Gotchas

- If saving can fail, set `checked` back and say why in a Toast.
- With reduced motion the thumb moves without sliding.

## Patterns

Name the setting, not the action.

```tsx
// Don't
<Switch label={on ? 'Turn off sync' : 'Turn on sync'} />

// Do
<Switch label="Sync" />
```

## When to use

- Preferences that apply at once

## When not to use

- Values applied on Save: use Checkbox
- Two named modes: use Tabs

## Rules

- `rule/switch-immediate`: The change takes effect without a Save button.
- `rule/switch-static-label`: The label is the same in both states.
