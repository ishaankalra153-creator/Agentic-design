# Image view

A picture with reserved space, caption, loading and error states and optional zoom.

<!-- playground: image-view -->

## When to use

- Screenshots and diagrams in content
- Photos people may want to see larger

## When not to use

- Icons and avatars: use their own components

## Examples

### Framed, captioned, zoomable

The second image fails on purpose, to show the fallback.

<!-- example: image-view/zoom -->

## Import

```tsx
import { ImageView } from '../src';
import type { ImageViewProps } from '../src';
```

## Anatomy

```
figure
├─ box: img (or fallback), zoom button
└─ figcaption
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| ImageView | `src` | `string`, required |  |
| ImageView | `alt` | `string`, required | `""` if decorative |
| ImageView | `caption` | `ReactNode` |  |
| ImageView | `ratio` | `number` (`16 / 9`) | Width over height |
| ImageView | `fit` | `'cover' \| 'contain'` | Default `cover` |
| ImageView | `framed` | `boolean` | Tinted mat |
| ImageView | `zoom` | `boolean` | Full-screen view |
| ImageView | `className` | `string` |  |

## Keyboard

| Key | Action |
| --- | --- |
| Enter, Space | Opens the large view |
| Escape | Closes it |

## Accessibility

- The zoom button is named after the picture; focus returns to it on close.

## Styling hooks

Classes `ds-image`, `ds-image-box`, `ds-image-full`.

## Gotchas

- Set `ratio` to the real shape, or `cover` will crop.

## Rules

- `rule/image-alt`: Describe what the picture shows, not that it is a picture.
