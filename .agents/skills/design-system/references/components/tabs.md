# Tabs

Switches between related views in the same place, with a sliding underline.

<!-- playground: tabs -->

## Examples

### Uncontrolled

The first item is selected by default.

<!-- example: tabs/basic -->

### Controlled

Drive the selection from state.

<!-- example: tabs/controlled -->

## Import

```tsx
import { Tabs } from '../src';
import type { TabItem, TabsProps } from '../src';
```

## Anatomy

```
Tabs.Root
├─ Tabs.List → Tab… + Indicator
└─ Panel per item
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| Tabs | `items` | `TabItem[]` **required** |  |
| Tabs | `aria-label` | `string` **required** | Names the tab list |
| Tabs | `value` | `string` | Controlled |
| Tabs | `defaultValue` | `string` (first item) |  |
| Tabs | `onValueChange` | `(value: string) => void` |  |
| Tabs | `className` | `string` | On the root |
| TabItem | `value` | `string` **required** |  |
| TabItem | `label` | `string` **required** |  |
| TabItem | `content` | `ReactNode` **required** | Panel body |
| TabItem | `disabled` | `boolean` (`false`) |  |

## Keyboard

| Key | Action |
| --- | --- |
| Arrow left, Arrow right | Move between tabs |
| Enter, Space | Select the focused tab |
| Tab | Move into the panel |

## Accessibility

- Tabs and panels are linked by Base UI.
- Selection is not by colour alone: the underline marks it.

## Styling hooks

Classes `ds-tabs-list`, `ds-tab`, `ds-tabs-indicator`, `ds-tabs-panel`. Attributes: `data-active`, `data-disabled`.

<!-- tokens: tabs -->

## Gotchas

- Inactive panels are unmounted, so keep form state above the tabs.
- The list scrolls sideways on narrow screens.

## Patterns

Tabs are for sibling views, not steps.

```tsx
// Don't
<Tabs items={[step1, step2, step3]} />

// Do
<Tabs items={[overview, activity, settings]} />
```

## When to use

- Two to six related views

## When not to use

- Ordered steps
- Navigation between unrelated pages

## Rules

- `rule/tabs-short-labels`: One or two words per label.
