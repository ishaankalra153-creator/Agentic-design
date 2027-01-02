# Description List

Labelled facts about one thing, such as a booking or an invoice.

## When to use

- A summary before confirming
- Record details in a panel

## When not to use

- The same fields for many records: use Table
- Editable values: use form fields

## Examples

<!-- example: description-list/basic -->

## Import

```tsx
import { DescriptionList } from '../src';
import type { DescriptionListProps } from '../src';
```

## Anatomy

```
dl
└─ div → dt + dd
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| Description List | `items` | `{ term, value }[]` **required** |  |
| Description List | `layout` | `'rows' \| 'grid'` (`'rows'`) |  |
| Description List | `className` | `string` |  |

## Keyboard

| Key | Action |
| --- | --- |
| None | The list is not focusable |

## Accessibility

- Each value is tied to its term.

## Styling hooks

Classes `ds-description-list`. Attribute `data-layout`.

## Gotchas

- Terms must be unique; they are used as keys.

## Rules

- `rule/description-list-facts`: use it for one record, not a collection.
