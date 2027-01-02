# Radio Group

Exactly one choice from a short list, with every option visible.

<!-- playground: radio-group -->

## When to use

- Two to five options that need comparing
- Options that need a line of explanation

A selected radio uses the neutral solid colour, not the primary colour.

## When not to use

- Many options: use Select
- Any number of choices: use Checkbox
- Switching a view: use Tabs or Segmented Control

## Examples

### Comparing fares

Card rows line up price on the right so options compare at a glance.

<!-- example: radio-group/fares -->

### Billing period

Short choices sit side by side and wrap when space runs out.

<!-- example: radio-group/billing -->

### Errors and unavailable options

One message for the group; disabled options keep their explanation.

<!-- example: radio-group/states -->

## Choosing a variant

| Option | Use it when |
| --- | --- |
| Default | Settings and forms |
| `variant="card"` | Plans, fares and shipping choices |
| `orientation="horizontal"` | Two or three short options |

## Writing the content

- Keep options parallel in wording.
- Preselect the safe or most common choice; leave empty when it must be deliberate.

## States and edge cases

| Situation | What happens, and what you do |
| --- | --- |
| More than about six | Use Select |
| Long descriptions | Wrap; the price column keeps its width |
| Narrow screen | Horizontal groups stack |

## Guidelines

| Do | Don't |
| --- | --- |
| Preselect the most common safe option | Leave a required group with no sensible start |
| List options vertically | Wrap them into an uneven grid |

```tsx
// Don't
<RadioGroup label="Visibility" options={options} />

// Do
<RadioGroup label="Visibility" options={options} defaultValue="private" />
```

## Interaction

| State | What happens |
| --- | --- |
| Keyboard | One tab stop; arrow keys move and select |
| Select | The dot scales in |
| Hit area | The whole row selects |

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
| RadioGroup | `variant` | `'default' \| 'card'` (`'default'`) | Bordered rows for comparison |
| RadioGroup | `orientation` | `'vertical' \| 'horizontal'` (`'vertical'`) | Horizontal wraps |
| RadioGroup | `description` | `ReactNode` | Help for the group |
| RadioOption | `meta` | `ReactNode` | Value at the end of the row, such as a price |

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

## Rules

- `rule/radio-visible`: Five options or fewer.
