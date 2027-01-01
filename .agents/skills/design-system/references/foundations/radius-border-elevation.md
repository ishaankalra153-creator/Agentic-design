# Radius and elevation

A corner is chosen by what is being rounded, and a shadow by how far it floats.

<!-- demo: radius-play -->

## Radius by role

The larger the part, the larger the corner.

<!-- demo: radius-roles -->

## Nesting

An inner corner equals the outer corner minus the gap between them, so the curves stay parallel.

<!-- demo: radius-nesting -->

## Elevation

Each level is a stack: a half-pixel ring for the edge, then soft drops for height.

<!-- demo: elevation -->

## Rules

- `rule/radius-nested`: an inner radius is not larger than its container's.
- `rule/layer-tokens`: never write a z-index number.
- Controls and cards take their edge from a shadow token, not a solid border. Use borders for dividers inside a surface.
- `rule/shadow-pairs`: never add a border on top of a shadow that already draws the ring.
