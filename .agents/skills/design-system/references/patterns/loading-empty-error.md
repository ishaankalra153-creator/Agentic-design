# Loading, empty and error

The three states every data view needs besides the happy one, in the same space.

<!-- example: patterns/states -->

## When to use

- Any region that fetches data

## When not to use

- Content that is already on the page

## Anatomy

| Part | Component | Job |
| --- | --- | --- |
| Loading | Skeleton | Hold the layout |
| Empty | Empty State | Explain and offer a first step |
| Failed | Empty State | Say what happened and retry |
| Ready | Card, Avatar, Badge | The content |

## Behaviour

| Moment | What happens |
| --- | --- |
| Under 300ms | Show nothing new |
| Loading | Placeholders in the shape of the cards |
| Empty | One primary action |
| Failed | Keep filters and input; offer to try again |

## Responsive behaviour

Cards flow into as many columns as fit.

## Accessibility

- The region sets `aria-busy` while loading.
- Placeholders are hidden from screen readers.

## Adapting it

| If | Then |
| --- | --- |
| The failure is partial | Keep the data and add an Alert above it |
| Empty because of a filter | Offer to clear the filter |

## Rules

- `rule/state-complete`: no data view ships with only its ready state.
