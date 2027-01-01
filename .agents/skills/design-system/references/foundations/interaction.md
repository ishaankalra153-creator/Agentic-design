# Hover and cursor

Hover confirms that something is interactive. It never reveals the only way to do something.

<!-- demo: states -->

## Hover

Hover styles sit inside `@media (hover: hover)`, so touch screens do not keep a stuck hover. The style lint enforces this.

## Cursor

| State | Cursor |
| --- | --- |
| Clickable control | `pointer` |
| Disabled | `not-allowed` |
| Loading button | `progress` |

## Touch targets

With a coarse pointer, small and medium controls grow to 44px.

## Rules

- `rule/motion-hover`: hover styles sit inside `@media (hover: hover)`.
- `rule/hover-no-reveal`: do not hide actions until hover.
