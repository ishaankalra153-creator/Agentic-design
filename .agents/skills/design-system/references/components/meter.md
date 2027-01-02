# Meter

A reading within a known range, such as storage or quota. Progress is for work under way.

## When to use

- Storage, quota and seat usage
- Any value with a fixed minimum and maximum

## When not to use

- A task under way: use Progress
- A value with no limit: use Stat

## Examples

<!-- example: meter/basic -->

## Import

```tsx
import { Meter } from '../src';
import type { MeterProps } from '../src';
```

## Anatomy

```
Meter.Root
├─ Label + value
└─ Track → Indicator
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| Meter | `label` | `ReactNode` **required** |  |
| Meter | `value` | `number` **required** |  |
| Meter | `max` | `number` (`100`) |  |
| Meter | `valueText` | `string` |  |
| Meter | `warnAt` | `number` |  |
| Meter | `className` | `string` |  |

## Keyboard

| Key | Action |
| --- | --- |
| None | A meter is not focusable |

## Accessibility

- Announced as a meter with its label and `valueText`.
- Say what the limit means in text, not only by colour.

## Styling hooks

Classes `ds-meter`, `ds-meter-track`, `ds-meter-indicator`. Attribute `data-tone`.

## Gotchas

- Pass `valueText` when percent is not what people think in.

## Rules

- `rule/meter-not-progress`: use Meter for a level and Progress for a task.
