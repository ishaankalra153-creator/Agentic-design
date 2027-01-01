# Checkbox

Selects zero or more options, or confirms a statement.

## When to use
- Picking several items from a list
- Accepting terms before submitting

## When not to use
- A setting that applies immediately: use Switch
- One choice from a set: use Select

## Implementation
```tsx
import { Checkbox } from '../src';

<Checkbox label="Email me about updates" defaultChecked />
<Checkbox label="Select all" indeterminate />
```

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `label` | `ReactNode` |  | Required |
| `checked` | `boolean` |  | Controlled |
| `defaultChecked` | `boolean` | false |  |
| `indeterminate` | `boolean` | false | Partial selection |
| `onCheckedChange` | `(checked: boolean) => void` |  |  |
| `disabled` | `boolean` | false |  |
| `...rest` | `Base UI Checkbox.Root props` |  |  |

## Variants and states
- Unchecked, checked, indeterminate, disabled

## Interaction
- Space toggles
- The label toggles too

## Accessibility
- The visible label is the accessible name

## Responsive and touch
- The row is at least a control height tall

## Rules
- `rule/checkbox-positive-label`: Phrase the label so that checked means yes.

## Do
- Stack related checkboxes vertically

## Don't
- Use a checkbox to trigger an action
