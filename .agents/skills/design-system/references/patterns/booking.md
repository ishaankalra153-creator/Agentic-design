# Confirm and pay

Review what you are buying, fix anything wrong, pay, and know it worked.

<!-- screen: booking both -->

## The problem

Committing money is where people hesitate. Show exactly what happens, and recover well when it fails.

## Design decisions

| Choice | Why |
| --- | --- |
| Total in the button | The last thing read before pressing is the amount |
| Edit without leaving | Dates and guests change in a dialog and the price updates |
| Saved payment methods only | Card numbers belong in your payment provider's fields, never in your own |
| Success is a page, not a toast | It holds the code, the receipt and what happens next |

## Desktop and phone

| Part | Desktop | Phone |
| --- | --- | --- |
| Price summary | Sticky column on the right | First card in the flow |
| Confirm button | After the last step | Pinned to the bottom |
| Editing | Centred dialog | Bottom sheet |

## Behaviour and states

| Moment | What happens |
| --- | --- |
| Host message | Optional, so it never blocks payment |
| Paying | Button shows progress and blocks repeats |
| Declined | Explained beside the payment choice, which takes focus |
| Booked | Success screen with code, calendar and receipt |

## Built from

<!-- uses: booking -->

## Accessibility

- Focus moves to the success heading.
- The declined alert is announced.
- Payment choices are a radio group.

## Reference

Airbnb's confirm-and-pay and confirmation screens, from general product knowledge.

## Use it

1. Copy `booking.tsx` and `booking.css` from below into one folder, and change the import to your package name.
2. Mount `ToastProvider` once at the app root (see [Installation](/get-started/install)) and remove the default `body` margin. The component and token styles come with the import.
3. Replace:

- `methods`: from your payment provider
- `pay`: your payment call; keep the declined branch
- Price lines: your quote
- `stay`, `initial`, `onBack`, `onViewTrip`, `onExplore`: your data and navigation

## Code

<!-- source: booking -->
