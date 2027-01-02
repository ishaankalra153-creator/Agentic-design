# Color

Every colour is a token with one job: pick the surface first, then the text that sits on it. The screen below is built only from semantic tokens. Switch the theme, or show which token paints each area. The full architecture is on [Design tokens](tokens.md).

<!-- demo: colour-play -->

## Surfaces

Surfaces stack from the canvas upward. Muted recedes; surface and overlay come forward.

<!-- demo: colour-surfaces -->

Dark mode uses a neutral gray ladder (canvas, surface, overlay), with pink kept for actions and selection, and low, tinted fills for status.

## Text

Default for content, muted for support. The `on` colours belong to their own solid fill.

<!-- demo: colour-text -->

## Lines

Dividers and resting field edges are quiet. The focus ring, and the strong edge used for unchecked controls, reach 3:1. If you must meet WCAG 1.4.11 for field boundaries, point the input border token at `border.neutral.strong`.

<!-- demo: colour-lines -->

## Actions and status

Pink is the brand: the primary button, focus, links and selection. Blue means information; green, amber and red carry meaning only.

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
