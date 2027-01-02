# Command menu and contextual actions

One set of actions offered by command menu, row menu, right-click and action sheet.

<!-- screen: command-menu both -->

## The problem

Experts want speed and newcomers need to see what is possible. The same actions must serve both.

## Design decisions

| Choice | Why |
| --- | --- |
| One list of actions per item | Surfaces cannot drift apart |
| Commands follow the highlighted item | "Rename" means the thing you are looking at |
| Right-click is extra | Each row also has a visible button |
| Preview beside the list | The highlighted document and its actions are visible before opening a menu |
| Delete sits apart | Last, marked, and confirmed |

## Desktop and phone

| Part | Desktop | Phone |
| --- | --- | --- |
| Open commands | ⌘K or the header button | Floating button |
| Item actions | Menu and right-click | Action sheet |
| Rows | Columns for owner and date | Two-line rows |

## Behaviour and states

| Moment | What happens |
| --- | --- |
| Typing | Filters commands and documents |
| No match | Says so |
| Delete | Confirm, then Undo |
| No documents | Offers to write the first |

## Built from

<!-- uses: command-menu -->

## Accessibility

- The command list is a combobox with a listbox; arrows move and Enter runs.
- Focus stays in the input.
- Every row button names its document.

## Reference

Linear's command menu and context menus, from its public documentation and general product knowledge.

## Use it

1. Copy `command-menu.tsx` and `command-menu.css` from below into one folder, and change the import to your package name.
2. Mount `ToastProvider` once at the app root (see [Installation](/get-started/install)) and remove the default `body` margin. The component and token styles come with the import.
3. Replace:

- `initial`: your items
- `actions`: add a command once and it appears everywhere
- `commands`: add workspace commands

## Code

<!-- source: command-menu -->
