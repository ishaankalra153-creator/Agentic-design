# Tab Bar

Moves between the top-level sections of an app. A tab bar on iOS, a navigation bar on Android.

<!-- playground: tab-bar -->

## When to use

- Three to five destinations of equal weight
- Sections people switch between often

## When not to use

- Actions such as Create: use a button or Fab
- Views inside one screen: use Tabs or Segmented Control
- More than five destinations: use a Drawer

## Examples

### Badges

A dot or a count.

<!-- example: tab-bar/basic -->

### Controlled

You own the current section.

<!-- example: tab-bar/controlled -->

## Platform differences

| Aspect | iOS | Android |
| --- | --- | --- |
| Height | 49pt | 80dp |
| Current item | Accent tint | Pill behind the icon, bold label |

## Guidelines

| Do | Don't |
| --- | --- |
| Label every item | Rely on icons alone |
| Keep the same items everywhere | Hide or disable tabs |
| Use badges for things that need attention | Badge for promotion |

## Interaction

| State | What happens |
| --- | --- |
| Press | The icon dims |
| Current | Marked at once; on Android the pill fades in |
| Press current | `onValueChange` fires so you can scroll to top |

## Responsive behaviour

Items share the width; long labels truncate. Adds the bottom safe area.

## Import

```tsx
import { TabBar } from '../src';
import type { TabBarProps, TabBarItem } from '../src';
```

## Anatomy

```
nav
└─ button → icon, badge, label
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| TabBar | `items` | `TabBarItem[]` **required** | `value`, `label`, `icon`, `badge` |
| TabBar | `value` | `string` | Controlled |
| TabBar | `defaultValue` | `string` (first item) |  |
| TabBar | `onValueChange` | `(value) => void` |  |
| TabBar | `label` | `string` (`'Main'`) | Landmark name |
| TabBar | `platform` | `'ios' \| 'android'` (from `PlatformProvider`, else `'ios'`) |  |
| TabBar | `className` | `string` |  |

## Keyboard

| Key | Action |
| --- | --- |
| Tab | Move between items |
| Enter, Space | Go to the section |

## Accessibility

- A navigation landmark; the current item has `aria-current`.
- A count badge is read with the label.

## Styling hooks

Classes `ds-tab-bar`, `ds-tab-bar-item`, `ds-tab-bar-badge`. Attributes: `data-platform`, `aria-current`.

<!-- tokens: tab-bar -->

## Gotchas

- It does not route by itself.
- It does not turn into a side rail on tablets.

## Rules

- `rule/tabbar-destinations`: destinations only, never actions.
