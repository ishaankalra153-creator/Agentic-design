# Plan and usage

Show what is being used, warn before a limit, and confirm any change to what people pay.

<!-- example: patterns/usage -->

## When to use

- Billing, quotas and plan limits
- Any change with a cost that should be reviewed

## When not to use

- Free settings that can be undone: apply them at once
- A full invoice history: use a Table

## Anatomy

| Part | Component | Job |
| --- | --- | --- |
| Location | Breadcrumb | Where this sits in settings |
| Warning | Alert | The limit is close |
| Usage | Card, Progress | How much is left |
| Change | Number Field | Step within real limits |
| Confirm | Dialog | State the new total first |
| Result | Toast | Confirm the change |

## Behaviour

| Moment | What happens |
| --- | --- |
| Usage at 90% or more | An alert appears and the bar turns red |
| No change | Review is disabled |
| Review | The dialog shows the new monthly total |
| Confirm | Usage updates and a toast confirms |

## Responsive behaviour

A single column that reads top to bottom at any width.

## Accessibility

- The warning is text, not colour alone.
- The number field cannot go below what is in use.

## Adapting it

| If | Then |
| --- | --- |
| Several plans | Add a Radio Group above the seats |
| Prices vary by region | Format with the user's locale |

## Rules

- `rule/cost-confirm`: never change a price without showing the total first.
