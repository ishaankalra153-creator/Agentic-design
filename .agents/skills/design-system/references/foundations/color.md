# Colour

OKLCH ramps (neutral, blue, red, green, amber) mapped to semantic roles for light and dark.

## When to use
- Use `--ds-color-{bg|fg|border}-{role}-{modifier}` for every colour.
- `success`, `warning`, `info` and `destructive` carry status meaning only.

## When not to use
- Never use `--ds-ref-color-*` or a literal colour in component code.
- Never rely on colour alone to say something.

## Constraints
- `rule/color-pairs`: put `fg.{role}.on` only on that role's solid background.
- `rule/color-contrast`: add new text and background pairs to the validator.
