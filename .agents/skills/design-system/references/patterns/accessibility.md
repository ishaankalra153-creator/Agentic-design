# Accessibility

Everything works with a keyboard, has a name, and stays readable in both themes.

## Keyboard

| Key | Does |
| --- | --- |
| Tab, Shift+Tab | Move between controls in reading order |
| Enter, Space | Activate |
| Arrow keys | Move inside Tabs, Menu, Select, Radio Group, Segmented Control and Slider |
| Escape | Close the top overlay |

## Contrast

| Content | Minimum | Checked by |
| --- | --- | --- |
| Text | 4.5:1 | `npm run validate` on the listed pairs |
| Control edges and focus rings | 3:1 | `npm run validate` |

## Names and states

| Do | Don't |
| --- | --- |
| Give icon buttons an `aria-label` | Rely on a tooltip as the name |
| Keep a visible label on every field | Use a placeholder as the label |
| Pair status colour with words | Signal by colour alone |

## Motion and touch

With reduced motion, movement is removed and fades remain. With a coarse pointer, controls grow to at least 44px. Nothing is available only on hover.

## What is not verified

Automated checks find only part of the problems. These components have not yet been tested with a screen reader or on physical devices.

## Rules

- `rule/a11y-keyboard`: everything works with a keyboard, with a visible focus ring (`ds-focusable`).
- `rule/a11y-name`: every control has an accessible name.
- Base UI provides roles and focus management. Do not override them.
