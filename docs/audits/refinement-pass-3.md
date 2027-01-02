# Audit: third refinement pass

Each screen was opened in Chromium at desktop and phone width, changed, and opened again.

## Shared

| Problem | Fix |
| --- | --- |
| Primary button showed a grey edge | Dark ring removed from the shadow, softer sheen, flat pressed state |
| Pages built their own chips and switchers | New FilterChip component; SegmentedControl for saved views |
| Flat colour blocks stood in for photos | Original SVG scenes in `site/examples/patterns/shared/scenes.tsx` |
| Bottom navigation sat like a toolbar | Floating TabBar with filled active icons |
| Avatars differed between screens | Tinted Avatar everywhere |

## Screens

| Screen | Fix |
| --- | --- |
| Explore, Listing | Scene imagery and hover, new review layout, clearer reservation card |
| Booking, Trips, Saved | Confirmation illustration, realistic trips with status and grouped detail |
| Search filters | Quick chips, removable applied chips, clearer type and amenity choices |
| Inbox | Grouped by day, type badges, properties and activity |
| Files, Members | List view as a grouped table; one-segment-per-seat meter |
| Issue tracker, Create issue | One primary action in the header, large description field |
| Command menu | Page redesigned; the shortcut now reaches the demo inside the docs frame |
| Project overview | Redesigned around a summary strip and tabs |
| Requests, Cycle | Counts and sections in the filter popover; paired cards share a height |
| First run | Template list with what each one sets up |

## Limits

- The images are illustrations, not photographs.
- Checked with Chromium only; no physical iOS or Android device.
