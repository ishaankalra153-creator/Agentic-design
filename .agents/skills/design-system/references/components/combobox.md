# Combobox

A text field that filters a list, for picking one or several values from many.

<!-- playground: combobox -->

## When to use

- More than about eight options, where typing is faster than scrolling
- Picking several values and seeing them at once
- Names people already know, such as cities, members or tags

## When not to use

- Fewer than eight options: use Select or Radio Group
- Running a command: use Menu
- Free text with suggestions: this only accepts listed values

## Examples

### Searching a long list

Typing filters. A second line disambiguates places with similar names.

<!-- example: combobox/airport -->

### Picking several

Selections become removable chips that wrap onto new lines.

<!-- example: combobox/labels -->

## Writing the content

- Label with what is chosen, not "Search".

## States and edge cases

| Situation | What happens, and what you do |
| --- | --- |
| No match | Show `emptyText` with a suggestion |
| Many chips | The field grows; consider a list above about ten |
| Remote results | Filter on the server and show a loading row |
| Free text not allowed | The value reverts on blur |

## Variants and states

| Option | Choose it when |
| --- | --- |
| Single (default) | One value, with a clear button |
| `multiple` | Several values, shown as chips |
| `error` | The choice is missing or not allowed |
| `disabled` | The choice is not available |

## Guidelines

| Do | Don't |
| --- | --- |
| Order options by likelihood or A to Z | Keep database order |
| Say what to type in the placeholder | Use the placeholder as the label |
| Give `emptyText` a next step | Leave people at “No matches” |
| Keep labels short and distinct | Rely on a long suffix to tell two apart |

## Best practices

- Use stable string values; the label can be translated without breaking saved data.
- Memoise large `options` arrays.
- For more than a few hundred options, filter on the server and pass the results.

## Interaction

| State | What happens |
| --- | --- |
| Open | Popup scales from the field over 200ms; keyboard opening is instant |
| Filter | List updates as you type, with the first match highlighted |
| Chip | Press the cross, or Backspace in an empty field |
| Buttons | Clear and toggle scale to 0.97 on press |

## Responsive behaviour

The field fills its container and the popup matches its width. Chips wrap onto new lines. On touch devices the input uses 16px type so iOS does not zoom.

## Import

```tsx
import { Combobox } from '../src';
import type { ComboboxProps, ComboboxOption } from '../src';
```

## Anatomy

```
Field
└─ Combobox.Root
   ├─ Label
   ├─ InputGroup → Chips + Input, Clear, Trigger
   └─ Portal → Positioner → Popup → Empty, List → Item
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| Combobox | `label` | `ReactNode` **required** | Names the field |
| Combobox | `options` | `ComboboxOption[]` **required** | `value`, `label`, `disabled` |
| Combobox | `multiple` | `boolean` (`false`) | Values become arrays |
| Combobox | `value` | `string \| string[] \| null` | Controlled |
| Combobox | `defaultValue` | `string \| string[] \| null` | Uncontrolled start |
| Combobox | `onValueChange` | `(value) => void` | Same shape as `value` |
| Combobox | `placeholder` | `string` |  |
| Combobox | `emptyText` | `ReactNode` (`'No matches'`) |  |
| Combobox | `description` | `ReactNode` | Help text |
| Combobox | `error` | `ReactNode` | Marks invalid |
| Combobox | `disabled` | `boolean` (`false`) |  |
| Combobox | `required` | `boolean` (`false`) |  |
| Combobox | `name` | `string` | For form submission |
| ComboboxOption | `description` | `string` | Second line in the list |

## Keyboard

| Key | Action |
| --- | --- |
| Arrow up, Arrow down | Move through matches |
| Enter | Choose the highlighted option |
| Escape | Close, then clear |
| Backspace | In an empty field, remove the last chip |

## Accessibility

- Announced as a combobox with its list and the highlighted option.
- Each chip's remove button names the value it removes.
- The label is always visible.

## Styling hooks

Classes `ds-combobox`, `ds-combobox-chip`, `ds-combobox-popup`, `ds-combobox-item`. Attributes: `data-invalid`, `data-disabled`, `data-highlighted`, `data-multiple`.

<!-- tokens: combobox -->

## Gotchas

- `options` values must be unique.
- Loading results from a server and creating new values are not built in.

## Rules

- `rule/combobox-threshold`: below eight options, use Select or Radio Group.
