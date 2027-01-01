# Feedback and loading

Every action gets an answer: at once for the press, then for the result.

## In practice

Save shows progress on the button and then a toast. Archive can be undone, so it does not ask first.

<!-- example: patterns/feedback -->

## Where feedback goes

| Situation | Use |
| --- | --- |
| The press itself | The pressed state, built into every control |
| A wait on one action | Button `loading` |
| A problem with one field | That field's `error` |
| The result of an action | Toast |
| A condition that lasts | Alert |
| A destructive step that cannot be undone | Dialog, before it happens |

## Timing

| Wait | Show |
| --- | --- |
| Under 300ms | Only the result |
| 300ms to 10s | A spinner on the control that started it |
| Over 10s | Progress with words, and let people leave |

## Tone

| Do | Don't |
| --- | --- |
| “Changes saved” | “Success!” |
| “Couldn't save. Check your connection and try again.” | “Error 500” |
| Offer Undo | Ask for confirmation of reversible actions |

## Rules

- `rule/feedback-undo`: prefer undo to a confirmation when the action can be reversed.
- Never use colour alone; pair it with an icon or words.
- Keep people's input when something fails.
