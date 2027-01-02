# Pagination

Moves through a list that is split into pages.

<!-- playground: pagination -->

## When to use

- Large sets where position matters, such as search results
- Server data fetched a page at a time

## When not to use

- A handful of items: show them all
- A feed read in order: load more as people go
- Steps in a flow

## Examples

### Paging search results

Say which results are on screen as well as the page.

<!-- example: pagination/results -->

## Choosing a variant

| Option | Use it when |
| --- | --- |
| `size="sm"` | Table footers |
| `siblings` | Wider windows for long lists |

## Writing the content

- Keep the page in the URL.

## States and edge cases

| Situation | What happens, and what you do |
| --- | --- |
| One page | Hide it |
| Filters change | Return to page 1 |
| Endless feeds | Use "Load more" instead |

## Variants and states

| Option | Choose it when |
| --- | --- |
| `siblings={1}` (default) | Most lists |
| `siblings={2}` | Wide layouts with many pages |
| `size="sm"` | Under compact tables |

## Guidelines

| Do | Don't |
| --- | --- |
| Keep the page in the URL | Lose the place on reload |
| Reset to page 1 when filters change | Leave people on an empty page |
| Show the total elsewhere | Make people count pages |

## Best practices

- It is controlled: you own `page`.
- Hide it when there is only one page.

## Interaction

| State | What happens |
| --- | --- |
| Current | A raised button |
| Press | Scales to 0.97 |
| Ends | The arrow is disabled but keeps focus |

## Responsive behaviour

Below 480px the numbers give way to “Page 3 of 12” between the arrows.

## Import

```tsx
import { Pagination } from '../src';
import type { PaginationProps } from '../src';
```

## Anatomy

```
nav
├─ previous
├─ ul → page buttons and gaps
├─ summary
└─ next
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| Pagination | `page` | `number` **required** | Starts at 1 |
| Pagination | `pageCount` | `number` **required** |  |
| Pagination | `onPageChange` | `(page: number) => void` **required** |  |
| Pagination | `siblings` | `number` (`1`) |  |
| Pagination | `size` | `'sm' \| 'md'` (`'md'`) |  |
| Pagination | `label` | `string` (`'Pagination'`) | Accessible name |
| Pagination | `className` | `string` |  |

## Keyboard

| Key | Action |
| --- | --- |
| Tab | Move between buttons |
| Enter, Space | Go to the page |

## Accessibility

- A named navigation landmark.
- The current page has `aria-current`.

## Styling hooks

Classes `ds-pagination`, `ds-page`. Attributes: `aria-current`, `aria-disabled`, `data-size`.

<!-- tokens: pagination -->

## Gotchas

- It uses buttons; if each page has its own address, link it in `onPageChange` with your router.

## Rules

- `rule/pagination-label`: name each one when a page has more than one.
