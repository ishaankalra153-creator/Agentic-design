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

### Account settings

Rows lead somewhere, show a value, or hold a switch. Each group says what it covers.

<!-- example: list/settings -->

### Swipe actions

Swiping reveals the actions, and a button reaches them without a gesture.

<!-- example: list/inbox -->

## Choosing a variant

| Option | Use it when |
| --- | --- |
| `onPress` | The row opens something |
| `trailing` text | A current value |
| `trailing` control | The setting changes in place |
| `actions` | Frequent shortcuts that also exist elsewhere |

## Writing the content

- Title first, then one line of context.

## States and edge cases

| Situation | What happens, and what you do |
| --- | --- |
| Long title | Wraps; trailing content keeps its width |
| Empty group | Say so in the footer or show Empty State |
| Swipe | Never the only way to an action |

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
