# Search filters

A filter sheet that shows how many results you will get before you commit.

<!-- screen: search-filters phone -->

## The problem

Narrow hundreds of results without hitting an empty page.

## Reference

Airbnb's filter sheet, inspected on the live site: type of place, a price histogram over a range, counters for rooms, amenity chips with Show more, and a footer with Clear all and "Show N places".

## What is in it

| Part | What it does |
| --- | --- |
| Filters button | With the number of active filters |
| Quick filters | Filter chips for the common choices |
| Applied chips | Remove one without reopening the sheet |
| Sheet | Type, price, rooms, amenities and booking options |
| Footer | Clear all, and the result count as the primary action |

## Behaviour and states

| Moment | What happens |
| --- | --- |
| Change a filter in the sheet | Only the count updates; results wait |
| Show stays | Applies and closes |
| Close the sheet | Discards the draft |
| No matches | The button says so and is disabled |

## Built from

<!-- uses: search-filters -->

## Responsive behaviour

A bottom sheet with its own scroll and a pinned footer; the applied chips scroll sideways.

## Accessibility

- Type of place is a radio group; amenities are filter chips with a pressed state.
- The price slider has two named thumbs.
- Each counter button names what it changes.

## Use it

1. Copy `search-filters.tsx` and `search-filters.css` from below into one folder, and change the import to your package name.
2. Mount `ToastProvider` once at the app root (see [Installation](/get-started/install)) and remove the default `body` margin. The component and token styles come with the import.
3. Replace:

- `homes` and `amenityList`: your data
- `apply`: replace with a server count for large sets
- `MIN` and `MAX`: your price range

## Code

<!-- source: search-filters -->
