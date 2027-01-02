# Foundations

Exact values are in the [reference](reference.md).

| Foundation | Scale | Guidance |
| --- | --- | --- |
| Colour | neutral, pink, blue, red, green, amber, plus five categorical hues (violet, sky, teal, plum, crimson); 50 to 950 | Use semantic roles only |
| Typeface | Geist; Geist Mono for code | `font.family.sans`, `font.family.mono` |
| Type styles | display 48, heading-lg 32, heading-md 24, title 18, body-lg 16, body 14, label 14, caption 12, code 13 | Use a whole style, not loose sizes |
| Weight | 400, 500, 600, 700 | 500 for labels, 600 for headings |
| Spacing | 4px base, 0 to 96 | `inset` for padding, `gap` between items |
| Sizing | controls 32 / 36 / 44; icons 12 / 16 / 20; containers 480 / 720 / 1200 | Prefer `lg` controls for touch |
| Radius | control 6, surface 8, overlay 12, pill | Named by what is rounded |
| Border | 1 default, 2 focus | |
| Elevation | raised, overlay, modal | Stronger shadows in dark |
| Layers | base 0, sticky 10, dropdown 20, overlay 30, modal 40, toast 50, tooltip 60 | Never invent a z-index |
| Opacity | 0, 50, 100 | Disabled colour tokens are preferred over fading |
| Motion | press 160, fast 120, enter 200, exit 160, overlay 250 ms | Ease-out in and out; exits faster; reduced motion honoured |
| Breakpoints | 640, 768, 1024, 1280, 1536 | See below |

Motion curves and timing ranges draw on the guidance in [emilkowalski/skills](https://github.com/emilkowalski/skills).

## Responsive values

CSS variables do not work inside `@media` conditions. Treat `breakpoint.*` as the source and copy the value into the query or your framework's config:

```css
@media (min-width: 768px) { /* breakpoint.md */ }
```
