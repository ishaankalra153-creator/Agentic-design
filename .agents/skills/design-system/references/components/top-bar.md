# Top Bar

The bar at the top of a screen: where you are, how to go back and what you can do here. A navigation bar on iOS, a top app bar on Android.

<!-- playground: top-bar -->

## When to use

- At the top of every screen in a mobile app
- Holding one to three actions for the current screen

## When not to use

- Switching between top-level sections: use Tab Bar
- A desktop page header

## Examples

### Back and actions

Both platforms.

<!-- example: top-bar/basic -->

### Large title

For top-level screens.

<!-- example: top-bar/large -->

## Platform differences

| Aspect | iOS | Android |
| --- | --- | --- |
| Title | Centred | Start-aligned |
| Back | Chevron with a text label | Arrow icon |
| Height | 44pt | 64dp |

## Guidelines

| Do | Don't |
| --- | --- |
| Title the screen in a few words | Repeat the app name everywhere |
| Keep two actions, three at most | Fill the bar with icons |
| Use `largeTitle` on top-level screens | Use it deep in a flow |

## Interaction

| State | What happens |
| --- | --- |
| Back press | The fill darkens |
| Long title | Truncates with an ellipsis |

## Responsive behaviour

Fills the width and adds the top safe area.

## Import

```tsx
import { TopBar } from '../src';
import type { TopBarProps } from '../src';
```

## Anatomy

```
header
├─ leading or back · heading · actions
└─ heading (when large)
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| TopBar | `title` | `ReactNode` **required** |  |
| TopBar | `subtitle` | `ReactNode` |  |
| TopBar | `largeTitle` | `boolean` (`false`) |  |
| TopBar | `onBack` | `() => void` | Shows the back button |
| TopBar | `backLabel` | `string` (`'Back'`) |  |
| TopBar | `leading` | `ReactNode` | Replaces back |
| TopBar | `actions` | `ReactNode` |  |
| TopBar | `platform` | `'ios' \| 'android'` (from `PlatformProvider`, else `'ios'`) |  |
| TopBar | `className` | `string` |  |

## Keyboard

| Key | Action |
| --- | --- |
| Tab | Move through back and actions |
| Enter, Space | Activate |

## Accessibility

- The title is a level 2 heading.
- The back button has a name on both platforms.
- Give icon actions an `aria-label`.

## Styling hooks

Classes `ds-top-bar`, `ds-top-bar-back`, `ds-top-bar-title`. Attributes: `data-platform`, `data-large`.

<!-- tokens: top-bar -->

## Gotchas

- The large title does not collapse on scroll.

## Rules

- `rule/mobile-target`: touch targets are at least 44pt on iOS and 48dp on Android.
