# Button

Starts an action.

## When to use
- Submitting, confirming, creating, deleting
- Opening a Dialog or Menu

## When not to use
- Navigating to a URL: use a link
- Switching a setting on or off: use Switch

## Implementation
```tsx
import { Button } from '../src';

<Button variant="primary" onClick={save}>Save changes</Button>
<Button variant="secondary" loading>Saving changes</Button>
```

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `variant` | `'primary' \| 'secondary' \| 'ghost' \| 'destructive'` | 'primary' | Visual weight |
| `size` | `'sm' \| 'md' \| 'lg'` | 'md' | 32, 36, 44px |
| `loading` | `boolean` | false | Spinner, `aria-busy`, presses blocked |
| `disabled` | `boolean` | false |  |
| `...rest` | `Base UI Button props` |  | Includes `render`, `onClick`, `type` |

## Variants and states
- Rest, hover, active (scales to 0.97), focus-visible, disabled, loading

## Interaction
- Enter and Space activate
- Hover styling applies only on devices that hover

## Accessibility
- A loading button stays focusable so focus is not lost
- An icon-only button needs `aria-label`

## Responsive and touch
- `sm` and `md` grow to 44px on coarse pointers

## Rules
- `rule/button-one-primary`: Use at most one primary button per view or dialog.
- `rule/button-verb-noun`: Label with a verb and a noun, such as Delete project.
- `rule/button-destructive`: Use `destructive` only for actions that remove or revoke something.

## Do
- Keep the label while loading
- Put the primary action last in a dialog footer

## Don't
- Use OK, Yes or Submit as labels
- Disable a button without saying why nearby
