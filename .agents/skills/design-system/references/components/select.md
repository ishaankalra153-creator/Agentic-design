# Select

Picks one value from a list that is too long to show in full.

<!-- playground: select -->

## When to use

- Five or more known options
- Space is limited and the current value is what matters

## When not to use

- Two to four options: show them with Radio Group or Segmented Control
- Running actions: use Menu
- Very long searchable lists: a combobox is not covered

## Examples

### Properties of an issue

Small selects work as inline properties. Options can carry an icon and a second line.

<!-- example: select/assign -->

### Choices that need explaining

Descriptions help people compare inside the list. Unavailable options stay visible with the reason.

<!-- example: select/cabin -->

## Choosing a variant

| Option | Use it when |
| --- | --- |
| Select | 5 to 15 known options |
| Radio Group | Fewer than 5 worth seeing at once |
| Combobox | Long lists people search |
| `size="sm"` | Toolbars and property rows |

## Writing the content

- The placeholder says what to do, not "Select…" alone.
- Order options by likelihood or a natural sequence.

## States and edge cases

| Situation | What happens, and what you do |
| --- | --- |
| Long option label | Truncates in the trigger and wraps in the list |
| Many options | The list scrolls within the viewport |
| No options | Disable and explain in the description |
| Keyboard | Type to jump to an option |

## Guidelines

| Do | Don't |
| --- | --- |
| Use a placeholder that names the choice | Preselect a costly or risky option |
| Order options the way people think about them | Order them by internal id |

```tsx
// Don't
<Select label="Plan" options={plans} defaultValue="enterprise" />

// Do
<Select label="Plan" options={plans} placeholder="Choose a plan" />
```

## Interaction

| State | What happens |
| --- | --- |
| Open | Popup scales from the trigger over 200ms and matches its width |
| Keyboard | Opening with keys does not animate; typing jumps to a match |
| Highlight | Moves instantly with pointer or arrows |
| Close | 160ms, faster than opening, and focus returns to the trigger |

## Import

```tsx
import { Select } from '../src';
import type { SelectOption, SelectProps } from '../src';
```

## Anatomy

```
Field
└─ Select.Root
   ├─ Label
   ├─ Trigger → Value + Icon
   └─ Portal → Positioner → Popup → List → Item → ItemText + ItemIndicator
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| Select | `label` | `ReactNode` **required** |  |
| Select | `options` | `SelectOption[]` **required** | See below |
| Select | `placeholder` | `string` (`'Select…'`) | Shown with no value |
| Select | `value` | `string \| null` | Controlled |
| Select | `defaultValue` | `string \| null` | Initial value |
| Select | `onValueChange` | `(value: string \| null) => void` |  |
| Select | `description` | `ReactNode` |  |
| Select | `error` | `ReactNode` | Marks invalid |
| Select | `disabled` | `boolean` (`false`) |  |
| Select | `required` | `boolean` (`false`) |  |
| Select | `name` | `string` | For form submission |
| SelectOption | `value` | `string` **required** | Unique |
| SelectOption | `label` | `string` **required** |  |
| SelectOption | `disabled` | `boolean` (`false`) |  |
| Select | `size` | `'sm' \| 'md'` (`'md'`) | `sm` for toolbars |
| SelectOption | `description` | `string` | Second line in the list |
| SelectOption | `icon` | `ReactNode` | Decorative icon in the list |

## Keyboard

| Key | Action |
| --- | --- |
| Enter, Space, Arrow down | Open |
| Arrow up, Arrow down | Move |
| Home, End | First or last |
| Typing | Jump to a match |
| Enter | Choose |
| Escape | Close |

## Accessibility

- Listbox roles and focus return come from Base UI.
- The label names the trigger.

## Styling hooks

Classes `ds-select`, `ds-select-popup`, `ds-select-item`. Attributes: `data-popup-open`, `data-placeholder`, `data-highlighted`, `data-selected`, `data-invalid`, `data-disabled`.

<!-- tokens: select -->

## Gotchas

- Only single selection. Multi-select and search are not covered.
- There is no `className` prop.
- Define `options` outside render, or memoise it, for long lists.

## Rules

- `rule/select-default`: Preselect only when one value is clearly safe.
