# Overlays

An overlay borrows attention, so use the lightest one that does the job.

## The four overlays

Open each one and compare how much of the page it takes over.

<!-- example: patterns/overlays -->

## Which one

| Need | Use | Blocks the page | Opens on |
| --- | --- | --- | --- |
| Name a control | Tooltip | No | Hover or focus |
| A glance of extra detail | Popover | No | Click |
| Run an action | Menu | No | Click |
| Pick a form value | Select | No | Click |
| Decide, or finish a short task | Dialog | Yes | Click |
| Report what happened | Toast | No | Your code |

## Behaviour

| Concern | Rule |
| --- | --- |
| Origin | Popover, Menu, Select and Tooltip grow from their trigger; Dialog from the centre |
| Duration | Tooltip 125ms, Popover and Menu 200ms, Dialog 250ms; exits are faster |
| Keyboard | Opening from the keyboard does not animate |
| Dismiss | Escape always closes the top layer only |
| Focus | Moves in on open and returns to the trigger on close |
| Small screens | Dialog becomes a bottom sheet; anchored popups flip to stay visible |

## Content

| Do | Don't |
| --- | --- |
| Title a confirmation with the action | Ask “Are you sure?” |
| Put the safe choice first and the action last | Style both buttons the same |
| Keep a Popover to one topic | Rebuild a page inside a Dialog |

## Rules

- `rule/overlay-one`: one modal layer at a time.
- `rule/layer-tokens`: never write a z-index number.
- Never hide information needed to finish a task in a Tooltip.
