# Code Block

Shows code with copy, wrap, line marks and expand.

<!-- playground: code-block -->

## When to use

- Install commands, snippets and diffs

## When not to use

- A single identifier in a sentence: use inline `code`

## Examples

### Marked lines

Added, removed and highlighted lines carry a tint and an edge bar. Copy skips removed lines.

<!-- example: code-block/marks -->

### Long files

Collapse to a few lines with an expand control.

<!-- example: code-block/collapsed -->

## Import

```tsx
import { CodeBlock } from '../src';
import type { CodeBlockProps } from '../src';
```

## Anatomy

```
figure
├─ header: title, wrap, copy
├─ pre
└─ expand (optional)
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| CodeBlock | `code` | `string`, required |  |
| CodeBlock | `title` | `string` | File name |
| CodeBlock | `lineNumbers` | `boolean` |  |
| CodeBlock | `marks` | `{ added, removed, highlighted }` | Line numbers from 1 |
| CodeBlock | `collapsedLines` | `number` |  |
| CodeBlock | `...props` | `figure` props |  |

## Keyboard

| Key | Action |
| --- | --- |
| Tab | Reaches wrap, copy and the code |
| Arrows | Scroll the focused code |

## Accessibility

- The code area is focusable so it can be scrolled from the keyboard.
- "Copied" is announced.

## Styling hooks

Classes `ds-code`, `ds-code-line`. Attribute: `data-mark`.

## Gotchas

- There is no syntax highlighting; pass plain text.

## Rules

- `rule/code-copy`: What is copied must run.
