# Inbox triage

Read notifications, reply, snooze or archive, and move to the next one.

<!-- screen: inbox both -->

## The problem

An inbox is cleared dozens of items at a time, so every step saved counts.

## Design decisions

| Choice | Why |
| --- | --- |
| Opening marks it read | No extra step for the common case |
| Next item opens after archive | Keeps the rhythm of clearing a queue |
| Undo instead of confirm | Archive is frequent and reversible |
| Type badge on the sender | Mention, assignment and comment are told apart before reading |
| Unread shown three ways | Dot, weight and hidden text, never colour alone |

## Desktop and phone

| Part | Desktop | Phone |
| --- | --- | --- |
| Layout | List grouped by day beside the item, with its properties and activity | One at a time |
| Actions | Buttons and J, K, E keys | Swipe rows, icons in the top bar |
| Snooze | Menu | Action sheet |

## The open item

One reading column, in this order: subject, sender, message, replies, reply box, then the issue's properties in one card, then history. Actions on the item stay in the bar above it.

## Behaviour and states

| Moment | What happens |
| --- | --- |
| Nothing unread | Offers to show all |
| Everything cleared | Inbox zero |
| Reply | Appends to the activity; ⌘ Enter sends |
| Snooze | Says until when, with Undo |

## Built from

<!-- uses: inbox -->

## Accessibility

- Shortcuts are ignored while typing or inside a menu or dialog.
- Shortcuts are written on screen.
- Row actions have a button, not only a swipe.

## Reference

Linear's Inbox: the sidebar and inset panel, row layout and empty state were seen in the product; keyboard triage and snooze come from its public documentation and general product knowledge.

## Use it

1. Copy `inbox.tsx` and `inbox.css` from below into one folder, and change the import to your package name.
2. Mount `ToastProvider` once at the app root (see [Installation](/get-started/install)) and remove the default `body` margin. The component and token styles come with the import.
3. Replace:

- `initial`: your notifications
- `clear` and `update`: your API
- `snoozes`: your schedule options

## Code

<!-- source: inbox -->
