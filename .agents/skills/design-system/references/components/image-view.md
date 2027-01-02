# Image view

A picture with reserved space, caption, loading and error states and optional zoom.

<!-- playground: image-view -->

## When to use

- Screenshots and diagrams in content
- Photos people may want to see larger

## When not to use

- Icons and avatars: use their own components

## Examples

### Listing gallery

`ImageGallery layout="mosaic"` with a lightbox. Arrow keys move between pictures.

<!-- example: image-view/gallery -->

### Picture with thumbnails

`ImageGallery layout="strip"`.

<!-- example: image-view/product -->

### Covers, uploads and failures

Overlays and actions on a cover, a grid of uploads and a file that did not load.

<!-- example: image-view/states -->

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
| ImageView | `overlay` | `ReactNode` | Labels over the top start corner |
| ImageView | `actions` | `ReactNode` | Buttons over the bottom end corner |
| ImageView | `className` | `string` |  |
| ImageGallery | `label` | `string`, required | Names the set |
| ImageGallery | `images` | `{ src, alt, caption? }[]`, required |  |
| ImageGallery | `layout` | `'grid' \| 'mosaic' \| 'strip'` (`'grid'`) |  |
| ImageGallery | `className` | `string` |  |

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
