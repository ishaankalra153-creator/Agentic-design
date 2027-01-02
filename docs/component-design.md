# Component design notes

How each of the ten components added in this round was decided before it was built: the gap it fills, the API it exposes and what was left out on purpose.

## Shared decisions

| Concern | Decision |
| --- | --- |
| Behaviour | Base UI provides roles, focus and keyboard where it has the primitive |
| API shape | Data in as props (`options`, `columns`, `items`); slots only where content is free-form |
| State | Every stateful prop works controlled (`value`) and uncontrolled (`defaultValue`) |
| Sizes | Added only where density really changes; `sm` is 28px, `md` is 32px, `lg` is 40px, touch grows to 44px |
| Variants | Added only for a difference in meaning or job, never for decoration |
| Tokens | Each component has its own file that points at semantic tokens |
| Motion | Press 160ms, overlays 200 to 250ms ease-out, nothing on keyboard-repeated actions |

## Selection and entry

| Component | Gap it fills | Key API | Left out |
| --- | --- | --- | --- |
| Combobox | Select has no search | `options`, `multiple`, `value`, `emptyText` | Async loading and creating new options |
| Number Field | Input has no stepping or formatting | `min`, `max`, `step`, `format`, `size` | Drag to scrub |
| Toggle Group | Segmented Control allows exactly one | `options`, `value[]`, `multiple`, `size` | Labels above the group |

## Data and navigation

| Component | Gap it fills | Key API | Left out |
| --- | --- | --- | --- |
| Table | No way to compare records | `columns`, `rows`, `sort`, `selected`, `loading`, `empty`, `density` | Column resizing, virtual rows |
| Pagination | Long lists | `page`, `pageCount`, `siblings` | Page size control, which is a Select |
| Breadcrumb | Place in a hierarchy | `items`, `maxItems`, `renderLink` | Custom separators |

## Feedback and structure

| Component | Gap it fills | Key API | Left out |
| --- | --- | --- | --- |
| Progress | Long waits had only a spinner | `value`, `tone`, `size`, `format` | Circular form |
| Skeleton | Layout jumped while loading | `shape`, `lines`, `width`, `height` | A shimmer that ignores reduced motion |
| Empty State | Blank areas had no next step | `title`, `description`, `icon`, `actions`, `size` | Illustrations |
| Drawer | Dialog is wrong for side panels | `side`, `size`, `footer`, `open` | Nested drawers |
