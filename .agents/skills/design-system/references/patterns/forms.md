# Forms

A form asks for the least it can, in one column, and never loses what was typed.

## A complete form

Labels sit above fields, related fields stay together, and one primary button names the outcome. Submit it empty to see the error.

<!-- example: patterns/form -->

## Choosing a control

Pick by the number of choices and by when the value takes effect.

| You need | Use | Applies |
| --- | --- | --- |
| Short free text | Input | On submit |
| Longer free text | Textarea | On submit |
| One of 2 to 5, all visible | Radio Group | On submit |
| One of 5 or more | Select | On submit |
| Any number of choices | Checkbox | On submit |
| A setting on or off | Switch | At once |
| One of 2 to 4 views or units | Segmented Control | At once |
| A value where position matters | Slider | At once |

## Settings

Settings save as they change, so there is no Save button. Put the control at the end of each row and separate rows with hairlines.

<!-- example: patterns/settings -->

## Layout

| Rule | Why |
| --- | --- |
| One column | The eye moves in one direction and nothing is skipped |
| Label above the field | Survives long labels and narrow screens |
| 16px between fields, 24px or more between groups | Grouping reads without extra boxes |
| Actions at the end, primary last | It matches the reading order |
| Mark optional fields, not required ones | Most fields should be required |

## Validation

| Moment | What happens |
| --- | --- |
| While typing | Nothing new appears; an existing error clears once fixed |
| Leaving a field | Check its format |
| Submit | Check everything and move focus to the first problem |
| Server failure | Keep every value and say what to do next |

## Writing

| Do | Don't |
| --- | --- |
| “Enter a project name.” | “This field is required!” |
| “Create project” | “Submit” |
| “Optional. Shown to your team.” | Help text inside the placeholder |

## Rules

- `rule/forms-validate`: validate on submit or on leaving a field, then clear the error as soon as it is fixed.
- One primary submit button, labelled with the outcome.
- Keep the user's input when a submit fails.
