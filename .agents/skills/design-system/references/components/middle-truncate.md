# Middle truncate

One line cut in the middle, keeping the end.

<!-- playground: middle-truncate -->

## When to use

- File names, IDs, keys and paths where the end matters

## When not to use

- Sentences: wrap or cut at the end

## Examples

### File names

Resize the window: the extension and version stay.

<!-- example: middle-truncate/files -->

## Import

```tsx
import { MiddleTruncate } from '../src';
import type { MiddleTruncateProps } from '../src';
```

## Anatomy

```
span: width holder, visible text, full text (screen readers)
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| MiddleTruncate | `text` | `string`, required |  |
| MiddleTruncate | `tail` | `number` (`8`) | Characters kept at the end |
| MiddleTruncate | `...props` | `span` props |  |

## Keyboard

Not interactive.

## Accessibility

- Screen readers get the whole string; hovering shows it too.

## Styling hooks

Classes `ds-truncate`, `ds-truncate-shown`.

## Gotchas

- The parent must have a width; in a flex row give it `min-width: 0`.

## Rules

- `rule/truncate-access`: If people need the whole value, offer to copy it.
