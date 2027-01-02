# Choosing a component

Find the job, then take the component. If two fit, the note says which wins.

## Actions

| Job | Use | Not |
| --- | --- | --- |
| Start one action | Button | Link |
| Go somewhere | Link | Button |
| Several related actions joined | Button Group | Toggle Group, which keeps state |
| Actions behind one trigger | Menu | Select, which holds a value |
| A desktop editor's command menus | Menubar | Tabs |
| Frequent tools, always visible | Toolbar | Menubar |
| Search every action by name | Command | Menu |
| The one main action on a mobile screen | FAB | Button |
| Actions for one mobile item | Action Sheet | Menu |

## Entering data

| Job | Use | Not |
| --- | --- | --- |
| One line of text | Input | Textarea |
| Several lines | Textarea | Input |
| A number with steps | Number Field | Slider |
| A position in a range | Slider | Number Field |
| A few short free values | Tag Input | Combobox |
| One-time code | OTP Input | Input |
| Files | File Upload | Input |
| A score | Rating | Slider |
| A colour | Color Picker | Input |
| A date range on desktop | Date Range Picker | two inputs |
| A date or time on mobile | Date Picker, Time Picker | Date Range Picker |
| Search a list | Search Bar | Input |

## Choosing

| Choices | Takes effect | Use |
| --- | --- | --- |
| On or off | at once | Switch |
| Include or exclude | on submit | Checkbox |
| One of 2 to 5 | on submit | Radio Group |
| One of 2 to 4 views | at once | Segmented Control |
| One of 5 or more | on submit | Select |
| One or many from a long list | on submit | Combobox |
| Any of a few, shown as buttons | at once | Toggle Group |
| Filters over results | at once | Filter Chip |

## Overlays

| Job | Use | Not |
| --- | --- | --- |
| Decide before going on | Alert Dialog | Dialog |
| A short task in the middle | Dialog | Drawer |
| A task beside the page | Drawer | Dialog |
| The same on mobile | Bottom Sheet | Drawer |
| Controls tied to a trigger | Popover | Hover Card |
| Preview of a link | Hover Card | Popover |
| Name an icon button | Tooltip | Popover |

## Feedback

| Job | Use | Not |
| --- | --- | --- |
| A result that needs no action | Toast (desktop), Snackbar (mobile) | Alert |
| A condition that stays on the page | Alert | Toast |
| A task under way with a known share | Progress | Meter |
| A level within limits | Meter | Progress |
| A short unknown wait | Spinner | Skeleton |
| Content loading in a known shape | Skeleton | Spinner |
| Nothing to show yet | Empty State | Alert |

## Showing data

| Job | Use | Not |
| --- | --- | --- |
| Compare rows across columns | Table | List |
| Rows on mobile | List | Table |
| Labelled facts about one thing | Description List | Table |
| A headline number | Stat | Card with loose text |
| Events in time order | Timeline | Steps |
| A task the person moves through | Steps | Timeline |
| A trend | Chart | Stat |
| Nested items | Tree | Accordion |
| Sections that open | Accordion (many), Collapsible (one) | Tabs |
| A related block | Card | a bare div |

## Small parts

| Job | Use |
| --- | --- |
| A status or category label | Badge |
| A person or team | Avatar |
| A picture with caption or zoom | Image View |
| Code to read or copy | Code Block |
| A keyboard shortcut | Kbd |
| A line between groups | Divider |
| A long file name on one line | Middle Truncate |
| A fixed-size region that scrolls | Scroll Area |
| A spinning column of values on mobile | Wheel Picker |

## Moving around

| Job | Use |
| --- | --- |
| Sibling panels in place | Tabs |
| Where this page sits | Breadcrumb |
| A long list in pages | Pagination |
| Mobile app destinations | Tab Bar |
| Mobile screen title and actions | Top Bar |

## When nothing fits

Compose existing components first. Add a new one only when behaviour is missing, and follow [extending](extending.md).
