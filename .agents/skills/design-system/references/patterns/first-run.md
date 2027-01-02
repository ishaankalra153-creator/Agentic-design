# First-run and empty states

Take a brand new workspace from nothing to a first project and a teammate.

<!-- screen: first-run both -->

## The problem

An empty product looks broken. Each empty screen should say what goes there and how to start.

## Design decisions

| Choice | Why |
| --- | --- |
| Every section has its own empty state | "No data" tells nobody what to do |
| One primary action | Import and other routes stay secondary |
| Checklist shows what is already done | Starting at one of three is easier than zero |
| Templates on the empty screen | Each says what it sets up, and opens the form already chosen |

## Desktop and phone

| Part | Desktop | Phone |
| --- | --- | --- |
| Navigation | Sidebar | Tab bar |
| Create | Button in the header | Floating button |
| Dialogs | Centred | Bottom sheet |

## Behaviour and states

| Moment | What happens |
| --- | --- |
| Nothing yet | Empty state with an action |
| Import fails | Says what to report |
| All steps done | The checklist can be dismissed |
| Inbox empty | No action, because none is needed |

## Built from

<!-- uses: first-run -->

## Accessibility

- The checklist says "done" in text.
- Form errors are tied to fields.
- The current section is marked.

## Reference

Empty and onboarding states in Linear, from general product knowledge.

## Use it

1. Copy `first-run.tsx` and `first-run.css` from below into one folder, and change the import to your package name.
2. Mount `ToastProvider` once at the app root (see [Installation](/get-started/install)) and remove the default `body` margin. The component and token styles come with the import.
3. Replace:

- `sections` and `templates`: your product
- `submit`: your create and invite calls
- The import button: your importer

## Code

<!-- source: first-run -->
