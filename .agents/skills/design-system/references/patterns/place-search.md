# Search and results

From "where to?" to a saved shortlist: a search summary, a stepped search sheet, photo-first results and a wishlist.

<!-- screen: place-search phone -->

## The problem

Change any part of a search on a phone without filling one long form.

## Reference

Airbnb's mobile web search, inspected on the live site: a pill that summarises the search, a sheet with Where, When and Who as cards that open one at a time, Clear all and Search pinned below, and photo cards with a save button.

## What is in it

| Part | What it does |
| --- | --- |
| Search pill | The current place, dates and guests; opens the sheet |
| Search sheet | Three steps, one open at a time, with a date range calendar |
| Result cards | Swipeable photos, rating, type and the nightly price, or the total once dates are chosen |
| Saved | Saved stays, with an empty state |
| Tab bar | Top-level destinations, with the saved count |

## Behaviour and states

| Moment | What happens |
| --- | --- |
| Pick a destination | Moves on to dates |
| Close the sheet | The previous search stays |
| Save a home | The heart fills and a short toast confirms |
| No results | One press widens the search |

## Built from

<!-- uses: place-search -->

## Responsive behaviour

Fills the height of the screen and stays centred at 30rem on wider ones.

## Accessibility

- The heart is a toggle button that names the stay.
- Each step says whether it is expanded.
- The result count is announced when it changes.
- Targets are at least 44px.

## Use it

1. Copy `place-search.tsx` and `place-search.css` from below into one folder, and change the import to your package name.
2. Mount `ToastProvider` once at the app root (see [Installation](/get-started/install)) and remove the default `body` margin. The component and token styles come with the import.
3. Replace:

- `places`: your results; replace the gradient blocks with `<img>`
- `destinations`: your suggestions
- The Trips and Profile tabs: your screens

## Code

<!-- source: place-search -->
