# Skeleton

A placeholder in the shape of content that has not arrived yet.

<!-- playground: skeleton -->

## When to use

- First load of lists, cards and profiles where the layout is known
- Keeping the page from jumping when data arrives

## When not to use

- Waits under 300ms: show nothing
- A task with measurable length: use Progress
- A button press: use Button `loading`

## Examples

### Shapes

Circle, text and block.

<!-- example: skeleton/basic -->

### Swapping in content

The placeholder holds the same space as what replaces it.

<!-- example: skeleton/swap -->

## Variants and states

| Option | Choose it when |
| --- | --- |
| `shape="text"` (default) | A line or paragraph; set `lines` |
| `shape="circle"` | Avatars |
| `shape="block"` | Images, charts and cards |

## Guidelines

| Do | Don't |
| --- | --- |
| Match the size of the real content | Use one generic block for everything |
| Put `aria-busy` on the loading region | Label each placeholder |
| Replace with an Empty State or error | Leave it pulsing forever |

## Best practices

- Show three to five rows, not a full screen of them.
- Keep static parts such as headings real.

## Interaction

| State | What happens |
| --- | --- |
| Loading | A slow pulse |
| Reduced motion | No pulse |

## Responsive behaviour

Widths are fluid unless set.

## Import

```tsx
import { Skeleton } from '../src';
import type { SkeletonProps } from '../src';
```

## Anatomy

```
span.ds-skeleton (or a stack of them)
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| Skeleton | `shape` | `'text' \| 'block' \| 'circle'` (`'text'`) |  |
| Skeleton | `lines` | `number` (`1`) | Text only |
| Skeleton | `width` | `CSS width` |  |
| Skeleton | `height` | `CSS height` |  |
| Skeleton | `className` | `string` |  |

## Keyboard

| Key | Action |
| --- | --- |
| None | Decorative |

## Accessibility

- Hidden from screen readers.
- The loading region carries `aria-busy`.

## Styling hooks

Classes `ds-skeleton`, `ds-skeleton-lines`. Attribute: `data-shape`.

<!-- tokens: skeleton -->

## Gotchas

- It has no timeout; handle failure yourself.

## Rules

- `rule/skeleton-shape`: a placeholder matches what replaces it.
