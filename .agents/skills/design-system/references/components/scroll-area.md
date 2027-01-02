# Scroll area

A scrolling region with a thin scrollbar that appears when needed.

<!-- playground: scroll-area -->

## When to use

- A long list inside a card or panel
- A wide row of chips

## When not to use

- The page itself: let the browser scroll it

## Examples

### Vertical with fading edges

The fade shows there is more to see.

<!-- example: scroll-area/list -->

### Horizontal

One line that scrolls sideways.

<!-- example: scroll-area/chips -->

## Import

```tsx
import { ScrollArea } from '../src';
import type { ScrollAreaProps } from '../src';
```

## Anatomy

```
root
├─ viewport[role=region]: content
└─ scrollbar: thumb
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| ScrollArea | `children` | `ReactNode`, required |  |
| ScrollArea | `label` | `string`, required | Names the region |
| ScrollArea | `orientation` | `'vertical' \| 'horizontal' \| 'both'` | Default `vertical` |
| ScrollArea | `fade` | `boolean` | Fades edges with more content |
| ScrollArea | `maxHeight` | CSS length |  |
| ScrollArea | `className` | `string` |  |

## Keyboard

| Key | Action |
| --- | --- |
| Arrows, PageUp, PageDown | Scroll the focused region |

## Accessibility

- The region is named and reachable by keyboard, using native scrolling.

## Styling hooks

Classes `ds-scroll`, `ds-scroll-viewport`, `ds-scroll-thumb`.

## Gotchas

- Give vertical areas a `maxHeight`, or nothing will scroll.

## Rules

- `rule/scroll-nest`: Do not nest one scrolling region inside another in the same direction.
