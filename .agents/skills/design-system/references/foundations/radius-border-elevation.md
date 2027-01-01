# Radius, borders and elevation

Radius is named by what is rounded: indicator, control, surface, overlay, pill. Elevation is raised, overlay, modal. Layers run base to tooltip.

Surfaces form a ladder: canvas, then surface and overlay above it, with muted for recessed trays. Each shadow is a stack: a half-pixel ring that draws the edge, soft drops for height, and in dark mode a light inset. `control` rests on the page, `raised` lifts, `overlay` floats, `modal` blocks. `solid` gives filled buttons a top highlight, `well` recesses a track, and `knob` rounds a thumb.

## Constraints
- `rule/radius-nested`: an inner radius is not larger than its container's.
- `rule/layer-tokens`: never write a z-index number.
- Controls and cards take their edge from a shadow token, not a solid border. Use borders for dividers inside a surface.
- `rule/shadow-pairs`: never add a border on top of a shadow that already draws the ring.
