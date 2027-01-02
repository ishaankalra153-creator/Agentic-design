# Create issue

A focused composer: a title, an optional description, properties as pills, attachments, and a switch for filing several in a row.

<!-- screen: create-issue both -->

## The problem

Capture work in seconds, without a long form, and never lose what was typed.

## Reference

Linear's issue composer, seen in a screenshot in its public documentation: property pills and "Create more" beside the primary button. Title and description use the system's own Input and Textarea, so the typing area is clearly bounded.

## What is in it

| Part | What it does |
| --- | --- |
| Title | The only required field, focused on open |
| Description | A large Textarea, with Attach files in its toolbar |
| Property pills | Status, priority, assignee, project and labels, each a menu |
| Attach file | Lists file names, each removable |
| Create more | Keeps the dialog and the properties for the next issue |

## Behaviour and states

| Moment | What happens |
| --- | --- |
| Submit without a title | The error shows under the title, which takes focus |
| Creating | The button shows progress and ignores repeat presses |
| Request fails | An alert explains; everything typed is kept; the button reads Try again |
| Close with text entered | Asks before discarding |
| Created | A toast names the issue and links to it |

## Built from

<!-- uses: create-issue -->

## Responsive behaviour

Below 640px the dialog becomes a bottom sheet and the pills wrap. The keyboard hint hides on touch screens.

## Accessibility

- Both fields have visible labels and the standard focus ring.
- Each pill announces the property and its value.
- ⌘ or Ctrl with Enter submits from either field.

## Use it

1. Copy `create-issue.tsx` and `create-issue.css` from below into one folder, and change the import to your package name.
2. Mount `ToastProvider` once at the app root (see [Installation](/get-started/install)) and remove the default `body` margin. The component and token styles come with the import.
3. Replace:

- `onCreate`: your request; return `{ id }` or reject
- The option arrays at the top of the file
- `defaultOpen={false}` to open it from your own button

## Code

<!-- source: create-issue -->
