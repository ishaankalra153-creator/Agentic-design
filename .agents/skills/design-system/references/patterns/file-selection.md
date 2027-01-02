# File selection and bulk actions

Pick one, a range or everything, then act on the set.

<!-- screen: file-selection both -->

## The problem

Acting on files one at a time does not scale, and selection must be obvious and easy to leave.

## Design decisions

| Choice | Why |
| --- | --- |
| Selection bar says how much | Count and size before downloading or deleting |
| Shift for ranges | Matches what desktop users already know |
| A separate mode on touch | Tapping can still open files until you choose to select |
| Confirm on phone, Undo everywhere | A thumb slips more easily than a mouse |

## Desktop and phone

| Part | Desktop | Phone |
| --- | --- | --- |
| Selecting | Checkbox, Shift, ⌘A, Escape | Select button or long press |
| Actions | Bar above the files | Bar pinned to the bottom |
| Layout | Grid, or a table grouped by age | Edge-to-edge list grouped by age |
| Selected | Neutral fill and a neutral checkbox | Neutral fill and a round mark beside the icon |

## Behaviour and states

| Moment | What happens |
| --- | --- |
| Nothing selected | Bulk buttons are hidden or disabled |
| Some selected | Header checkbox shows a dash |
| Move | Choose a folder, then confirm |
| All gone | Empty state with a way back |

## Built from

<!-- uses: file-selection -->

## Accessibility

- Every checkbox names its file.
- The bar is a toolbar.
- Long press has a visible Select button as an equal.

## Reference

Selection conventions from desktop file managers, Linear's multi-select and the iOS Photos Select mode, from general product knowledge.

## Use it

1. Copy `file-selection.tsx` and `file-selection.css` from below into one folder, and change the import to your package name.
2. Mount `ToastProvider` once at the app root (see [Installation](/get-started/install)) and remove the default `body` margin. The component and token styles come with the import.
3. Replace:

- `initial`: your files
- `act`: your move and delete calls
- `download`: your export

## Code

<!-- source: file-selection -->
