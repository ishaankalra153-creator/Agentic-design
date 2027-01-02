# Hover Card

A preview of what a link leads to, shown on hover or keyboard focus.

## When to use

- Previewing a person, issue or document behind a link
- Saving a trip to another page

## When not to use

- Anything the reader must see: put it on the page
- Content with buttons: use Popover
- A short label: use Tooltip

## Examples

<!-- example: hover-card/basic -->

## Import

```tsx
import { HoverCard } from '../src';
import type { HoverCardProps } from '../src';
```

## Anatomy

```
PreviewCard.Root
├─ Trigger (link)
└─ Portal → Positioner → Popup
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| Hover Card | `href` | `string` **required** |  |
| Hover Card | `children` | `ReactNode` **required** |  |
| Hover Card | `content` | `ReactNode` **required** |  |
| Hover Card | `side` | `'top' \| 'bottom'` (`'bottom'`) |  |
| Hover Card | `className` | `string` |  |

## Keyboard

| Key | Action |
| --- | --- |
| Tab | Focuses the link and shows the preview |
| Enter | Follows the link |
| Esc | Closes the preview |

## Accessibility

- The preview is extra: everything in it is also on the linked page.
- Touch screens have no hover, so a tap follows the link.

## Styling hooks

Classes `ds-hover-card`, `ds-hover-card-trigger`.

## Gotchas

- Never put the only copy of information in the card.

## Rules

- `rule/hover-card-optional`: a hover card only previews what is available elsewhere.
