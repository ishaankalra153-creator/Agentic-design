---
name: design-system
description: Use whenever building or reviewing UI with this design system - choosing or using a component, styling, adding tokens, or checking accessibility, motion or responsive behaviour.
---

# Design system skill

1. Pick the mode: **Implement** (write UI), **Review** (report only, change nothing), **Extend** (add tokens or components).
2. Load only the references the task touches.
3. Use existing components and tokens. Do not re-create one.
4. Finish with `npm run check`.

## Components
- [accordion](references/components/accordion.md): Stacked headings that show and hide their content.
- [alert](references/components/alert.md): A message that stays on the page next to what it is about.
- [avatar](references/components/avatar.md): A picture of a person or team, with initials when there is no picture.
- [badge](references/components/badge.md): A small label for the status or category of one thing.
- [button](references/components/button.md): Starts an action.
- [card](references/components/card.md): A container for one subject and its actions.
- [checkbox](references/components/checkbox.md): Selects zero or more options, or confirms a statement.
- [dialog](references/components/dialog.md): A modal task or decision. A bottom sheet on narrow screens.
- [input](references/components/input.md): A single-line text field with its label, help and error.
- [menu](references/components/menu.md): A list of actions opened from a trigger.
- [popover](references/components/popover.md): A small panel anchored to a control, for a quick task that keeps the page in view.
- [radio-group](references/components/radio-group.md): One choice from a short list where every option stays visible.
- [segmented-control](references/components/segmented-control.md): A compact set of exclusive choices with a thumb that slides to the selected one.
- [select](references/components/select.md): Picks one value from a list.
- [slider](references/components/slider.md): Picks a number from a range by dragging or with the arrow keys.
- [switch](references/components/switch.md): Turns a setting on or off, effective immediately.
- [tabs](references/components/tabs.md): Switches between related views in the same place.
- [textarea](references/components/textarea.md): A multi-line text field with a label, help and error.
- [toast](references/components/toast.md): A short message that does not interrupt.
- [tooltip](references/components/tooltip.md): A short hint that appears when a control is hovered or focused.

## Foundations
- [color](references/foundations/color.md)
- [icons](references/foundations/icons.md)
- [interaction](references/foundations/interaction.md)
- [focus](references/foundations/focus.md)
- [layout](references/foundations/layout.md)
- [motion](references/foundations/motion.md)
- [radius-border-elevation](references/foundations/radius-border-elevation.md)
- [spacing-and-sizing](references/foundations/spacing-and-sizing.md)
- [typography](references/foundations/typography.md)

## Patterns
- [accessibility](references/patterns/accessibility.md)
- [feedback](references/patterns/feedback.md)
- [forms](references/patterns/forms.md)
- [overlays](references/patterns/overlays.md)

## Tokens
Read [naming](../../../docs/tokens/naming.md) and [extending](../../../docs/tokens/extending.md). Token categories are covered by the foundation files above.

## Extending
- A new component needs: folder in `src/components`, token file, reference file here, examples in `site/examples/<name>`, a playground in `site/playgrounds.tsx`, entry in `site/pages.json`.
- If no rule covers a case, say so and propose one. Do not turn a single example into a rule without a person agreeing.
