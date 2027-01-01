# Invite people

A task done beside the page it affects: choose people, set access, send.

<!-- example: patterns/invite -->

## When to use

- Adding members, sharing or assigning from a list
- The page behind gives context people need

## When not to use

- One email address and nothing else: use a Dialog
- A long, multi-step setup: use its own page

## Anatomy

| Part | Component | Job |
| --- | --- | --- |
| Trigger | Button | Starts the task |
| Panel | Drawer | Keeps the page in view |
| People | Combobox | Search and pick several |
| Access | Select | One role for everyone invited |
| Send | Button with `loading` | One primary action |
| Result | Toast | Confirms after closing |

## Behaviour

| Moment | What happens |
| --- | --- |
| Send with nobody chosen | The field explains the problem |
| Sending | The button shows progress and blocks a second press |
| Success | The drawer closes and a toast reports the count |
| Cancel or swipe | Closes; choices are kept until sent |

## Responsive behaviour

The drawer leaves a strip of the page visible on phones. Actions stay pinned to the bottom, above the safe area.

## Accessibility

- Focus moves into the drawer and back to the trigger.
- The error is linked to the People field.

## Adapting it

| If | Then |
| --- | --- |
| People are not in your system | Replace the Combobox with an Input for email |
| Sending can fail | Keep the drawer open and show an Alert |

## Rules

- `rule/forms-validate`: validate on submit and clear the error when fixed.
