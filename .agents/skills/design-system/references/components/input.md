# Input

A single-line text field with its label, help and error.

## When to use
- Short free text: names, email, search

## When not to use
- Choosing from known options: use Select
- Yes or no: use Checkbox or Switch
- Several lines of text: not covered yet

## Implementation
```tsx
import { Input } from '../src';

<Input label="Email" type="email" autoComplete="email" description="We send receipts here." />
<Input label="Project name" error="Enter a project name." />
```

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `label` | `ReactNode` |  | Required |
| `description` | `ReactNode` |  | Help text |
| `error` | `ReactNode` |  | Marks the field invalid |
| `disabled` | `boolean` | false |  |
| `...rest` | `Base UI Field.Control props` |  | `type`, `value`, `onValueChange`, `inputMode` |

## Variants and states
- Rest, focus, invalid, disabled

## Interaction
- Clicking the label focuses the field

## Accessibility
- Label, description and error are linked to the input by Base UI
- State the error in words, not by colour alone

## Responsive and touch
- Full width of its container
- 16px text on touch, so iOS does not zoom

## Rules
- `rule/input-label-visible`: Always pass a visible `label`; a placeholder is not a label.
- `rule/input-error-fix`: Write errors that say how to fix the problem.
- `rule/input-input-type`: Set `type`, `inputMode` and `autoComplete` so phones show the right keyboard.

## Do
- Validate after the user leaves the field or submits

## Don't
- Show errors while the first value is still being typed
- Put required information only in the placeholder
