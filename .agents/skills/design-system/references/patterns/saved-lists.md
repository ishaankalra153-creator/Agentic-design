# Saved lists

Make lists, rename, reorder, move and delete them without losing anything by accident.

<!-- screen: saved-lists both -->

## The problem

Saved items pile up. People need to group them and tidy the groups.

## Design decisions

| Choice | Why |
| --- | --- |
| Undo for items, confirm for lists | Removing one thing is cheap to reverse; removing a list is not |
| Move up and down as actions | Reordering works without dragging |
| Duplicate names rejected | Two identical lists cannot be told apart later |
| Swipe plus a button | The gesture is a shortcut, never the only way |

## Desktop and phone

| Part | Desktop | Phone |
| --- | --- | --- |
| Layout | Lists in a side column | Lists, then a screen per list |
| Row actions | Dropdown menu | Action sheet and swipe |
| New list | Button in the header | Floating button |

## Behaviour and states

| Moment | What happens |
| --- | --- |
| Create or rename | Validated in a dialog |
| Remove or delete | Toast with Undo |
| Empty list | Points to search |
| No lists | Offers to create the first |

## Built from

<!-- uses: saved-lists -->

## Accessibility

- Every actions button names its item.
- Errors are tied to the name field.
- Deleting uses an alert dialog with Cancel.

## Reference

Airbnb's wishlists, from general product knowledge; row actions follow iOS and Android conventions.

## Use it

1. Copy `saved-lists.tsx` and `saved-lists.css` from below into one folder, and change the import to your package name.
2. Mount `ToastProvider` once at the app root (see [Installation](/get-started/install)) and remove the default `body` margin. The component and token styles come with the import.
3. Replace:

- `initial`: your lists
- `setPlaces` and `setLists`: persist there
- The empty states' buttons: your search route

## Code

<!-- source: saved-lists -->
