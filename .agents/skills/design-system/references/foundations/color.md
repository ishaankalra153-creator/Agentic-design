# Color

Every colour is a token with one job: pick the surface first, then the text that sits on it.

<!-- demo: colour-play -->

## Surfaces

Surfaces stack from the canvas upward. Muted recedes; surface and overlay come forward.

<!-- demo: colour-surfaces -->

## Text

Default for content, muted for support. The `on` colours belong to their own solid fill.

<!-- demo: colour-text -->

## Lines

Dividers are quiet. Control edges and the focus ring reach 3:1.

<!-- demo: colour-lines -->

## Actions and status

Ink fills the primary button. Blue marks focus, links and selection. Green, amber and red carry meaning only.

<!-- demo: colour-status -->

## Ramps

OKLCH primitives behind the roles. Components never use these directly.

<!-- demo: colour-ramps -->

## Rules

- Use `--ds-color-{bg|fg|border}-{role}-{modifier}` for every colour.
- `rule/color-pairs`: put `fg.{role}.on` only on that role's solid background.
- `rule/color-contrast`: add new text and background pairs to the validator.
- Never use `--ds-ref-color-*` or a literal colour in component code.
- Never rely on colour alone to say something.
