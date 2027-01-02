# Empty State

Explains why an area is empty and offers the next step.

<!-- playground: empty-state -->

## When to use

- A new account or project with nothing in it
- A search or filter with no results
- After the last item is removed

## When not to use

- While loading: use Skeleton
- A failure that needs attention: use Alert
- Decorating a sparse page

## Examples

### Nothing yet

Explain what will appear here and offer the action that creates it.

<!-- example: empty-state/first-run -->

### No matches

Name what was searched and offer the way out.

<!-- example: empty-state/no-results -->

## Choosing a variant

| Option | Use it when |
| --- | --- |
| First run | Teach what the space is for and offer to create |
| No results | Repeat the query and offer to clear it |
| All done | Say so plainly; no action needed |
| No permission | Say who can grant it |
| `size="sm"` | Inside cards, tables and panels |

## States and edge cases

| Situation | What happens, and what you do |
| --- | --- |
| Error | An error is not empty: say it failed and offer retry |
| Still loading | Show Skeleton, never the empty state first |
| Long description | Two lines at most |

## Variants and states

| Option | Choose it when |
| --- | --- |
| `size="md"` (default) | A whole page or panel |
| `size="sm"` | Inside a table, card or popover |
| `icon` | The area is large enough to need an anchor |
| `actions` | Something can be done |

## Guidelines

| Do | Don't |
| --- | --- |
| Name what is missing: “No invoices yet” | Say “Nothing here” |
| Offer one primary action | Offer four choices |
| Help undo a filter that hid everything | Suggest creating a new item instead |

## Best practices

- Set `headingLevel` to fit the page outline.
- Keep the description to two lines.

## Interaction

| State | What happens |
| --- | --- |
| Static | Only its actions respond |

## Responsive behaviour

Centred, with a measure of 34 characters for the description. Actions wrap.

## Import

```tsx
import { EmptyState } from '../src';
import type { EmptyStateProps } from '../src';
```

## Anatomy

```
div
├─ icon
├─ heading
├─ description
└─ actions
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| EmptyState | `title` | `ReactNode` **required** |  |
| EmptyState | `description` | `ReactNode` |  |
| EmptyState | `icon` | `ReactNode` | Decorative, 16px |
| EmptyState | `actions` | `ReactNode` |  |
| EmptyState | `headingLevel` | `2 \| 3 \| 4` (`3`) |  |
| EmptyState | `size` | `'sm' \| 'md'` (`'md'`) |  |
| EmptyState | `className` | `string` |  |
| `tone` | `'neutral' \| 'success'` | `'neutral'` | Success mark for confirmations |

## Keyboard

| Key | Action |
| --- | --- |
| Tab | Reach the actions |

## Accessibility

- The title is a real heading.
- The icon is hidden from screen readers.

## Styling hooks

Classes `ds-empty`, `ds-empty-icon`, `ds-empty-actions`. Attribute: `data-size`.

<!-- tokens: empty-state -->

## Gotchas

- When results change as people type, announce the count in a live region.

## Rules

- `rule/empty-next-step`: say what to do when something can be done.

## Confirmations

`tone="success"` shows a filled success mark and announces the message. Use it at the end of a flow.
