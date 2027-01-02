# Audit: references and pattern rework

## What was inspected

| Reference | How | Limits |
| --- | --- | --- |
| Airbnb | Live mobile site at 375px: home, search sheet, date step, results, filters, listing | Signed out, so wishlists, inbox and booking were not seen |
| Airbnb, signed in | The desktop home page, view only | Applied to Explore: denser photo grid, title then muted place and price with rating. Wishlists, inbox, trips and booking were not seen |
| Mintlify | Live site in dark: surfaces, text, strokes, type scale, table, switch, toast | Public pages only |
| Linear | Signed in, in the owner's browser, view only: the Inbox screen (desktop, dark) | Applied to Inbox: sidebar on the canvas with the work in an inset bordered panel, two-line rows with the time at the end of the preview line, a plain "No notification selected" empty state. Issues, issue detail, Projects and the command menu were not seen, so choices there rest on earlier study and general product knowledge |

## Findings carried into the system

| Finding | Source | Change |
| --- | --- | --- |
| Few sizes, clear weight steps, bold is 500 | Mintlify, Airbnb | Added label-sm and meta; headings step down on phones |
| Neutral dark ladder, hairline strokes | Mintlify | Untinted gray ramp; tinted status fills |
| Table on a tray, quiet 32px header, 44px rows | Mintlify | Table rebuilt |
| Sticky action where the choice happens | Airbnb | Floating bulk bar; bottom bar on phones |
| Recognise a collection by its pictures | Airbnb wishlists | Cover cards for saved lists |

## Problems found in our patterns

| Sev | Where | Problem | Fix |
| --- | --- | --- | --- |
| 1 | File selection | Selected rows painted solid blue, text unreadable | Light primary tint and edge |
| 1 | File selection | Shift-click on a checkbox did not select a range | Read Shift from the click |
| 1 | Dark mode | Component shadows kept their light values | Token build prefers the theme value |
| 2 | Command menu | The pattern drew its own palette, unlike the Command component | Uses Command, which gained `context` |
| 2 | Invite | Addresses typed into one box, checked only on send | One chip per address, checked as added |
| 2 | Dashboard | Four separate cards for four numbers | One divided strip |

## Known limits

- Resting field borders are below 3:1 contrast. `border.neutral.strong` meets it if that is required.
- Issue tracker: some controls have a spoken name that does not start with their visible text.
- Photos are drawn placeholders.
