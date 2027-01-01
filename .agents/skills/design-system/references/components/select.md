# Select

Picks one value from a list.

## When to use
- Five or more known options

## When not to use
- Two to four options: show them all with Tabs or checkboxes
- Running actions: use Menu
- Searching very long lists: a combobox is not covered yet

## Implementation
```tsx
import { Select } from '../src';

<Select label="Region" options={[{ value: 'in', label: 'India' }, { value: 'us', label: 'United States' }]} />
```

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `label` | `ReactNode` |  | Required |
| `options` | `SelectOption[]` |  | `value`, `label`, `disabled` |
| `placeholder` | `string` | 'Select…' |  |
| `value` | `string \| null` |  | Controlled |
| `defaultValue` | `string \| null` |  |  |
| `onValueChange` | `(value: string \| null) => void` |  |  |
| `description` | `ReactNode` |  |  |
| `error` | `ReactNode` |  | Marks invalid |
| `disabled` | `boolean` | false |  |
| `required` | `boolean` | false |  |
| `name` | `string` |  | For form submission |

## Variants and states
- Closed, open, highlighted item, selected item, invalid, disabled

## Interaction
- Arrow keys move, type to jump, Enter selects, Escape closes
- Keyboard opening does not animate

## Accessibility
- Listbox semantics and focus handling come from Base UI

## Responsive and touch
- Popup matches the trigger width and scrolls when tall
- Items are 44px on touch

## Rules
- `rule/select-default`: Preselect a value only when one is clearly safe.

## Do
- Order options in a way people expect

## Don't
- Use it for navigation
