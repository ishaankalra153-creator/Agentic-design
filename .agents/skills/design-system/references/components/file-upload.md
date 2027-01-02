# File Upload

A drop zone with a real file input, a list of chosen files and clear limits.

## When to use

- Attaching documents and images
- Anywhere dragging from the desktop is natural

## When not to use

- One avatar or logo: a Button that opens the picker is enough

## Examples

<!-- example: file-upload/basic -->

## Import

```tsx
import { FileUpload } from '../src';
import type { FileUploadProps } from '../src';
```

## Anatomy

```
FileUpload
├─ label (drop zone) → input
├─ error
└─ file list
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| File Upload | `label` | `string` **required** |  |
| File Upload | `description` | `string` |  |
| File Upload | `accept` | `string` |  |
| File Upload | `multiple` | `boolean` |  |
| File Upload | `maxSize` | `number` (bytes) |  |
| File Upload | `onFilesChange` | `(files: File[]) => void` |  |
| File Upload | `disabled` | `boolean` |  |
| File Upload | `className` | `string` |  |

## Keyboard

| Key | Action |
| --- | --- |
| Tab | Focuses the file input |
| Space or Enter | Opens the file picker |

## Accessibility

- The whole zone is the label of a real file input.
- Errors are announced as alerts.

## Styling hooks

Classes `ds-file-upload`, `ds-file-upload-zone`, `ds-file-upload-list`. Attribute `data-over`.

## Gotchas

- `accept` is a hint to the picker, not validation. Check type and size on the server.

## Rules

- `rule/upload-limits-first`: state types and size before the person picks a file.
