# Table

Rows of records with shared columns, with sorting, selection, loading and empty states.

<!-- playground: table -->

## When to use

- Comparing several attributes across items
- Lists people sort, scan or act on in bulk

## When not to use

- One or two attributes per item: use a list
- Laying out a page: use CSS grid
- Editing many cells like a spreadsheet

## Examples

### Team management

Toolbar filters and search, row selection, a row menu and pages.

<!-- example: table/members -->

### Totals and downloads

A column `footer` keeps the total aligned under its figures.

<!-- example: table/invoices -->

### Expandable rows

`getSubRows` breaks a total into its parts without leaving the table.

<!-- example: table/usage -->

### Rows that open something

`onRowClick` with an index column. A chevron button gives keyboard users the same action.

<!-- example: table/deployments -->

### Working through a list

Sortable headers, selection with a bulk action, and rich cells.

<!-- example: table/issues -->

### Loading and empty

The header stays in place so the page does not jump.

<!-- example: table/states -->

## Choosing a variant

| Option | Use it when |
| --- | --- |
| `density="compact"` | Working lists people scan all day |
| `density="comfortable"` | Occasional reading |
| `selectable` | There are actions for several rows |
| `hideHeader` | A row action column |

## Writing the content

- Numbers align to the end with their unit in the header or cell.
- One idea per column.

## States and edge cases

| Situation | What happens, and what you do |
| --- | --- |
| Narrow screen | The table scrolls sideways inside its region |
| Long text | Wraps; keep the identifying column first |
| Thousands of rows | Paginate on the server |
| Selection across pages | Say how many are selected in total |

## Variants and states

| Option | Choose it when |
| --- | --- |
| `density="comfortable"` (default) | Reading and occasional action |
| `density="compact"` | Data-heavy screens |
| `selectable` | There are bulk actions |
| `loading` | The first page or a new page is on the way |
| `empty` | There can be no rows |

## Guidelines

| Do | Don't |
| --- | --- |
| Align numbers to the end | Centre everything |
| Put the identifying column first | Start with an id |
| Give every table a `caption` | Rely on a nearby heading |
| Paginate long lists | Render thousands of rows |

## Best practices

- Define `columns` outside the component so they are stable.
- For server data, control `sort` and pass rows already ordered.
- Keep row actions in a Menu in the last column.

## Interaction

| State | What happens |
| --- | --- |
| Row hover | A soft wash |
| Selected | A tinted row and a checked box |
| Sort | The chevron appears and flips; the rows reorder at once |

## Responsive behaviour

The table scrolls sideways inside its frame, which can be focused and scrolled with the keyboard. Columns are not hidden.

## Import

```tsx
import { Table } from '../src';
import type { TableProps, TableColumn, TableSort } from '../src';
```

## Anatomy

```
div[role=region]
└─ table
   ├─ caption
   ├─ thead → th (sort button)
   └─ tbody → tr → td
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| Table | `caption` | `string` **required** | Accessible name |
| Table | `columns` | `TableColumn[]` **required** | `key`, `header`, `hideHeader`, `render`, `sortValue`, `align`, `width`, `footer` |
| Table | `rows` | `Row[]` **required** |  |
| Table | `rowKey` | `(row) => string` **required** | Stable id |
| Table | `sort` | `TableSort \| null` | Controlled; no client sorting |
| Table | `defaultSort` | `TableSort \| null` |  |
| Table | `onSortChange` | `(sort) => void` |  |
| Table | `selectable` | `boolean` (`false`) |  |
| Table | `selected` | `string[]` | Controlled |
| Table | `defaultSelected` | `string[]` |  |
| Table | `onSelectedChange` | `(keys) => void` |  |
| Table | `loading` | `boolean` (`false`) |  |
| Table | `empty` | `ReactNode` (`'Nothing to show'`) |  |
| Table | `density` | `'comfortable' \| 'compact'` (`'comfortable'`) |  |
| Table | `className` | `string` |  |
| Table | `pageSize` | `number` | Adds a pager under the rows |
| Table | `indexColumn` | `boolean` (`false`) | Row numbers |
| Table | `onRowClick` | `(row) => void` | Adds a trailing chevron button |
| Table | `getSubRows` | `(row) => Row[] \| undefined` | Expandable rows |
| Table | `defaultExpanded` | `string[]` |  |
| Table | `toolbar` | `ReactNode` | Filters and actions above the header; the last child sits at the end |

## Keyboard

| Key | Action |
| --- | --- |
| Tab | Reach the frame, sort buttons and checkboxes |
| Arrow keys | Scroll the focused frame |
| Space, Enter | Sort or select |

## Accessibility

- Uses a native table, so row and column headers are announced.
- The sorted column carries `aria-sort`.
- Every checkbox has a name.

## Styling hooks

Classes `ds-table-tray`, `ds-table-scroll`, `ds-table`, `ds-table-sort`. Attributes: `data-density`, `data-selected`, `data-align`, `data-direction`.

<!-- tokens: table -->

## Gotchas

- “Select all” covers the rows shown, not other pages.
- Cells do not wrap; use `render` to truncate long text.

## Rules

- `rule/table-caption`: every table is named.
