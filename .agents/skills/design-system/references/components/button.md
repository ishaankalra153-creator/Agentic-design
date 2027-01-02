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

### Page header actions

One primary action per view. Filters and overflow stay quiet beside it, and the primary button is the only filled colour on the surface.

<!-- example: button/page-header -->

### A checkout step that waits for the server

The label says what is paid. While the request runs the button keeps its width, shows a spinner and ignores further presses.

<!-- example: button/checkout -->

### Destructive actions

Red is reserved for what cannot be undone. The consequence sits next to the button, and a blocked action says why.

<!-- example: button/danger-zone -->

### Every variant, size and state

A reference sheet for design review.

<!-- example: button/all-variants -->

### Variants and shortcuts

Tertiary is a tinted button for repeated actions on a surface. Destructive stays quiet until pressed. Shortcuts sit inside the button.

<!-- example: button/shortcuts -->

## Choosing a variant

| Option | Use it when |
| --- | --- |
| `primary` | The one action that completes the task on this surface |
| `secondary` | A real alternative, or any action when nothing is primary |
| `ghost` | Toolbars, table rows and dismissals |
| `destructive` | Deleting or revoking, at the point of confirmation |
| `size="lg"` | The single action of a checkout or sign-in step |
| `iconOnly` | The icon is universally understood and space is tight |

## Writing the content

- Start with a verb and name the object: "Create project", not "Submit".
- Keep it to three words where possible. Put explanation beside the button.
- Repeat the verb in the confirmation: "Delete project" opens a dialog whose button says "Delete project".

## States and edge cases

| Situation | What happens, and what you do |
| --- | --- |
| Long or translated label | The label truncates with an ellipsis inside the button; give it `fullWidth` or wrap the row |
| Narrow screen | Stack actions with `fullWidth`, primary first |
| Request in flight | `loading` keeps focus, blocks presses and announces busy |
| Action not permitted | Prefer saying why in text over a silent disabled button |
| Navigation | Render a link: `render={<a href="…" />}` with `nativeButton={false}` |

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
| Button | `variant` | `'primary' \| 'secondary' \| 'tertiary' \| 'ghost' \| 'destructive'` (`'primary'`) | `destructive` is a quiet button with red text |
| Button | `size` | `sm` \| `md` \| `lg` (`'md'`) | 28, 32 or 40px tall (44px on touch) |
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
| Button | `shortcut` | `string[]` | Keys after the label; hidden on touch |
| `round` | `boolean` | `false` | Fully rounded ends |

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

## Shape

`round` gives fully rounded ends. Use it for buttons floating over photos and for chips; everything else keeps the control radius.
