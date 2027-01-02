# Kbd

Shows a keyboard key or shortcut.

<!-- playground: kbd -->

## When to use

- Naming the shortcut beside the action it triggers
- Key names in help text

## When not to use

- A label or status: use Badge
- Devices without a keyboard: hide it

## Examples

### In text and in buttons

A shortcut inside a Button takes the button ink and hides on touch screens.

<!-- example: kbd/shortcuts -->

## Import

```tsx
import { Kbd } from '../src';
import type { KbdProps } from '../src';
```

## Anatomy

```
kbd
└─ span per key
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| Kbd | `keys` | `string[]` | One entry per key |
| Kbd | `...props` | `kbd` props |  |

## Keyboard

Not focusable. Binding the keys is your job.

## Accessibility

- The native `kbd` element announces its text.
- Inside a Button it is hidden from screen readers so the accessible name stays clean.

## Styling hooks

Class `ds-kbd`.

## Gotchas

- Showing a key does not bind it.

## Rules

- `rule/kbd-truth`: Only show shortcuts that work.
