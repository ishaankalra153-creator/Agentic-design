# OTP Input

One box per character for a one-time code or PIN.

<!-- playground: otp-input -->

## When to use

- Codes sent by email or text message
- A short PIN

## When not to use

- Passwords: use Input
- Codes longer than eight characters: use Input

## Examples

### Verify when the last box fills

The field is read-only while the code is checked. Paste fills every box at once.

<!-- example: otp-input/verify -->

### Recovery code, PIN and disabled

Letters are upper-cased. A dash splits long codes so they are easier to read back.

<!-- example: otp-input/variants -->

## Import

```tsx
import { OTPInput } from '../src';
import type { OTPInputProps } from '../src';
```

## Anatomy

```
Field
├─ label
├─ input × length (separator in the middle)
└─ description or error
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| OTPInput | `label` | `ReactNode`, required |  |
| OTPInput | `length` | `number` (`6`) |  |
| OTPInput | `separator` | `boolean` (`true` when length is 6) |  |
| OTPInput | `type` | `'numeric' \| 'alphanumeric'` (`'numeric'`) |  |
| OTPInput | `size` | `'sm' \| 'md'` (`'md'`) |  |
| OTPInput | `mask` | `boolean` |  |
| OTPInput | `value` | `string` | Controlled |
| OTPInput | `defaultValue` | `string` |  |
| OTPInput | `onValueChange` | `(value) => void` |  |
| OTPInput | `onComplete` | `(value) => void` | All boxes filled |
| OTPInput | `description` | `ReactNode` |  |
| OTPInput | `error` | `ReactNode` | Marks the code wrong |
| OTPInput | `disabled` | `boolean` |  |
| OTPInput | `readOnly` | `boolean` | While verifying |
| OTPInput | `name` | `string` |  |
| OTPInput | `className` | `string` |  |

## Keyboard

| Key | Action |
| --- | --- |
| A character | Fills the box and moves on |
| Backspace | Clears and moves back |
| Left and Right | Move between boxes |
| Paste | Fills all boxes |

## Accessibility

- The label names the first box; the rest are numbered.
- Errors are read with the field.
- The first box offers the code from a text message.

## Styling hooks

Classes `ds-otp-group`, `ds-otp-slot`. Attribute: `data-size`.

## Gotchas

- Never block paste.
- After a wrong code, keep what was typed so it can be corrected.

## Rules

- `rule/otp-paste`: Paste and autofill must work.
