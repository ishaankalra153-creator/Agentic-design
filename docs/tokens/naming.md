# Naming

## Philosophy

- A name says **purpose** above tier 1, never appearance. `bg.primary` survives a rebrand; `bg.blue` does not.
- Read general to specific: category, then property, then role, then state.
- Use a **closed vocabulary**. A new word is a design decision, made in `scripts/validate.mjs` and on this page together.
- Segments are lowercase kebab-case.

CSS names are the path joined with `-`, prefixed `--ds-`. Primitives get `--ds-ref-`, so misuse is visible in review.

## Primitive: `category[.family].step`

`color.neutral.100`, `space.4`, `font.size.14`, `duration.200`

- Colour steps run 50 (lightest) to 950.
- `space` steps are multiples of 4px (`space.4` = 16px, `space.1-5` = 6px).
- `size`, `font.size`, `font.line-height` and `duration` are named by their value.

## Semantic colour: `color.{property}.{role}.{modifier}`

Always four segments.

| Segment | Allowed |
| --- | --- |
| property | `bg`, `fg`, `border` |
| role | `canvas`, `surface`, `overlay`, `muted`, `disabled`, `scrim`, `neutral`, `focus`, `primary`, `secondary`, `destructive`, `success`, `warning`, `info` |
| modifier | `rest`, `hover`, `active`, `subtle`, `muted`, `strong`, `disabled`, `on`, `text` |

- `rest` is the default. It is always written, because in DTCG a name cannot be both a token and a group.
- `fg.{role}.on` is text on that role's solid fill. `fg.{role}.text` is coloured text on the canvas or the subtle fill.
- `muted` as a role is a quiet surface (`bg.muted.rest`); as a modifier it is quiet text (`fg.neutral.muted`).

**Why `bg` / `fg` / `border`:** they map directly to CSS properties. **Why `destructive`, not `error` or `danger`:** it names the action; invalid fields use it through `input.border.invalid`.

## Other semantic tokens

`category.group.scale`: `space.inset.md`, `size.control.sm`, `radius.surface`, `layer.modal`, `motion.duration.enter`, `typography.heading-lg`.

Sizes are `sm`, `md`, `lg` (plus `xs`, `xl` for spacing). Typography and radius are named by use.

## Component: `component[.variant|part].property[.state|size]`

`button.primary.bg.hover`, `button.height.sm`, `dialog.backdrop.bg.rest`, `card.padding`

- **property:** `bg`, `fg`, `border`, `border-width`, `radius`, `height`, `width`, `padding`, `padding-x`, `padding-y`, `gap`, `shadow`, `layer`, `duration`, `easing`
- **state:** `rest`, `hover`, `active`, `focus`, `disabled`, `invalid`, `checked`, `selected`, `highlighted`
- Colour properties always end in a state.
- Every variant and part is declared in the file's `$extensions.ds`.
- A component name may not equal a category name (`color`, `size`, `shadow` and so on).

## Avoiding collisions and sprawl

The validator rejects duplicate paths, and different paths that flatten to the same CSS name.

Before adding a token, stop at the first yes:

1. Does an existing semantic token mean this? Use it.
2. Is this one component's choice? Add a component token pointing to an existing semantic token.
3. Do two or more components need a new meaning? Add a semantic token.
4. Is the raw value missing? Add a primitive, then do step 2 or 3.

Do not create component tokens for states a component does not have, or a semantic token that differs from another only in name.
