# Motion

Motion is short and has a job: confirm a press, show where something came from, or make a change readable.

<!-- demo: motion-play -->

## Durations

Small things are fast. Exits are faster than entrances.

| Token | Time | For |
| --- | --- | --- |
| `motion.duration.fast`, `hover` | 120ms | Colour changes |
| `motion.duration.press` | 160ms | Press feedback, toggles |
| `motion.duration.enter` | 200ms | Popovers, menus, indicators |
| `motion.duration.overlay` | 250ms | Dialogs and sheets |
| `motion.duration.exit` | 160ms | Leaving |

## Easing

Entrances and exits ease out so they respond at once. Things already on screen ease in and out.

<!-- demo: easing -->

## When not to animate

| Situation | Why |
| --- | --- |
| Opening from the keyboard | People who use keys expect it at once |
| Highlight moving through a menu | It happens dozens of times a day |
| A value following a drag | Easing makes it feel detached |

## Rules

Based on the [emilkowalski/skills](https://github.com/emilkowalski/skills) design engineering guidance.

- `rule/motion-no-all`: never `transition: all`; name properties.
- `rule/motion-no-ease-in`: never `ease-in`.
- `rule/motion-no-zero`: enter from `motion.scale.enter`, never from `scale(0)`.
- `rule/motion-hover`: hover styles sit inside `@media (hover: hover)`.
- `rule/motion-reduced`: reduced motion removes movement and keeps fades.
