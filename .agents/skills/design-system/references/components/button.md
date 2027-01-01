# Button

The one button component: a label in four variants and three sizes, with a built-in loading state. Use it for any action. For navigation that should look like a button, pass `render` and `nativeButton={false}`.

<!-- playground: button -->

## Examples

### Variants

One primary action per view; the rest step down in weight.

<!-- example: button/variants -->

### Sizes

32, 36 and 44px. On touch screens `sm` and `md` grow to 44px.

<!-- example: button/sizes -->

### Loading

`loading` blocks presses, keeps focus and shows a spinner beside the label.

<!-- example: button/loading -->

### Disabled

Say why nearby, so people know how to enable it.

<!-- example: button/disabled -->

### As a link

Renders an anchor with button styling.

<!-- example: button/link -->

## Import

```tsx
import { Button } from '../src';
import type { ButtonProps } from '../src';
```

## Anatomy

A single element. While loading, an `aria-hidden` spinner is added before the label.

```tsx
<Button variant="primary" size="md">Label</Button>
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| Button | `variant` | `primary` \| `secondary` \| `ghost` \| `destructive` (`'primary'`) | Visual weight |
| Button | `size` | `sm` \| `md` \| `lg` (`'md'`) | 32, 36 or 44px tall |
| Button | `loading` | `boolean` (`false`) | Sets `aria-busy`, blocks presses, keeps focus |
| Button | `disabled` | `boolean` (`false`) | Removes it from the tab order unless loading |
| Button | `focusableWhenDisabled` | `boolean` | Overridden by `loading`; do not set it |
| Button | `render` | `ReactElement \| function` | Replace the element, for example with a link |
| Button | `nativeButton` | `boolean` (`true`) | Set `false` when `render` is not a `<button>` |
| Button | `className` | `string \| (state) => string` | For width and placement only |
| Button | `...props` | `button` attributes | `onClick`, `type`, `form`, `aria-*`, `data-*` |

## Keyboard

| Key | Action |
| --- | --- |
| Enter, Space | Press the button |
| Tab | Move focus |

## Accessibility

- An icon-only button needs `aria-label`.
- A loading button is announced as busy and keeps focus.
- For a toggle, add `aria-pressed`.

## Styling hooks

Class `ds-button`. Attributes: `data-variant`, `data-size`, `data-loading`, `data-disabled`.

<!-- tokens: button -->

## Gotchas

- `loading` already blocks presses; do not also set `disabled` from the same flag.
- `type` is not set to submit for you. Pass `type="submit"` in a form.
- There is no icon prop; place an icon in `children`.

## Patterns

Loading and disabled are different states.

```tsx
// Don't
<Button disabled={pending} loading={pending}>Save</Button>

// Do
<Button disabled={!isValid} loading={pending}>Save</Button>
```

## When to use

- Submitting, confirming, creating, deleting
- Opening a Dialog or Menu

## When not to use

- Navigating within copy: use a text link
- Turning a setting on or off: use Switch

## Rules

- `rule/button-one-primary`: At most one primary button per view or dialog.
- `rule/button-verb-noun`: Label with a verb and a noun, such as Delete project.
- `rule/button-destructive`: `destructive` only for actions that remove or revoke.
