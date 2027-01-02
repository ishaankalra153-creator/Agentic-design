# Timeline

Events in order, such as an order history or an activity feed.

## When to use

- Order, refund and delivery history
- Activity on a record

## When not to use

- A form the person is moving through: use Steps
- Data to sort or filter: use Table

## Examples

<!-- example: timeline/basic -->

## Import

```tsx
import { Timeline } from '../src';
import type { TimelineProps } from '../src';
```

## Anatomy

```
ol
└─ li
   ├─ mark
   └─ title, time, description
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| Timeline | `label` | `string` **required** |  |
| Timeline | `items` | `{ title, time, description?, icon?, state? }[]` **required** |  |
| Timeline | `className` | `string` |  |

## Keyboard

| Key | Action |
| --- | --- |
| None | The list is not focusable |

## Accessibility

- An ordered list, so position and count are announced.
- The current item is marked with `aria-current`.

## Styling hooks

Classes `ds-timeline`, `ds-timeline-mark`. Attribute `data-state`.

## Gotchas

- Keep one order, oldest first for a process and newest first for a feed.

## Rules

- `rule/timeline-one-order`: do not mix orders.
