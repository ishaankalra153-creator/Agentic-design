# Tooltip

A short hint that appears when a control is hovered or focused.

<!-- playground: tooltip -->

## Examples

### With a shortcut

Keycaps teach the keyboard route.

<!-- example: tooltip/basic -->

## Import

```tsx
import { Tooltip } from '../src';
import type { TooltipProps } from '../src';
```

## Anatomy

```
Tooltip.Root
├─ Tooltip.Trigger (your control)
└─ Tooltip.Portal
   └─ Tooltip.Positioner
      └─ Tooltip.Popup
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| Tooltip | `content` | `ReactNode` **required** | Short text |
| Tooltip | `shortcut` | `string[]` | Keycaps, visual only |
| Tooltip | `side` | `top` \| `bottom` \| `left` \| `right` (`top`) | Flips when there is no room |
| Tooltip | `children` | `ReactElement` **required** | The control |

## Keyboard

| Key | Action |
| --- | --- |
| Tab | Focus the control and show the tooltip |
| Escape | Close |

## Accessibility

- The tooltip is visual help. The control needs its own name: add `aria-label` to icon buttons.
- Hidden on touch screens, so never put required information in it.

## Styling hooks

Classes `ds-tooltip`, `ds-tooltip-kbd`. Attributes: `data-starting-style`, `data-ending-style`, `data-instant`.

<!-- tokens: tooltip -->

## Gotchas

- Wrap the app in nothing extra: each tooltip carries its own 300 ms delay.
- A disabled button gets no pointer events, so its tooltip will not show.

## Patterns

Name the icon button itself.

```tsx
// Don't
<Tooltip content="Delete"><Button><TrashIcon /></Button></Tooltip>

// Do
<Tooltip content="Delete"><Button aria-label="Delete"><TrashIcon /></Button></Tooltip>
```

## When to use

- Naming or explaining a compact control

## When not to use

- Content with links or buttons: use Popover
- Anything the user must read

## Rules

- `rule/tooltip-optional`: The task can be completed without reading it.
- `rule/tooltip-no-actions`: No interactive content inside.
