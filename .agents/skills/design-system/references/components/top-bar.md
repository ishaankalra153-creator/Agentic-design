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

### Over a photo, and selecting

`variant="overlay"` floats controls over a picture; a selection swaps the title and actions in place.

<!-- example: top-bar/contextual -->

### A detail screen

Back on the leading edge, one or two actions at the end.

<!-- example: top-bar/detail -->

### A top-level screen

The large title orients people on the root of a tab.

<!-- example: top-bar/large -->

## Choosing a variant

| Option | Use it when |
| --- | --- |
| `largeTitle` | Root screens |
| `subtitle` | Context needed to act, such as dates |
| `onBack` | Any screen reached from another |

## Writing the content

- Titles name the place, not the app.

## States and edge cases

| Situation | What happens, and what you do |
| --- | --- |
| Long title | Truncates; keep it under about 20 characters |
| More than two actions | Move the rest into an Action Sheet |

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
| TopBar | `accessory` | `ReactNode` | Search, segmented control or progress under the title |
| TopBar | `variant` | `'solid' \| 'overlay'` (`'solid'`) |  |
| TopBar | `scrolled` | `boolean` (`false`) | Lifts the bar once content is under it |
| TopBar | `platform` | `'ios' \| 'android'` (from `PlatformProvider`, else `'ios'`) |  |
| TopBar | `headingLevel` | `1 \| 2` (`2`) | Use 1 when the title is the page heading |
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
