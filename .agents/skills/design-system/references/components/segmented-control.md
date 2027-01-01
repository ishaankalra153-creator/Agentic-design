# Segmented Control

A compact set of exclusive choices with a thumb that slides to the selected one.

<!-- playground: segmented-control -->

## Examples

### Two options

A setting that applies at once.

<!-- example: segmented-control/basic -->

### Controlled, small

Drive the view from state.

<!-- example: segmented-control/controlled -->

## Import

```tsx
import { SegmentedControl } from '../src';
import type { SegmentedOption, SegmentedControlProps } from '../src';
```

## Anatomy

```
RadioGroup
├─ thumb
└─ Radio.Root (one per option)
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| SegmentedControl | `options` | `SegmentedOption[]` **required** | `value`, `label`, `disabled` |
| SegmentedControl | `value` | `string` | Controlled |
| SegmentedControl | `defaultValue` | `string` (first option) |  |
| SegmentedControl | `onValueChange` | `(value: string) => void` |  |
| SegmentedControl | `size` | `sm` \| `md` (`md`) |  |
| SegmentedControl | `className` | `string` |  |
| SegmentedControl | `aria-label` | `string` **required** | Names the set |

## Keyboard

| Key | Action |
| --- | --- |
| Tab | Focus the selected option |
| Arrow keys | Move and select |

## Accessibility

- Announced as a radio group.

## Styling hooks

Classes `ds-segmented`, `ds-segmented-thumb`, `ds-segmented-item`. Attributes: `data-checked`, `data-size`.

<!-- tokens: segmented -->

## Gotchas

- Options share equal widths, so keep labels similar in length.
- The thumb moves without sliding with reduced motion.

## Patterns

Use nouns of equal weight.

```tsx
// Don't
labels: 'List', 'Switch to the board layout'

// Do
labels: 'List', 'Board'
```

## When to use

- Two to four views or modes

## When not to use

- Views with their own content panels: use Tabs
- More than four options: use Select

## Rules

- `rule/segmented-count`: Two to four options.
