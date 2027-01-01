# Badge

A small static label for status or category.

<!-- playground: badge -->

## When to use

- Status of an item, such as Active or Failed
- A short count or category

## When not to use

- Something clickable: use Button
- A message with an action: use Alert

## Examples

### Variants

Five tones. The word carries the meaning; colour supports it.

<!-- example: badge/variants -->

### With a dot

For live status.

<!-- example: badge/dot -->

## Guidelines

| Do | Don't |
| --- | --- |
| Use one or two words | Write a sentence in a badge |
| Use status colours for status only | Colour badges for decoration |

```tsx
// Don't
<Badge variant="success">Green</Badge>

// Do
<Badge variant="success">Published</Badge>
```

## Interaction

| State | What happens |
| --- | --- |
| Static | No hover, focus or press |
| Meaning | The text carries it; colour only reinforces |

## Import

```tsx
import { Badge } from '../src';
import type { BadgeProps } from '../src';
```

## Anatomy

```
span
├─ dot (optional)
└─ text
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| Badge | `variant` | `neutral` \| `primary` \| `success` \| `warning` \| `destructive` (`neutral`) | Tone |
| Badge | `dot` | `boolean` (`false`) | Status dot |
| Badge | `...props` | `span` props |  |
| Badge | `appearance` | `'subtle' \| 'outline' \| 'solid'` (`'subtle'`) | Emphasis |
| Badge | `size` | `'sm' \| 'md'` (`'md'`) | `sm` for dense rows |
| Badge | `icon` | `ReactNode` | Replaces the dot |

## Keyboard

Not interactive: nothing to focus or press.

## Accessibility

- Plain text to assistive technology.
- The dot is decorative, so the text must name the state.

## Styling hooks

Classes `ds-badge`, `ds-badge-dot`. Attribute: `data-variant`.

<!-- tokens: badge -->

## Gotchas

- A badge is not a button. Do not attach `onClick`.
- Keep it to one or two words; it does not wrap.

## Rules

- `rule/badge-text`: The label is meaningful without colour.
- `rule/badge-static`: A badge is never interactive.
