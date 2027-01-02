# Loading, empty and error

The three states every data view needs besides the happy one, in the same space.

## What each state does

| Moment | What happens |
| --- | --- |
| Under 300ms | Show nothing new |
| Loading | Skeletons in the shape of the content; the region sets `aria-busy` |
| Empty | Say why, and offer one primary action |
| Empty because of a filter | Offer to clear the filter |
| Failed | Keep filters and input, say what happened, offer to try again |
| Partly failed | Keep the data and add an Alert above it |

Every pattern shows these in place, for example [Cycle dashboard](/patterns/cycle-dashboard) and [Issue tracker](/patterns/issue-tracker).

## Rules

- `rule/state-complete`: no data view ships with only its ready state.
