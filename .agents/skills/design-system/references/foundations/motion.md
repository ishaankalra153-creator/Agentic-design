# Motion

Short and purposeful, following the [emilkowalski/skills](https://github.com/emilkowalski/skills) design engineering guidance.

## When to animate
- Feedback on press, showing where an overlay came from, making a state change legible.

## When not to animate
- Keyboard-initiated opening, and actions repeated all day.

## Constraints
- `rule/motion-no-all`: never `transition: all`; name properties.
- `rule/motion-no-ease-in`: never `ease-in`.
- `rule/motion-no-zero`: enter from `motion.scale.enter`, never from `scale(0)`.
- `rule/motion-hover`: hover styles sit inside `@media (hover: hover)`.
- `rule/motion-reduced`: reduced motion removes movement and keeps fades.
