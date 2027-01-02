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

### Choosing a plan

Cards hold comparable objects. The chosen one is outlined in brand pink and says so in text.

<!-- example: card/plans -->

### Cards that open something

With `interactive`, the title link covers the whole card, so there is one target, one focus ring and no nested clicks.

<!-- example: card/trips -->

### A settings section

Related controls share one card, and the footer holds the action that saves them.

<!-- example: card/settings -->

### Groups, icons and joined cards

A group folds by its own width. `joined` makes one object out of several cards.

<!-- example: card/groups -->

## Choosing a variant

| Option | Use it when |
| --- | --- |
| `outlined` | The default, on the page canvas |
| `raised` | Content that sits above its surroundings |
| `interactive` | The card is one destination |
| `selected` | One of a set is chosen |

## States and edge cases

| Situation | What happens, and what you do |
| --- | --- |
| Long title or unbroken text | Wraps; the header action keeps its size |
| Cards of unequal content | Let the grid stretch them so footers align |
| A second action on an interactive card | Put it in `CardHeader` `action`, which stays above the link |
| Loading | Keep the card and replace its content with Skeleton |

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
| Card | `variant` | `'outlined' \| 'raised' \| 'plain'` (`'outlined'`) |  |
| Card | `...props` | `article` attributes |  |
| CardTitle | `as` | `h2` \| `h3` \| `h4` (`'h3'`) | Match the page outline |
| CardDescription | `...props` | `p` attributes |  |
| CardFooter | `...props` | `div` attributes | Wraps actions |
| Card | `interactive` | `boolean` (`false`) | The title link or button covers the card |
| Card | `selected` | `boolean` (`false`) | Chosen card in a set |
| CardHeader | `action` | `ReactNode` | Badge, menu or button at the end |
| Card | `orientation` | `'vertical' \| 'horizontal'` (`'vertical'`) |  |
| CardGroup | `columns` | `1`–`4` (`2`) | Folds by the group width |
| CardGroup | `joined` | `boolean` | One surface with hairlines |
| CardIcon | `...props` | `span` props | Decorative |
| CardMedia | `...props` | `div` props | Bleeds to the edges |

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
