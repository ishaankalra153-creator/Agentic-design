# Search and discovery

Find a place to stay by typing, browsing categories or returning to a recent search.

<!-- screen: explore both -->

## The problem

People arrive with anything from an exact town to no idea at all. Both need a fast first result.

## Design decisions

| Choice | Why |
| --- | --- |
| Suggestions before typing | Recent and popular places cost nothing to tap and often finish the search |
| Categories as one-press filters | Browsing works without knowing what to type, and one press undoes it |
| Count in the heading | Says what the filters did without a second look |
| Save on the card | Shortlisting happens while scanning, not after opening each stay |

## Desktop and phone

| Part | Desktop | Phone |
| --- | --- | --- |
| Search | In the header, suggestions drop below it | Takes over the screen, with Cancel |
| Navigation | Saved and Trips in the header | Tab bar in thumb reach |
| Results | Grid that fills the width | One large card per row |

## Behaviour and states

| Moment | What happens |
| --- | --- |
| Typing | Suggestions narrow as you type |
| Typing part of a name | Matches the start of a town name, not the whole address |
| Changing category | Results change at once; skeletons show only on first load |
| No matches | Says so and offers to clear |
| Nothing saved | Explains the heart and links back to browsing |

## Built from

<!-- uses: explore -->

## Accessibility

- The whole card opens the stay; the heart is a separate toggle button.
- Escape closes suggestions.
- The result count is announced.

## Reference

Airbnb's home and search entry, from the live-site study done for the search patterns and general product knowledge.

## Use it

1. Copy `explore.tsx` and `explore.css` from below into one folder, and change the import to your package name.
2. Mount `ToastProvider` once at the app root (see [Installation](/get-started/install)) and remove the default `body` margin. The component and token styles come with the import.
3. Replace:

- `stays` and `categories`: your data
- The loading timer: your request state
- `onOpenStay` and `onOpenTrips`: your navigation
- The `href` on each card: your routes

## Code

<!-- source: explore -->
