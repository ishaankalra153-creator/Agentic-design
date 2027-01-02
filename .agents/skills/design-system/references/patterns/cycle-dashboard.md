# Cycle dashboard

Is this cycle on track, who is carrying it, and what needs a decision today.

<!-- screen: cycle-dashboard both -->

## The problem

Answer "will we finish?" at a glance and act on what is stuck.

## Reference

Linear's cycles and dashboards, from general product knowledge: scope against completed work over time, breakdown by person or label, and the issues at risk. The layout here is our own.

## What is in it

| Part | What it does |
| --- | --- |
| Headline numbers | Scope, completed, in progress and projected |
| Burn-up chart | Completed, scope and ideal pace on one axis, with a table view |
| Workload | Per person or label: bar length is the load, split into done, in progress and not started |
| Needs attention | Blocked or stalled issues with one action each |

## Behaviour and states

| Moment | What happens |
| --- | --- |
| Loading | Skeletons in the shape of the page |
| Failed | An alert with Try again |
| Point at the chart, or use the arrow keys | Reads the values for that day |
| Move an issue to next cycle | It leaves the list, with Undo |
| Nothing at risk | The card says so |

## Built from

<!-- uses: cycle-dashboard -->

## Responsive behaviour

Under 44rem the numbers form two columns and the two cards stack.

## Accessibility

- Series are told apart by a legend and end labels, not colour alone.
- The same data is available as a table.
- The chart has a text summary and works from the keyboard.

## Use it

1. Copy `cycle-dashboard.tsx` and `cycle-dashboard.css` from below into one folder, and change the import to your package name.
2. Mount `ToastProvider` once at the app root (see [Installation](/get-started/install)) and remove the default `body` margin. The component and token styles come with the import.
3. Replace:

- `scope`, `done` and `days`: one value per day
- `breakdown`, `risky` and the headline numbers: your queries
- `status`: pass loading or error from your data layer

## Code

<!-- source: cycle-dashboard -->
