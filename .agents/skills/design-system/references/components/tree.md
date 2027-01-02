# Tree

Folders and pages that open in place, with keyboard navigation and optional checkboxes.

<!-- playground: tree -->

## When to use

- File and folder structures
- Page hierarchies and nested navigation

## When not to use

- One section that opens: use Collapsible
- Rows with several columns: use Table

## Examples

### Workspace navigation

`size="sm"` with custom icons and counts.

<!-- example: tree/nav -->

### Files with a current item

The open file is tinted. Counts sit at the far end.

<!-- example: tree/files -->

### Checkboxes

Checking a folder checks its pages. A partly checked folder shows a dash.

<!-- example: tree/export -->

## Import

```tsx
import { Tree } from '../src';
import type { TreeProps, TreeNode } from '../src';
```

## Anatomy

```
ul[role=tree]
└─ li[role=treeitem]: row (chevron, checkbox, icon, label, end)
   └─ ul[role=group]: guide line and child items
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| Tree | `label` | `string`, required | Accessible name |
| Tree | `items` | `TreeNode[]`, required | `{ id, label, children?, icon?, end?, disabled? }` |
| Tree | `expanded` | `string[]` | Controlled open folders |
| Tree | `defaultExpanded` | `string[]` (`[]`) |  |
| Tree | `onExpandedChange` | `(ids) => void` |  |
| Tree | `selected` | `string \| null` | The current item |
| Tree | `defaultSelected` | `string \| null` |  |
| Tree | `onSelectedChange` | `(id) => void` | Leaves only |
| Tree | `checkable` | `boolean` | Adds checkboxes |
| Tree | `checked` | `string[]` | Leaf ids |
| Tree | `defaultChecked` | `string[]` |  |
| Tree | `onCheckedChange` | `(ids) => void` | Leaf ids |
| Tree | `size` | `'sm' \| 'md'` (`'md'`) |  |
| Tree | `hideChevrons` | `boolean` (`false`) | The folder icon shows what is open |
| Tree | `className` | `string` |  |

## Keyboard

| Key | Action |
| --- | --- |
| Up, Down | Previous or next item |
| Right | Opens a folder, then enters it |
| Left | Closes a folder, or goes to the parent |
| Home, End | First or last item |
| Enter | Opens a folder or chooses an item |
| Space | In a checkbox tree, checks the item |
| * | Opens sibling folders |
| Letters | Jumps to a matching name |

## Accessibility

- The whole tree is one Tab stop.
- Each item announces its level, open state and selection or check state.
- Left and Right swap in right-to-left layouts.

## Styling hooks

Classes `ds-tree`, `ds-tree-item`, `ds-tree-row`, `ds-tree-group`.

## Gotchas

- Every `id` must be unique in the tree.
- A node with a `children` array is a folder, even when the array is empty.

## Rules

- `rule/tree-depth`: Beyond three or four levels, give people search as well.
