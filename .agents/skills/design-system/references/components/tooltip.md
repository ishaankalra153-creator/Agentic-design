# Tooltip

A short label for a control, shown on hover and keyboard focus.

<!-- playground: tooltip -->

## When to use

- Naming an icon-only button
- Showing a keyboard shortcut

## When not to use

- Information needed to finish a task: put it on the page
- Interactive content: use Popover
- Touch-only layouts, where hover does not exist

## Examples

### Naming icon buttons

The button already has an accessible name; the tooltip shows it, with the shortcut.

<!-- example: tooltip/toolbar -->

## Choosing a variant

| Option | Use it when |
| --- | --- |
| `shortcut` | A key does the same thing |
| `side` | Avoid covering what the person is working on |

## Writing the content

- Two to five words, no full stop.
- Never the only place for information: touch has no hover.

## States and edge cases

| Situation | What happens, and what you do |
| --- | --- |
| Disabled control | It receives no focus; put the reason in visible text |
| Moving along a toolbar | Later tooltips open at once |
| Long text | Use Popover |

## Guidelines

| Do | Don't |
| --- | --- |
| Keep it to a few words | Write sentences with links |
| Still give icon buttons an `aria-label` | Rely on the tooltip as the only name |

```tsx
// Don't
<Tooltip content="Delete"><Button><TrashIcon /></Button></Tooltip>

// Do
<Tooltip content="Delete"><Button aria-label="Delete"><TrashIcon /></Button></Tooltip>
```

## Interaction

| State | What happens |
| --- | --- |
| Delay | Waits before the first one; wrap a toolbar in `TooltipProvider` so the next opens at once |
| Motion | 125ms from 0.97, and none for neighbouring tooltips |
| Dismiss | Escape, or moving away |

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

## Rules

- `rule/tooltip-optional`: The task can be completed without reading it.
- `rule/tooltip-no-actions`: No interactive content inside.
