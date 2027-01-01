# Card

A container for one subject and its actions.

## When to use
- Grouping content in a grid or list

## When not to use
- Wrapping a whole page
- Spacing alone is enough to group

## Implementation
```tsx
import { Button, Card, CardDescription, CardFooter, CardTitle } from '../src';

<Card>
  <CardTitle>Starter plan</CardTitle>
  <CardDescription>For small teams.</CardDescription>
  <CardFooter><Button variant="secondary">Choose Starter</Button></CardFooter>
</Card>
```

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `variant` | `'outlined' \| 'raised'` | 'outlined' |  |
| `as` | `'h2' \| 'h3' \| 'h4'` | 'h3' | On `CardTitle` |
| `...rest` | `article props` |  |  |

## Variants and states
- Outlined, raised

## Interaction
- The card itself is not clickable; put a link or button inside

## Accessibility
- Use a heading for the title; pick its level to fit the page

## Responsive and touch
- Fills its grid column; lay cards out with `auto-fit` grids

## Rules
- `rule/card-no-nesting`: Do not put cards inside cards.

## Do
- Keep one primary action

## Don't
- Make the whole card a hidden button
