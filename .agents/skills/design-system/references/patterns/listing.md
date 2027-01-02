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
| Price recalculates in place | The total is never a surprise on the next screen |
| Disabled with a reason | A two-night minimum is said beside the button, not after pressing it |

## Desktop and phone

| Part | Desktop | Phone |
| --- | --- | --- |
| Photos | Mosaic of five | Full-width swipe |
| Booking | Card that stays beside the content | Price bar that opens a bottom sheet |
| Share | Menu | Action sheet |
| Title bar | Page heading with actions | Top bar with back, share and save |

## Behaviour and states

| Moment | What happens |
| --- | --- |
| No check-out date | Asks for dates and disables the request |
| One night | Explains the minimum |
| Request sent | The form becomes a confirmation with a way to change it |
| Save | Heart fills and a toast names the list |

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
- `NIGHTLY` and `CLEANING`: your price quote
- The request button: your booking call

## Code

<!-- source: listing -->
