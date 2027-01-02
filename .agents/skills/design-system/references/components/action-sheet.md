# Action Sheet

A short list of actions for something the person just chose.

<!-- playground: action-sheet -->

## When to use

- Actions on an item, such as share, duplicate or delete
- Choosing how to do something, such as camera or library

## When not to use

- More than about six actions: use a screen
- A yes or no question: use Alert Dialog
- Desktop: use Menu

## Examples

### Choices for one item

A short list that follows a press, with Cancel set apart.

<!-- example: action-sheet/share -->

## Choosing a variant

| Option | Use it when |
| --- | --- |
| Action Sheet | Two to six actions on a phone |
| Menu | The same on desktop |
| Bottom Sheet | Content or a form |

## Writing the content

- Start each action with a verb.

## States and edge cases

| Situation | What happens, and what you do |
| --- | --- |
| Many actions | Move to a full screen |
| Destructive | Last, marked, and confirmed if it cannot be undone |

## Platform differences

| Aspect | iOS | Android |
| --- | --- | --- |
| Layout | Grouped card and a separate Cancel | Full-width sheet, start-aligned list |
| Icons | Not shown | Shown |
| Cancel | Visible | For screen readers; tap outside to close |

## Guidelines

| Do | Don't |
| --- | --- |
| Title it with the item | Title it “Options” |
| Name actions with verbs | Use “OK” |
| Put destructive actions last and mark them | Place delete first |

## Interaction

| State | What happens |
| --- | --- |
| Open | Slides up |
| Choose | Runs the action and closes |
| Scrim tap | Closes |

## Responsive behaviour

Capped at 480px on wide screens; scrolls if taller than the screen.

## Import

```tsx
import { ActionSheet } from '../src';
import type { ActionSheetProps, ActionSheetAction } from '../src';
```

## Anatomy

```
Dialog.Root
└─ Portal → Backdrop, Popup
   ├─ title, message, actions
   └─ cancel
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| ActionSheet | `trigger` | `ReactElement` |  |
| ActionSheet | `title` | `ReactNode` **required** | Names the sheet |
| ActionSheet | `message` | `ReactNode` |  |
| ActionSheet | `actions` | `ActionSheetAction[]` **required** | `label`, `onSelect`, `icon`, `destructive`, `disabled` |
| ActionSheet | `cancelLabel` | `string` (`'Cancel'`) |  |
| ActionSheet | `open` | `boolean` | Controlled |
| ActionSheet | `onOpenChange` | `(open) => void` |  |
| ActionSheet | `platform` | `'ios' \| 'android'` (from `PlatformProvider`, else `'ios'`) |  |

## Keyboard

| Key | Action |
| --- | --- |
| Tab | Move between actions |
| Enter, Space | Choose |
| Escape | Close |

## Accessibility

- A named modal dialog of buttons.
- Destructive actions are also worded as such.

## Styling hooks

Classes `ds-actions`, `ds-actions-item`, `ds-actions-cancel`. Attributes: `data-platform`, `data-destructive`.

<!-- tokens: action-sheet -->

## Gotchas

- Action labels must be unique.
- Swipe to dismiss is not built in.

## Rules

- `rule/destructive-marked`: mark and word destructive actions.
