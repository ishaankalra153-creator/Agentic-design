# Radio Group

One choice from a short list where every option stays visible.

<!-- playground: radio-group -->

## Examples

### With descriptions

Help the reader decide.

<!-- example: radio-group/basic -->

## Import

```tsx
import { RadioGroup } from '../src';
import type { RadioOption, RadioGroupProps } from '../src';
```

## Anatomy

```
Field.Root
├─ group label
└─ RadioGroup
   └─ label
      ├─ Radio.Root › Radio.Indicator
      └─ text and description
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| RadioGroup | `label` | `ReactNode` **required** | Names the group |
| RadioGroup | `options` | `RadioOption[]` **required** | `value`, `label`, `description`, `disabled` |
| RadioGroup | `value` | `string` | Controlled |
| RadioGroup | `defaultValue` | `string` |  |
| RadioGroup | `onValueChange` | `(value: string) => void` |  |
| RadioGroup | `error` | `ReactNode` | Marks invalid |
| RadioGroup | `disabled` | `boolean` |  |
| RadioGroup | `required` | `boolean` |  |
| RadioGroup | `name` | `string` | Form field name |

## Keyboard

| Key | Action |
| --- | --- |
| Tab | Enter the group at the selected option |
| Arrow keys | Move and select |
| Space | Select the focused option |

## Accessibility

- The group is named by `label`.
- Only one radio is in the tab order.

## Styling hooks

Classes `ds-radio-group`, `ds-radio-row`, `ds-radio`. Attributes: `data-checked`, `data-disabled`, `data-invalid`.

<!-- tokens: radio -->

## Gotchas

- A radio cannot be unchecked. Offer a "None" option if needed.

## Patterns

Preselect the safe, common choice.

```tsx
// Don't
<RadioGroup label="Visibility" options={options} />

// Do
<RadioGroup label="Visibility" options={options} defaultValue="private" />
```

## When to use

- Two to five exclusive options worth comparing

## When not to use

- Long lists: use Select
- Compact view switches: use Segmented Control

## Rules

- `rule/radio-visible`: Five options or fewer.
