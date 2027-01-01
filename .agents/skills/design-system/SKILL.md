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
- [button](references/components/button.md): Starts an action.
- [card](references/components/card.md): A container for one subject and its actions.
- [checkbox](references/components/checkbox.md): Selects zero or more options, or confirms a statement.
- [dialog](references/components/dialog.md): A modal task or decision. A bottom sheet on narrow screens.
- [input](references/components/input.md): A single-line text field with its label, help and error.
- [menu](references/components/menu.md): A list of actions opened from a trigger.
- [select](references/components/select.md): Picks one value from a list.
- [switch](references/components/switch.md): Turns a setting on or off, effective immediately.
- [tabs](references/components/tabs.md): Switches between related views in the same place.
- [toast](references/components/toast.md): A short message that does not interrupt.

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
