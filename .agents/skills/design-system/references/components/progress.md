# Progress

Shows how far a task has got, or that it is still running.

<!-- playground: progress -->

## When to use

- Uploads, imports and exports
- Usage against a quota
- Waits longer than a few seconds

## When not to use

- Waiting on one button press: use Button `loading`
- Loading page content: use Skeleton
- Steps in a flow: number the steps

## Examples

### Uploads with different outcomes

Each bar says what it is, how far along it is, and how it ended.

<!-- example: progress/uploads -->

### Usage against a limit

Tone changes as the limit nears, and the text says what that means.

<!-- example: progress/quota -->

## Choosing a variant

| Option | Use it when |
| --- | --- |
| `default` | Work under way |
| `success` | Finished |
| `warning` | Near a limit |
| `destructive` | Failed, or over the limit |
| `value={null}` | Length unknown |
| `size="sm"` | Inside rows and cards |

## States and edge cases

| Situation | What happens, and what you do |
| --- | --- |
| Value above `max` | Clamp it and say the overage in text |
| Very short task | Skip the bar; use a button spinner |
| Unknown length | Say what is happening in the label |
| Failure | Keep the bar where it stopped and offer retry |

## Variants and states

| Option | Choose it when |
| --- | --- |
| `value={null}` | The length is unknown |
| `tone="success"` | The task finished |
| `tone="destructive"` | The task failed or a limit is near |
| `size="sm"` | Inside rows and cards |

## Guidelines

| Do | Don't |
| --- | --- |
| Label what is progressing | Show a bare bar |
| Switch to a real value as soon as you have one | Fake progress on a timer |
| Say what failed next to a red bar | Rely on red alone |

## Best practices

- Never let a value go backwards.
- Announce completion with a Toast or a changed label.

## Interaction

| State | What happens |
| --- | --- |
| Update | The fill moves over 250ms |
| Indeterminate | A segment travels; with reduced motion the bar holds still and dims |

## Responsive behaviour

Fills its container.

## Import

```tsx
import { Progress } from '../src';
import type { ProgressProps } from '../src';
```

## Anatomy

```
Progress.Root
├─ Label + Value
└─ Track → Indicator
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| Progress | `label` | `ReactNode` **required** |  |
| Progress | `value` | `number \| null` **required** | `null` is indeterminate |
| Progress | `max` | `number` (`100`) |  |
| Progress | `showValue` | `boolean` (`true`) |  |
| Progress | `format` | `Intl.NumberFormatOptions` |  |
| Progress | `tone` | `'default' \| 'success' \| 'warning' \| 'destructive'` (`'default'`) |  |
| Progress | `size` | `'sm' \| 'md'` (`'md'`) |  |
| Progress | `className` | `string` |  |

## Keyboard

| Key | Action |
| --- | --- |
| None | Progress is not focusable |

## Accessibility

- Announced as a progress bar with its label and value.
- Colour is never the only signal of failure.

## Styling hooks

Classes `ds-progress`, `ds-progress-track`, `ds-progress-indicator`. Attributes: `data-tone`, `data-size`, `data-indeterminate`.

<!-- tokens: progress -->

## Gotchas

- With a custom `format`, the raw value is formatted, not a percentage.

## Rules

- `rule/progress-honest`: a determinate bar reflects real work.
