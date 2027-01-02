# Collapsible

One region that opens and closes in place.

<!-- playground: collapsible -->

## When to use

- Advanced options
- Details most people can skip

## When not to use

- Several related sections: use Accordion
- Anything required to finish a task

## Examples

### Plain and card

Plain sits inside a form or panel. Card stands alone.

<!-- example: collapsible/basic -->

## Import

```tsx
import { Collapsible } from '../src';
import type { CollapsibleProps } from '../src';
```

## Anatomy

```
div
├─ button: chevron, label, end
└─ panel: content
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| Collapsible | `label` | `ReactNode`, required | Button text |
| Collapsible | `children` | `ReactNode`, required |  |
| Collapsible | `open` | `boolean` | Controlled |
| Collapsible | `defaultOpen` | `boolean` |  |
| Collapsible | `onOpenChange` | `(open) => void` |  |
| Collapsible | `variant` | `'plain' \| 'card'` (`'plain'`) |  |
| Collapsible | `end` | `ReactNode` | Trailing text |
| Collapsible | `disabled` | `boolean` |  |
| Collapsible | `className` | `string` |  |

## Keyboard

| Key | Action |
| --- | --- |
| Enter, Space | Opens or closes |

## Accessibility

- The button reports `aria-expanded` and points at the panel.

## Styling hooks

Classes `ds-collapsible`, `ds-collapsible-trigger`, `ds-collapsible-panel`.

## Gotchas

- Closed content is not in the page, so find-in-page cannot reach it.

## Rules

- `rule/collapsible-label`: The label says what is inside, not "Show more".
