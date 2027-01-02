# Listing detail

Everything needed to decide on one home, with booking always one press away.

<!-- screen: listing both -->

## The problem

A detail page is long. The price and the next step must not scroll out of reach.

## Design decisions

| Choice | Why |
| --- | --- |
| Excerpt first, full text on demand | Keeps the page scannable without hiding anything |
| Reasons to trust near the top | Host, check-in and cancellation answer the first doubts |
| Price recalculates in place, tax included | The total matches the one at checkout |
| One range calendar | Both days are picked in one place, with weekdays in view |
| Reserve goes to checkout | One booking flow, not two |
| Disabled with a reason | A two-night minimum is said beside the button, not after pressing it |

## Desktop and phone

| Part | Desktop | Phone |
| --- | --- | --- |
| Photos | Mosaic of five | Full-width swipe |
| Booking | Card that stays beside the content | Price bar; "Check dates" opens a bottom sheet |
| Share | Menu | Action sheet |
| Title bar | Page heading with actions | Top bar with back, share and save |

## Behaviour and states

| Moment | What happens |
| --- | --- |
| No dates | Asks for them and disables Reserve |
| One night | Explains the minimum |
| Reserve | Hands the dates and guests to Confirm and pay |
| Save | Heart fills and a toast confirms |

## Built from

<!-- uses: listing -->

## Accessibility

- Photos are described and the strip scrolls from the keyboard.
- House rules use an accordion with real headings.
- The warning is text, not only a disabled button.

## Reference

Airbnb's listing page, from general product knowledge: photo mosaic, host row, short excerpts that open in full, and a persistent reserve control.

## Use it

1. Copy `listing.tsx` and `listing.css` from below into one folder, and change the import to your package name.
2. Mount `ToastProvider` once at the app root (see [Installation](/get-started/install)) and remove the default `body` margin. The component and token styles come with the import.
3. Replace:

- `amenities`, `reviews`, `about`: your listing
- `stay`, `CLEANING` and `TAX`: your price quote
- `onBack` and `onReserve`: your navigation

## Code

<!-- source: listing -->
