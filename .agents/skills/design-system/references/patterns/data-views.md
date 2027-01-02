# Filters, sorting and saved views

Narrow a long table, sort it, and keep the combinations you use.

<!-- screen: data-views both -->

## The problem

Teams ask the same questions of the same data every week.

## Design decisions

| Choice | Why |
| --- | --- |
| Views are just saved filters | One idea to learn, and the active view is detected |
| Views as tabs, tools on one row below | A view is a place; search, filter and sort act inside it |
| Options show a count | An empty result is visible before it is chosen |
| Active filters are visible chips | Nothing hides rows without saying so |
| Count updates everywhere | In the header and on the phone filter button |
| Cards on phones | Seven columns cannot be read at 390px |

## Desktop and phone

| Part | Desktop | Phone |
| --- | --- | --- |
| Results | Table with sortable headers | Cards |
| Filter | Popover that applies at once | Sheet with a draft and a result count |
| Sort | Column headers, or a menu of named orders | Sheet of named orders |
| Saved views | Tabs with counts | Tabs with counts |

## Behaviour and states

| Moment | What happens |
| --- | --- |
| New combination | Offers Save view |
| Nothing matches | Clear search and filters |
| Change filters | Returns to page one |
| Duplicate view name | Save is disabled |

## Built from

<!-- uses: data-views -->

## Accessibility

- Sortable headers announce their direction.
- Filter groups are fieldsets.
- Chips say which filter they remove.

## Reference

Linear's filters and custom views, from its public documentation and general product knowledge.

## Use it

1. Copy `data-views.tsx` and `data-views.css` from below into one folder, and change the import to your package name.
2. Mount `ToastProvider` once at the app root (see [Installation](/get-started/install)) and remove the default `body` margin. The component and token styles come with the import.
3. Replace:

- `rows`: your data; filter and sort on the server for large sets
- `views`: persist per person
- `columns`: your fields

## Code

<!-- source: data-views -->
