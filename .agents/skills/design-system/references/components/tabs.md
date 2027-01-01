# Tabs

Switches between related views in the same place.

## When to use
- Two to six sibling views

## When not to use
- Steps that must happen in order
- Navigation between unrelated pages

## Implementation
```tsx
import { Tabs } from '../src';

<Tabs aria-label="Project sections" items={[{ value: 'overview', label: 'Overview', content: 'Summary' }, { value: 'activity', label: 'Activity', content: 'History' }]} />
```

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `items` | `TabItem[]` |  | `value`, `label`, `content`, `disabled` |
| `aria-label` | `string` |  | Required |
| `value` | `string` |  | Controlled |
| `defaultValue` | `string` | first item |  |
| `onValueChange` | `(value: string) => void` |  |  |
| `className` | `string` |  |  |

## Variants and states
- Selected, hover, focus, disabled

## Interaction
- Arrow keys move; Enter or Space selects
- The indicator slides between tabs

## Accessibility
- Tab and panel relationships come from Base UI

## Responsive and touch
- The list scrolls sideways when it does not fit

## Rules
- `rule/tabs-short-labels`: Keep tab labels to one or two words.

## Do
- Keep the same order everywhere

## Don't
- Use tabs inside tabs
