# Card

Groups related content and its actions on one surface.

<!-- playground: card -->

## When to use

- One object or topic, such as a plan or a project
- A group of settings with a footer action

## When not to use

- Wrapping a whole page or every paragraph
- Cards inside cards: use spacing or dividers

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

## Guidelines

| Do | Don't |
| --- | --- |
| Give each card one subject | Mix unrelated settings |
| Put actions in `CardFooter` | Scatter buttons through the body |

```tsx
// Don't
<Card><Card>Details</Card></Card>

// Do
<Card><CardTitle>Details</CardTitle></Card>
```

## Interaction

| State | What happens |
| --- | --- |
| Edge | Drawn by a shadow ring, with no border on top |
| Footer | A tinted strip that holds the actions |
| Interaction | The card itself is static; its buttons and links respond |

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
| Card | `interactive` | `boolean` (`false`) | The title link or button covers the card |
| Card | `selected` | `boolean` (`false`) | Chosen card in a set |
| CardHeader | `action` | `ReactNode` | Badge, menu or button at the end |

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

## Rules

- `rule/card-no-nesting`: No cards inside cards.
