# Library-wide audit and agent readiness

Method: every component page at 1280px and 375px touch, light and dark; screenshots of every example; measured control heights, icon sizes, corner nesting and literal values in CSS; axe (serious and critical) and horizontal overflow.

## Fixed

| Area | Finding | Fix |
| --- | --- | --- |
| Touch | Badge remove, combobox toggle, table sort and expand, tag remove and step headers were under 44px | One shared target rule (`ds-hit`) |
| Tag Input | 38px tall beside 32px fields; tag corners did not nest | 32px, 24px tags, radius 4 |
| Menu | Item radius 6 inside a 12 popup with 4 padding | Radius 8 |
| Menubar, Toolbar | 38px tall, doubled edge on Toolbar | 36px with concentric corners, one border |
| Date range, Color picker | Inner corners larger than their container allows | Radius 4 |
| Filter Chip | Example chips ran over the card edge | Padded body |
| Tree | Checkboxes were pink and nearly invisible unchecked in dark | Same as Checkbox |
| Checkbox, Radio and Card selected | Pink containers around neutral marks | Neutral outline |
| Badge | Two icon rules, the second overriding the size token | 12px |
| Search | 12px icon beside 14px to 16px text | 16px |
| Rating | 36px targets, stars indented from their label | 32px (44 touch), optically aligned |
| File Upload | Rows 34px with corners that did not nest | 40px, radius 4 |
| Meter | Own track height and gaps | Matches Progress, 16px between meters |
| OTP Input | 8-character example overflowed a 375px screen | Fits |
| Sizes | Literal values where tokens exist | Tokens, and a check that keeps them |

## Known and left

- axe reports `label-content-name-mismatch` on Tree items: the name is the row's own text, while the item also contains its children.
- Tested in Chromium only. Not tried on a physical iPhone or in Safari.
