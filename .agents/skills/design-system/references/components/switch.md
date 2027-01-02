# Switch

Turns one setting on or off, effective immediately.

<!-- playground: switch -->

## When to use

- Preferences that apply the moment they change
- Rows in a settings list, with `side="end"`

## When not to use

- Values applied on Save: use Checkbox
- Two named modes: use Segmented Control
- Starting a one-off task: use Button

## Examples

### Notification settings

Each row names a setting and says what being on does. It applies at once.

<!-- example: switch/notifications -->

### Saving to a server

The thumb moves at once and shows a spinner until the change is confirmed. A failure puts it back and says so.

<!-- example: switch/saving -->

### Sizes and states

`sm` suits dense lists and toolbars. The target stays larger than the track.

<!-- example: switch/states -->

## Choosing a variant

| Option | Use it when |
| --- | --- |
| `size="md"` | Settings pages |
| `size="sm"` | Dense panels and toolbars |
| `side="end"` | A column of settings |
| `loading` | The change needs a round trip |
| Checkbox instead | It applies on Save |

## Writing the content

- Name the thing being turned on: "Fare drops", not "Enable fare drops?".
- The label never changes with the state.

## States and edge cases

| Situation | What happens, and what you do |
| --- | --- |
| Save fails | Return the switch and show a toast with retry |
| Locked by policy | Disable and say who controls it |
| Long label | Wraps; the switch stays on the first line |
| Reduced motion | The thumb moves without animation |

## Guidelines

| Do | Don't |
| --- | --- |
| Name the setting: “Email notifications” | Change the label between on and off |
| Apply at once, and revert with a Toast if saving fails | Require a Save button afterwards |
| Use `sm` in dense toolbars | Mix sizes in one list |

```tsx
// Don't
<Switch label={on ? 'Turn off sync' : 'Turn on sync'} />

// Do
<Switch label="Sync" />
```

## Interaction

| State | What happens |
| --- | --- |
| Press | The thumb stretches toward the side it will travel to |
| Toggle | Thumb slides and track colour crosses over 160ms with a strong ease-out |
| Keyboard | Space and Enter toggle; the ring shows on keyboard focus |
| Reduced motion | The thumb moves without sliding |
| Disabled | Flat track, flat thumb, dimmed row cursor |

## Import

```tsx
import { Switch } from '../src';
import type { SwitchProps } from '../src';
```

## Anatomy

```
label
├─ Switch.Root
│  └─ Switch.Thumb
└─ label text
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| Switch | `label` | `ReactNode` **required** | Names the setting |
| Switch | `checked` | `boolean` | Controlled |
| Switch | `defaultChecked` | `boolean` (`false`) |  |
| Switch | `onCheckedChange` | `(checked, eventDetails) => void` |  |
| Switch | `disabled` | `boolean` (`false`) |  |
| Switch | `readOnly` | `boolean` (`false`) |  |
| Switch | `required` | `boolean` (`false`) |  |
| Switch | `name` | `string` | For form submission |
| Switch | `value` | `string` | Submitted when on |
| Switch | `uncheckedValue` | `string` | Submitted when off |
| Switch | `className` | `string \| (state) => string` | On the track |
| Switch | `...props` | Base UI `Switch.Root` props |  |
| Switch | `description` | `ReactNode` | Detail under the label |
| Switch | `size` | `'sm' \| 'md'` (`'md'`) | 24×14 or 28×18 track |
| Switch | `loading` | `boolean` (`false`) | Saving: shows a spinner in the thumb and ignores presses |
| Switch | `side` | `'start' \| 'end'` (`'start'`) | `end` puts the control at the far edge of the row |

## Keyboard

| Key | Action |
| --- | --- |
| Space, Enter | Toggle |
| Tab | Move focus |

## Accessibility

- Announced as a switch with its state.
- The label must not change with the state.

## Styling hooks

Classes `ds-switch`, `ds-switch-thumb`. Attributes: `data-checked`, `data-unchecked`, `data-disabled`.

<!-- tokens: switch -->

## Gotchas

- If saving can fail, set `checked` back and say why in a Toast.
- With reduced motion the thumb moves without sliding.

## Rules

- `rule/switch-immediate`: The change takes effect without a Save button.
- `rule/switch-static-label`: The label is the same in both states.
