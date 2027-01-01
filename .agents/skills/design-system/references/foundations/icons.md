# Icons

A small internal set drawn on a 16px grid with a 1.5px `currentColor` stroke. It covers what the components need; it is not a general icon library.

<!-- demo: icons -->

## Included

Check, Minus, Chevron, Close and Alert, defined in `src/utils/icons.tsx`. They are internal and not exported from the package.

## Using your own

Pass an SVG as a child. Use `currentColor`, size it with `--ds-size-icon-md`, and hide decorative icons with `aria-hidden="true"`.

## Rules

- `rule/icon-label`: an icon-only control has an `aria-label`.
- `rule/icon-meaning`: never rely on an icon or colour alone for meaning.
