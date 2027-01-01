# Switch

Turns a setting on or off, effective immediately.

## When to use
- Preferences that apply at once

## When not to use
- Values that apply only after Save: use Checkbox
- Choosing between two named modes: use Tabs or Select

## Implementation
```tsx
import { Switch } from '../src';

<Switch label="Wi-Fi" defaultChecked />
```

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `label` | `ReactNode` |  | Required |
| `checked` | `boolean` |  | Controlled |
| `defaultChecked` | `boolean` | false |  |
| `onCheckedChange` | `(checked: boolean) => void` |  |  |
| `disabled` | `boolean` | false |  |
| `...rest` | `Base UI Switch.Root props` |  |  |

## Variants and states
- Off, on, disabled

## Interaction
- Space or Enter toggles
- The thumb slides; with reduced motion it jumps

## Accessibility
- Announced as a switch with its state

## Responsive and touch
- The whole row is the hit target

## Rules
- `rule/switch-immediate`: The change must take effect without a Save button.
- `rule/switch-static-label`: The label stays the same in both states.

## Do
- Label the setting, such as Dark mode

## Don't
- Label it Turn on or Turn off
