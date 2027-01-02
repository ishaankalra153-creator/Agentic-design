# Refinement pass 4

| Area | Problem | Change |
| --- | --- | --- |
| Search | Four different search looks, including the command palette | One bordered field (`SearchBar`, `SearchTrigger`), used everywhere |
| Inbox detail | Properties came before the subject | One reading column: subject, sender, message, reply, properties, history |
| File selection | Pink rows, cramped list, weak file icons | Neutral selection, 64px rows, outline type icons, real thumbnail for images |
| Checkbox, radio | Primary colour dominated selected sets | Neutral solid fill, system-wide |
| Seat count | A large boxed meter | One quiet line |
| Create issue | Description and attachments felt unfinished | Toolbar divider, drop to attach, clearer file chips and pill states |
| Project overview | Uneven spacing | 40px between sections, 12px under headings |
| Table filtering | Controls wrapped into a stack | View tabs, then search, filter and sort on one row |
| Cycle dashboard | Thin identical progress bars | Stacked workload bars |
| Account | A phone column on desktop | Side column and content on desktop; richer overview |
| Mobile toasts and alerts | Desktop cards stretched across the screen | Centred capsule from the top; touch-sized alert actions; narrow iOS dialog |

Checked in Chromium: 19 patterns in light and dark at 1280px and 375px with axe, no overflow or page errors. Not checked on a physical iPhone or in Safari.
