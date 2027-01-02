# Audit: Discover and book

Six patterns, walked step by step at 1200px and 390px in Chromium before any change. Severity: **1** breaks the task or misleads, **2** causes friction, **3** polish.

## Experience

| # | Sev | Where | Problem | Cause | Fix |
| --- | --- | --- | --- | --- | --- |
| 1 | 1 | Pattern page | Changing Both / Desktop / Phone reloads the app and loses what you did; the page jumps in height | Frames are re-created on each switch | Keep frames mounted, fixed stage height, default Desktop |
| 2 | 2 | Pattern page | Default "Both" view is about 30% size and unreadable | Both frames share one scale | Default to Desktop |
| 3 | 1 | Listing, Confirm and pay | Same stay and nights: €700 on one, €710 on the other | City tax missing on the listing; different default dates | One price rule, same dates, carried across |
| 4 | 1 | Listing to checkout | "Reserve" opens a second booking form that ends in "Request sent", unrelated to Confirm and pay | Two booking models | Reserve goes to Confirm and pay with the chosen dates |
| 5 | 1 | All date fields | Day, month and year wheels: no weekdays, no range, two round trips | Single-date wheel picker used for stays | Range calendar, minimum two nights |
| 6 | 1 | Explore | Typing "po" lists every place ("Portugal") | Match runs over the whole string | Match the town, from the start of a word |
| 7 | 1 | Explore | "8 stays" heading above "No trips booked yet" | Heading not tied to the tab | Tabs go to their own screens |
| 8 | 2 | Explore | "Trips" in the header does nothing; tabs show developer text | Stubs | Link the patterns into one product |
| 9 | 2 | Explore | Skeleton flashes 450ms on every category press | Fake delay on local filtering | Skeleton on first load only |
| 10 | 2 | Explore | "Cancel" stays beside the field after choosing; list is wider than the field it hangs from | Search bar keeps Cancel while it has text; list anchored to the header | Cancel only while searching; anchor to the field |
| 11 | 2 | Checkout | A host message is required but not marked so | Validation | Make it optional |
| 12 | 2 | Checkout | Declined message appears far from the payment choice | Placed at the top | Put it at the choice and focus it |
| 13 | 2 | Search and results | "€528 for 5 nights" with no dates chosen | Fixed total | Nightly price until dates exist |
| 14 | 2 | Trips | Trip in 21 days listed above tomorrow's; cancelling leaves you on Upcoming | No sort; tab not changed | Soonest first; show Cancelled |
| 15 | 2 | Trips | Rating is five text toggles "1 ★" | No rating control | A star control |

## Visual, spacing and shape

| # | Sev | Problem | Cause | Fix |
| --- | --- | --- | --- | --- |
| 17 | 1 | Success ticks are invisible | Dark green ink on solid green, drawn separately in each pattern | One success state in EmptyState |
| 18 | 2 | Cards 8px, grouped lists and photos 16px, side by side | `radius.surface` and list/photo radii disagree | Surfaces all 12px |
| 19 | 2 | Buttons 6px beside pill chips, round and square icon buttons | No shape rule; patterns hand-build buttons | Controls 8px, nested items 6px, pills only for chips and buttons on photos |
| 20 | 2 | Three different +/- steppers and two heart buttons (one is a text glyph) | Hand-built per pattern | Counter component; Button `round` |
| 21 | 2 | Amenity and category choices look unrelated; selected category is a faint grey | Custom chips next to a segmented-looking group | ToggleGroup `chips` |
| 22 | 3 | Close button sits lower than the title in dialogs and drawers | Header aligned to top | Centre the row |
| 23 | 3 | Confirmation code card stacks instead of one row | Card's column direction wins | Set the row |
| 24 | 3 | Search field off centre on desktop | Flex with unequal sides | Three-column header |

## Touch

| # | Sev | Problem | Fix |
| --- | --- | --- | --- |
| 25 | 2 | Switch 28×18, radio rows 20px on phones | Larger on coarse pointers |
| 26 | 3 | Large button 40px, accordion rows 40px | 48px and 44px on coarse pointers |

## Copy

| # | Problem | Fix |
| --- | --- | --- |
| 27 | "1 stays" | Plural rule |
| 28 | "stays" and "homes"; "Saved" and "Wishlists" | "stays" and "Saved" |
| 29 | "Connect this tab to your own screen", "Connect to your calendar export", "Use this one to see a declined payment" | Real actions and real card details |
| 30 | "23 to 28 Jan" and "23 Jan to 28 Jan"; "Total (EUR)" and "Total" | "23–28 Jan", "Total" |

## Performance

| # | Problem | Fix |
| --- | --- | --- |
| 31 | Photo strip re-renders the whole result list on every scroll event | Update only when the photo changes |
| 9 | Artificial delay on filtering | As above |

## Shape rule adopted

| Element | Radius |
| --- | --- |
| Controls: buttons, fields, switcher tracks | 8px (`radius.control`) |
| Items inside a control: switcher thumb, menu row, thumbnail | 6px (`radius.indicator`) |
| Surfaces: cards, grouped lists, photos | 12px (`radius.surface`) |
| Overlays: dialogs, drawers, sheets | 16px (`radius.overlay`) |
| Chips and buttons floating on photos | Pill |
