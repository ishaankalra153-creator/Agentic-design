# Toggle Group

A row of buttons that stay pressed, for switching options on and off.

<!-- playground: toggle-group -->

## When to use

- Formatting controls such as bold and italic
- Quick filters where several can apply
- Compact day or tag pickers

## When not to use

- Exactly one view must be selected: use Segmented Control
- A setting with a sentence of explanation: use Switch
- Actions that do not stay pressed: use Button

## Examples

### Quick filters

Several can be on at once, and the list responds.

<!-- example: toggle-group/filters -->

### Icon toolbar

Icon-only toggles keep their names for assistive technology.

<!-- example: toggle-group/toolbar -->

## Choosing a variant

| Option | Use it when |
| --- | --- |
| `multiple` | Independent filters or formats |
| Single | One of a few, and none is allowed |
| Segmented Control | Exactly one must be on |
| `iconOnly` | Well-known symbols in toolbars |

## Writing the content

- Name the quality being filtered for.

## States and edge cases

| Situation | What happens, and what you do |
| --- | --- |
| Nothing pressed | Valid: show the unfiltered result |
| Too wide | Wrap or move filters into a Popover |

## Variants and states

| Option | Choose it when |
| --- | --- |
| `multiple` | Options are independent |
| Single (default) | At most one; pressing it again clears it |
| `size="sm"` | Toolbars |
| `iconOnly` | The icon is widely understood |

## Guidelines

| Do | Don't |
| --- | --- |
| Keep to two to seven options | Wrap a long list of filters |
| Use icons or words consistently | Mix them at random |
| Give the group an `aria-label` | Leave its purpose to the icons |

## Best practices

- The value is always an array, also without `multiple`.
- Show the effect of a toggle immediately.

## Interaction

| State | What happens |
| --- | --- |
| Hover | A soft wash on unpressed items |
| Press | Scales to 0.97 |
| On | A darker fill that stays |

## Responsive behaviour

Items wrap when space runs out, and grow to 44px on touch devices.

## Import

```tsx
import { ToggleGroup } from '../src';
import type { ToggleGroupProps, ToggleOption } from '../src';
```

## Anatomy

```
ToggleGroup
└─ Toggle (one per option) → icon + label
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| ToggleGroup | `options` | `ToggleOption[]` **required** | `value`, `label`, `icon`, `iconOnly`, `disabled` |
| ToggleGroup | `value` | `string[]` | Controlled |
| ToggleGroup | `defaultValue` | `string[]` |  |
| ToggleGroup | `onValueChange` | `(value: string[]) => void` |  |
| ToggleGroup | `multiple` | `boolean` (`false`) |  |
| ToggleGroup | `size` | `'sm' \| 'md'` (`'md'`) |  |
| ToggleGroup | `disabled` | `boolean` (`false`) |  |
| ToggleGroup | `className` | `string` |  |
| ToggleGroup | `aria-label` | `string` **required** |  |
| `variant` | `'joined' \| 'chips'` | `'joined'` | `chips` are separate rounded choices |

## Keyboard

| Key | Action |
| --- | --- |
| Tab | Move into the group |
| Arrow left, Arrow right | Move between items |
| Space, Enter | Toggle |

## Accessibility

- Each item is a button with a pressed state.
- Icon-only items take their name from `label`.

## Styling hooks

Classes `ds-toggle-group`, `ds-toggle`. Attributes: `data-pressed`, `data-disabled`, `data-size`.

<!-- tokens: toggle-group -->

## Gotchas

- It does not force one item to stay pressed; use Segmented Control for that.

## Rules

- `rule/toggle-named`: every group has an accessible name.

## Chips

`variant="chips"` renders separate rounded choices for filters and categories. Keep `joined` for view settings such as layout or text style.
