# Search Bar

The one search field in the system, on desktop and phone. Command draws the same field inside its palette.

<!-- playground: search-bar -->

## When to use

- Filtering or searching the current screen
- Opening a command palette, with `SearchTrigger`

## When not to use

- A form field: use Input
- Picking a value from a list: use Combobox

## Examples

### Searching a screen

Results update as people type; Cancel restores the screen.

<!-- example: search-bar/find -->

## Choosing a variant

| Option | Use it when |
| --- | --- |
| `size="md"` | Toolbars, lists and sheets |
| `size="lg"` | Search is the main thing on the screen |
| `SearchTrigger` | Typing happens somewhere else, such as a palette |

## Writing the content

- The placeholder says what can be searched.

## States and edge cases

| Situation | What happens, and what you do |
| --- | --- |
| No results | Repeat the query and suggest a change |
| Slow search | Keep old results until new ones arrive |

## Platform differences

| Aspect | iOS | Android |
| --- | --- | --- |
| Field | The same on both | The same on both |
| Leaving | Cancel beside the field | Back arrow inside it |

## Guidelines

| Do | Don't |
| --- | --- |
| Say what is searched in the placeholder | Rely on the placeholder as the only name |
| Filter as people type when data is local | Wait for a button |

## Interaction

| State | What happens |
| --- | --- |
| Focus | The platform's way out appears |
| Clear | Empties and keeps focus |
| Search key | Calls `onSearch` and closes the keyboard |

## Responsive behaviour

Fills its container. Input text is 16px so iOS does not zoom.

## Import

```tsx
import { SearchBar, SearchTrigger } from '../src';
import type { SearchBarProps, SearchTriggerProps } from '../src';
```

## Anatomy

```
form[role=search]
└─ icon or back · input · clear, Cancel
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| SearchBar | `label` | `string` (`'Search'`) | Accessible name |
| SearchBar | `placeholder` | `string` (`'Search'`) |  |
| SearchBar | `value` | `string` | Controlled |
| SearchBar | `defaultValue` | `string` |  |
| SearchBar | `onValueChange` | `(value) => void` |  |
| SearchBar | `onSearch` | `(value) => void` |  |
| SearchBar | `onCancel` | `() => void` |  |
| SearchBar | `size` | `'md' \| 'lg'` (`'md'`) |  |
| SearchBar | `platform` | `'ios' \| 'android'` (from `PlatformProvider`, else `'ios'`) |  |
| SearchBar | `className` | `string` |  |
| SearchTrigger | `children` | `ReactNode` **required** | What is searched |
| SearchTrigger | `shortcut` | `string[]` | Shown as keys |

## Keyboard

| Key | Action |
| --- | --- |
| Enter | Search |
| Escape | Clear and leave |

## Accessibility

- A named search landmark.
- Announce result counts in a status region.

## Styling hooks

Classes `ds-search`, `ds-search-field`, `ds-search-cancel`. Attribute: `data-platform`.

<!-- tokens: search-bar -->

## Gotchas

- Suggestions and recent searches are not built in.

## Rules

- `rule/search-named`: every search bar has a label.
