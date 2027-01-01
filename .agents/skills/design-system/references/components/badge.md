# Badge

A small label for the status or category of one thing.

<!-- playground: badge -->

## Examples

### Variants

Five tones. The word carries the meaning; colour supports it.

<!-- example: badge/variants -->

### With a dot

For live status.

<!-- example: badge/dot -->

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

## Patterns

Say the state, not the colour.

```tsx
// Don't
<Badge variant="success">Green</Badge>

// Do
<Badge variant="success">Published</Badge>
```

## When to use

- Status in a table row or card header

## When not to use

- Actions: use Button
- Messages that need a sentence: use Alert

## Rules

- `rule/badge-text`: The label is meaningful without colour.
- `rule/badge-static`: A badge is never interactive.
