# List

Rows grouped under a heading: settings, inboxes and menus. Rows can navigate, hold a control or reveal actions with a swipe.

<!-- playground: list -->

## When to use

- Settings, accounts and other single-column content
- Items people act on one at a time

## When not to use

- Comparing several attributes: use Table
- A few choices to pick from: use Radio Group or Action Sheet

## Examples

### Rows

Navigation, a value and a switch.

<!-- example: list/basic -->

### Swipe actions

Swipe toward the start, or press the actions button.

<!-- example: list/swipe -->

## Platform differences

| Aspect | iOS | Android |
| --- | --- | --- |
| Group | Inset, rounded card | Full width, no border |
| Row height | 44pt | 48dp |
| Navigation rows | Chevron | No chevron |

## Guidelines

| Do | Don't |
| --- | --- |
| Group related rows and name the group | Make one long unlabelled list |
| Offer swipe actions that also exist elsewhere | Hide the only way to do something |
| Put the destructive action last | Place it under the resting thumb |

## Interaction

| State | What happens |
| --- | --- |
| Press | The row darkens |
| Swipe | Follows the finger; opens past halfway |
| Escape or tap | Closes open actions |

## Responsive behaviour

Fills its container; subtitles wrap.

## Import

```tsx
import { ListGroup, ListRow } from '../src';
import type { ListGroupProps, ListRowProps, SwipeAction } from '../src';
```

## Anatomy

```
ListGroup
├─ header
├─ ul → ListRow: content, actions button, swipe actions
└─ footer
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| ListGroup | `header` | `ReactNode` |  |
| ListGroup | `footer` | `ReactNode` |  |
| ListGroup | `children` | `ReactNode` **required** | `ListRow` elements |
| ListGroup | `platform` | `'ios' \| 'android'` (from `PlatformProvider`, else `'ios'`) |  |
| ListGroup | `className` | `string` |  |
| ListRow | `title` | `ReactNode` **required** |  |
| ListRow | `subtitle` | `ReactNode` |  |
| ListRow | `leading` | `ReactNode` |  |
| ListRow | `trailing` | `ReactNode` |  |
| ListRow | `onPress` | `() => void` | Makes a button |
| ListRow | `actions` | `SwipeAction[]` | `label`, `onSelect`, `destructive` |
| ListRow | `actionsLabel` | `string` |  |

## Keyboard

| Key | Action |
| --- | --- |
| Tab | Rows, their actions button, then open actions |
| Enter, Space | Press or toggle |
| Escape | Close actions |

## Accessibility

- A native list. Closed swipe actions are inert.
- Swiping always has a button alternative.

## Styling hooks

Classes `ds-list`, `ds-list-row`, `ds-list-content`, `ds-list-action`. Attributes: `data-platform`, `data-open`, `data-destructive`.

<!-- tokens: list -->

## Gotchas

- Rows do not close each other.
- Each action is 80px wide; use two at most.
- Full-swipe to run an action is not built in.

## Rules

- `rule/swipe-alternative`: never require a gesture.
