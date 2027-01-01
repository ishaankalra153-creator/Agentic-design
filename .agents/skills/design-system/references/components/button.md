# Button

Starts an action: saving, sending, creating or deleting. Use a link, not a Button, to go to another page.

<!-- playground: button -->

## When to use

- Committing a form or a dialog
- Starting something that happens on this page
- One primary action per view, with secondary or ghost actions beside it

## When not to use

- Navigating to another page: use a link
- Choosing between values: use Segmented Control or Radio Group
- Turning a setting on or off: use Switch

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

### Icons

An icon before or after the label.

<!-- example: button/icons -->

## Guidelines

| Do | Don't |
| --- | --- |
| Label the outcome: “Delete project” | Label it “OK” or “Submit” |
| Keep one primary button in a group | Put two primary buttons side by side |
| Use `loading` while a request runs | Disable the button with no sign of progress |

```tsx
// Don't
<Button disabled={pending} loading={pending}>Save</Button>

// Do
<Button disabled={!isValid} loading={pending}>Save</Button>
```

## Interaction

| State | What happens |
| --- | --- |
| Hover | Fill steps one shade, on pointer devices only |
| Press | Scales to 0.97 over 160ms, so the press is felt before the result arrives |
| Focus | 2px ring on keyboard focus only |
| Loading | Spinner takes the icon slot, presses are blocked, focus stays on the button |
| Disabled | Flat grey fill, not-allowed cursor |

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
| Button | `iconStart` | `ReactNode` | Before the label; replaced by the spinner while loading |
| Button | `iconEnd` | `ReactNode` | After the label |
| Button | `iconOnly` | `boolean` (`false`) | Square, icon from `iconStart`; needs `aria-label` |
| Button | `fullWidth` | `boolean` (`false`) | Fills the container |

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

## Rules

- `rule/button-one-primary`: At most one primary button per view or dialog.
- `rule/button-verb-noun`: Label with a verb and a noun, such as Delete project.
- `rule/button-destructive`: `destructive` only for actions that remove or revoke.
