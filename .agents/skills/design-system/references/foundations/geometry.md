# Geometry

Every size, space and corner is calculated from a token. Use these formulas when a case is new; do not judge by eye.

## Heights

| Height | Token | Used by |
| --- | --- | --- |
| 20 | `size.icon.lg` | A control inside a field, such as a combobox toggle |
| 24 | `size.icon.xl` | A tag inside a 32px field, a timeline or step mark |
| 28 | `size.control.sm` | Dense toolbars and menu bars |
| 32 | `size.control.md` | The default button and field |
| 40 | `size.control.lg` | Primary touch actions, list rows that hold a 32px button |
| 44 | `size.mobile.touch-ios` | The smallest target on a coarse pointer |

## Padding inside a fixed height

Padding is what is left over, split in two:

```
padding = (outer height − child height) / 2 − border width
```

| Container | Sum | Result |
| --- | --- | --- |
| Toolbar, menu bar: 28px buttons | 1 border + 3 padding = 4 around | 36px tall |
| Tag input: 24px tags in a 32px field | 1 border + 3 padding = 4 around | 32px tall |
| File row: 32px button | 1 border + 3 padding = 4 around | 40px tall |

Write it as `calc(var(--ds-space-gap-xs) - var(--ds-border-width-default))`.

## Corners

```
inner radius = outer radius − distance between the two edges (border included)
```

| Outer | Distance | Inner |
| --- | --- | --- |
| 12 (`radius.surface`) | 4 | 8 (`radius.control`) |
| 8 (`radius.control`) | 4 | 4 (`radius.thumb`) |
| 12 | 8 | 4 (`radius.thumb`) |

The inner radius never goes below 4 once the part has a visible corner. One exception: a full-size text field keeps `radius.control` wherever it sits, so every field looks the same.

## Space

| Relationship | Token | px |
| --- | --- | --- |
| Parts of one item: label and field, icon and count | `space.gap.xs` | 4 |
| Neighbouring controls | `space.gap.sm` | 8 |
| Items in a list | `space.gap.md` | 12 |
| Groups: fields, meters | `space.gap.lg` | 16 |

The space between two groups is always larger than the space inside one.

## Icons

| Icon | Token | With |
| --- | --- | --- |
| 12 | `size.icon.sm` | Badges, table sort, chevrons in dense rows |
| 16 | `size.icon.md` | Buttons, fields, menu items, search |
| 20 | `size.icon.lg` | Mobile bars |
| 24 | `size.icon.xl` | Empty or upload areas, rating input |

## Optical alignment

When a control's hit box is larger than its mark, pull the box out so the mark lines up with the text above it: `margin-inline-start: calc((mark − box) / 2)`.

## Touch

Controls drawn smaller than 44px keep their look and gain a larger target: add the `ds-hit` class. Do not enlarge the drawing.

## Checked by code

`npm run check` fails on a literal number where a token exists (`rule/size-token`, `rule/space-token`, `rule/radius-token`, `rule/type-token`). A real exception is explained on the same line: `/* allow: reason */`.

## Rules

- `rule/geometry-calculated`: a size, space or radius comes from a token or a formula on this page.
- `rule/radius-nested`: inner radius = outer radius − distance, with the exception above.
- `rule/selection-neutral`: checkbox, radio, tree check and selected cards use the neutral solid; the primary colour marks switches, progress, the current step and the current row.
