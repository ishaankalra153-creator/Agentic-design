# Tag Input

A field for a short list of free-text values, such as labels or email addresses.

## When to use

- Several free-text values: emails, labels, keywords

## When not to use

- Choosing from a known list: use Combobox
- One value: use Input

## Examples

<!-- example: tag-input/basic -->

## Import

```tsx
import { TagInput } from '../src';
import type { TagInputProps } from '../src';
```

## Anatomy

```
TagInput
├─ label
├─ box → tags + input
└─ note
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| Tag Input | `label` | `string` **required** |  |
| Tag Input | `description` | `string` |  |
| Tag Input | `placeholder` | `string` |  |
| Tag Input | `value` | `string[]` |  |
| Tag Input | `defaultValue` | `string[]` |  |
| Tag Input | `onValueChange` | `(tags: string[]) => void` |  |
| Tag Input | `validate` | `(tag: string) => string \| undefined` |  |
| Tag Input | `disabled` | `boolean` |  |
| Tag Input | `className` | `string` |  |

## Keyboard

| Key | Action |
| --- | --- |
| Enter or , | Adds the tag |
| Backspace | Removes the last tag when the field is empty |
| Tab | Moves through remove buttons and the input |

## Accessibility

- Each remove button names its tag.
- Refusals are announced politely.

## Styling hooks

Classes `ds-tag-input`, `ds-tag-input-box`, `ds-tag-input-tag`.

## Gotchas

- Leaving the field adds what was typed, so nothing is silently lost.

## Rules

- `rule/tag-input-explain-refusal`: say why a tag was refused.
