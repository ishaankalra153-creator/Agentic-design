# Records list

Find, compare and act on many records: search, filter, sort, select and page.

<!-- example: patterns/records -->

## When to use

- Members, orders, files or anything with several shared attributes
- People return to it to find one item or act on several

## When not to use

- A few items with one attribute: use a simple list
- Data entry across many cells

## Anatomy

| Part | Component | Job |
| --- | --- | --- |
| Search | Input | Narrow by name |
| Status filter | Toggle Group | Narrow by state; several can apply |
| Rows | Table, Avatar, Badge | Compare and select |
| Row actions | Menu | Act on one record |
| No results | Empty State | Undo the filters |
| Footer | Pagination | Move through results |

## Behaviour

| Moment | What happens |
| --- | --- |
| Search or filter | Results update and return to page 1 |
| Select | A count appears with a way to clear it |
| Remove | Happens at once, with Undo in a toast |
| Nothing matches | The table keeps its header and offers to clear |

## Responsive behaviour

The toolbar wraps, the table scrolls sideways, and pagination collapses to a summary on narrow screens.

## Accessibility

- The table has a caption and every row action names its record.
- The selection count is a live status.

## Adapting it

| If | Then |
| --- | --- |
| Data comes from a server | Control `sort`, fetch per page and set `loading` |
| Filters are many | Move them into a Drawer |
| Rows open a record | Link the name, not the whole row |

## Rules

- `rule/list-keep-filters`: keep search and filters in the URL in a real product.
