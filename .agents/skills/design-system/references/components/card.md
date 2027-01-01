# Card

A container for one subject and its actions.

<!-- playground: card -->

## Examples

### Variants

Outlined by default; raised for content that sits above the page.

<!-- example: card/variants -->

### Free content

Any content can sit between the title and footer.

<!-- example: card/content -->

### With a footer

The footer sits on its own band, set apart from the content.

<!-- example: card/footer -->

## Import

```tsx
import { Card, CardDescription, CardFooter, CardTitle } from '../src';
import type { CardProps, CardTitleProps } from '../src';
```

## Anatomy

```
Card (article)
├─ CardTitle (h3)
├─ CardDescription (p)
├─ your content
└─ CardFooter (div)
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| Card | `variant` | `outlined` \| `raised` (`'outlined'`) |  |
| Card | `...props` | `article` attributes |  |
| CardTitle | `as` | `h2` \| `h3` \| `h4` (`'h3'`) | Match the page outline |
| CardDescription | `...props` | `p` attributes |  |
| CardFooter | `...props` | `div` attributes | Wraps actions |

## Keyboard

| Key | Action |
| --- | --- |
| Tab | Reaches the controls inside; the card itself is not focusable |

## Accessibility

- Use a heading level that fits the page.
- The card is not a button; put a link or button inside.

## Styling hooks

Classes `ds-card`, `ds-card-title`, `ds-card-description`, `ds-card-footer`. Attribute: `data-variant`.

<!-- tokens: card -->

## Gotchas

- There is no clickable-card prop.
- Card fills its grid column; set the layout on the parent.

## Patterns

Do not nest cards.

```tsx
// Don't
<Card><Card>Details</Card></Card>

// Do
<Card><CardTitle>Details</CardTitle></Card>
```

## When to use

- Grouping related content in a grid or list

## When not to use

- Wrapping a whole page
- When spacing alone groups well

## Rules

- `rule/card-no-nesting`: No cards inside cards.
