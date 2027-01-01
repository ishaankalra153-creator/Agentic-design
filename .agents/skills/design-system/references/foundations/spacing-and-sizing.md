# Spacing and sizing

A 4px grid: inset pads inside a thing, gap separates things.

<!-- demo: space-play -->

## Scale

The steps behind every padding, margin and gap.

<!-- demo: space-scale -->

## Which step

| Relationship | Token |
| --- | --- |
| Label and its field | `space.gap.xs` |
| Icon and text, buttons in a row | `space.gap.sm` |
| Items in a list or grid | `space.gap.md` |
| Fields in a form | `space.gap.lg` |
| Sections of a page | `space.gap.section` |

## Control heights

Three heights, shared by buttons and fields so they line up.

<!-- demo: sizes -->

## Rules

- `rule/space-tokens`: use spacing tokens for every padding, margin and gap.
- `rule/touch-44`: on coarse pointers every control is at least 44px; the token build does this.
