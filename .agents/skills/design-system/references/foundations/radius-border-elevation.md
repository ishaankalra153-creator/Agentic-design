# Radius, borders and elevation

Radius is named by what is rounded: indicator, control, surface, overlay, pill. Elevation is raised, overlay, modal. Layers run base to tooltip.

## Constraints
- `rule/radius-nested`: an inner radius is not larger than its container's.
- `rule/layer-tokens`: never write a z-index number.
- Use borders to separate content and shadows only for things that float.
