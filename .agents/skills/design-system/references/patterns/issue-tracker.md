# Issue tracker

A team's work in one screen: navigate, filter, group, edit in place, open details and act on many issues at once.

<!-- screen: issue-tracker both -->

## The problem

Find the work that matters and update it without leaving the list.

## Reference

Linear: a workspace sidebar, a list grouped by status, properties changed from the row, and a `C` shortcut to create. Taken from Linear's public documentation and general product knowledge; the signed-in product was not inspected.

## What is in it

| Part | What it does |
| --- | --- |
| Sidebar | Workspace menu, inbox, my issues and team views. A Drawer on narrow screens |
| Header | All, Active and Backlog views, plus Filter and Display menus |
| Filter chips | Every active filter, each removable, with Clear all |
| Grouped list | Priority, ID, status, title, labels, due date and assignee, editable in place |
| Bulk bar | Status, priority, assignee and delete for the selection |
| Detail drawer | Properties, title, description, activity and comments |

## Behaviour and states

| Moment | What happens |
| --- | --- |
| Change a property | Applies at once from the row or the drawer |
| Delete | Happens at once, with Undo |
| Press C, or + on a group | An inline field opens in that group; Enter adds, Escape cancels |
| No issues, or none match | Each has its own message and next step |
| Select rows | A bulk bar appears and announces the count |

## Built from

<!-- uses: issue-tracker -->

## Responsive behaviour

Under 44rem the list drops ID, labels and date and lets titles wrap. Under 48rem the sidebar moves into a Drawer.

## Accessibility

- Status and priority differ by shape as well as colour, and every icon button states its current value.
- Rows have a real button for the title, so the checkbox and menus stay separate targets.
- The shortcut is ignored while typing or when a menu or dialog is open.

## Use it

1. Copy `issue-tracker.tsx` and `issue-tracker.css` from below into one folder, and change the import to your package name.
2. Mount `ToastProvider` once at the app root (see [Installation](/get-started/install)) and remove the default `body` margin. The component and token styles come with the import.
3. Replace:

- `initialIssues`: your data, in the `Issue` shape
- The `update`, `add` and `remove` functions: call your API there
- The `href` values in the sidebar: your routes

## Code

<!-- source: issue-tracker -->
