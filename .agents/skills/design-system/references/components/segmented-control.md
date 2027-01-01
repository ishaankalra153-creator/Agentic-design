# Segmented Control

Picks one of a few options that change how the same content is shown.

<!-- playground: segmented-control -->

## When to use

- Two to four short options, such as List and Board
- A filter or a unit that applies at once

## When not to use

- Separate content panels: use Tabs
- Form answers that are submitted: use Radio Group
- Running actions: use Buttons

## Examples

### Two options

A setting that applies at once.

<!-- example: segmented-control/basic -->

### Controlled, small

Drive the view from state.

<!-- example: segmented-control/controlled -->

## Guidelines

| Do | Don't |
| --- | --- |
| Keep labels to one or two words | Let labels wrap |
| Always have one option selected | Use it for an optional choice |

```tsx
// Don't
labels: 'List', 'Switch to the board layout'

// Do
labels: 'List', 'Board'
```

## Interaction

| State | What happens |
| --- | --- |
| Select | The raised thumb slides to the choice over 200ms |
| Press | Unselected items scale to 0.97 |
| Keyboard | One tab stop; arrows move the choice |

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
| SegmentedControl | `fullWidth` | `boolean` (`false`) | Segments share the width |
| SegmentedOption | `icon` | `ReactNode` | Decorative icon |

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

## Rules

- `rule/segmented-count`: Two to four options.
