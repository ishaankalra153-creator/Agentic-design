# Select

Picks one value from a list, with label, help text and error like Input.

<!-- playground: select -->

## Examples

### Label and description

The popup matches the trigger width.

<!-- example: select/basic -->

### Invalid

`error` marks the field and shows the message.

<!-- example: select/invalid -->

### Controlled

Hold the value in state.

<!-- example: select/controlled -->

### Disabled

The whole field is disabled.

<!-- example: select/disabled -->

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

## Patterns

Do not preselect a risky default.

```tsx
// Don't
<Select label="Plan" options={plans} defaultValue="enterprise" />

// Do
<Select label="Plan" options={plans} placeholder="Choose a plan" />
```

## When to use

- Five or more known options

## When not to use

- Two to four options: show them all
- Running actions: use Menu
- Very long searchable lists: a combobox is not covered yet

## Rules

- `rule/select-default`: Preselect only when one value is clearly safe.
