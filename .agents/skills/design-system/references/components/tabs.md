# Tabs

Switches between sibling panels of content without leaving the page.

<!-- playground: tabs -->

## When to use

- Peer sections people move between, such as Overview and Activity
- `underline` for page sections; `segmented` for a view inside a card

## When not to use

- Going to another page: use links
- Steps that happen in order: use a numbered flow
- Several sections that should be open together: use Accordion

## Examples

### Sections of a record

Counts tell people where there is something to read.

<!-- example: tabs/project -->

### Switching a view inside a panel

The segmented variant suits compact panels.

<!-- example: tabs/segmented -->

## Choosing a variant

| Option | Use it when |
| --- | --- |
| `underline` | Sections of a page |
| `segmented` | A view switch inside a card |
| `count` | The number changes what someone opens |
| Segmented Control instead | There are no separate panels |

## Writing the content

- One or two nouns per tab, no repeated words.

## States and edge cases

| Situation | What happens, and what you do |
| --- | --- |
| Too many tabs | The list scrolls sideways; six is a sensible ceiling |
| Deep linking | Control `value` from the URL |
| Keyboard | Arrows move between tabs |

## Guidelines

| Do | Don't |
| --- | --- |
| Order tabs by how often they are used | Use more than five or six tabs |
| Use short nouns as labels | Nest tabs inside tabs |

```tsx
// Don't
<Tabs items={[step1, step2, step3]} />

// Do
<Tabs items={[overview, activity, settings]} />
```

## Interaction

| State | What happens |
| --- | --- |
| Hover | A soft wash behind the tab |
| Switch | The indicator slides and resizes over 200ms; the panel changes at once |
| Keyboard | One tab stop; arrows move between tabs |
| Overflow | The list scrolls sideways on narrow screens |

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
| Tabs | `stacked` | `boolean` | Icon above the label |
| Tabs | `value` | `string` | Controlled |
| Tabs | `defaultValue` | `string` (first item) |  |
| Tabs | `onValueChange` | `(value: string) => void` |  |
| Tabs | `className` | `string` | On the root |
| TabItem | `value` | `string` **required** |  |
| TabItem | `label` | `string` **required** |  |
| TabItem | `content` | `ReactNode` **required** | Panel body |
| TabItem | `disabled` | `boolean` (`false`) |  |
| Tabs | `variant` | `'underline' \| 'segmented'` (`'underline'`) | Page sections or a view switch |
| TabItem | `icon` | `ReactNode` | 16px decorative icon |
| TabItem | `count` | `number` | Count beside the label |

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

## Rules

- `rule/tabs-short-labels`: One or two words per label.
