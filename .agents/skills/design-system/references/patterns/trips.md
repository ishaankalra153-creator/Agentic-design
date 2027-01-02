# Trips and cancellation

Upcoming, past and cancelled bookings, with a careful way to cancel and a quick way to review.

<!-- screen: trips both -->

## The problem

Managing an existing booking is where a wrong press costs money.

## Design decisions

| Choice | Why |
| --- | --- |
| Status tabs with counts | Answers "what is next?" first |
| Cancel in two steps | Reason first, then the exact refund before anything happens |
| Destructive button only on the last step | Red appears only where pressing it cannot be undone |
| Review from the past trip | The prompt sits where the memory is |

## Desktop and phone

| Part | Desktop | Phone |
| --- | --- | --- |
| Layout | List with the chosen trip beside it | List, then one screen per trip |
| Cancel and review | Centred dialog | Bottom sheet |
| Back | Not needed | Top bar back to Trips |

## Behaviour and states

| Moment | What happens |
| --- | --- |
| Trip within five days | A fee is shown before confirming |
| Cancelled | Opens the Cancelled tab and states the refund |
| Upcoming | Soonest trip first |
| Empty tab | Explains it, with a way to search |
| Review published | The button is replaced by a thank you |

## Built from

<!-- uses: trips -->

## Accessibility

- Each trip is a button that names the place.
- The refund is a description list.
- The star rating is a radio group, read as a number out of five.

## Reference

Airbnb's Trips tab and cancellation flow, from general product knowledge.

## Use it

1. Copy `trips.tsx` and `trips.css` from below into one folder, and change the import to your package name.
2. Mount `ToastProvider` once at the app root (see [Installation](/get-started/install)) and remove the default `body` margin. The component and token styles come with the import.
3. Replace:

- `initial`: your bookings
- `fee`: your cancellation policy
- `cancel`: your API, and keep the refund preview

## Code

<!-- source: trips -->
