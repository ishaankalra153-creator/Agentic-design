# Breadcrumb

Shows where the current page sits and lets people go back up.

<!-- playground: breadcrumb -->

## When to use

- Hierarchies two or more levels deep
- Pages people often reach from search or a shared link

## When not to use

- Flat sites
- Progress through steps
- Switching between peers: use Tabs

## Examples

### Basic

The last item is the current page.

<!-- example: breadcrumb/basic -->

### Collapsed

Middle levels move into a menu.

<!-- example: breadcrumb/collapsed -->

## Variants and states

| Option | Choose it when |
| --- | --- |
| `maxItems={4}` (default) | Most hierarchies |
| `renderLink` | You use a client router |
| `onNavigate` | Choosing a collapsed item should not reload |

## Guidelines

| Do | Don't |
| --- | --- |
| Use the page titles as labels | Invent shorter names |
| Start at a meaningful root | Repeat the product name on every level |
| Place it above the page title | Use it as the only navigation |

## Best practices

- Items without `href` are plain text.
- Long labels truncate at 20 characters.

## Interaction

| State | What happens |
| --- | --- |
| Hover | Text darkens |
| Collapsed | Opens a menu of the hidden levels |

## Responsive behaviour

Wraps onto further lines; on touch devices the targets are 44px tall.

## Import

```tsx
import { Breadcrumb } from '../src';
import type { BreadcrumbProps, BreadcrumbItem } from '../src';
```

## Anatomy

```
nav
└─ ol → li → link or menu, separator
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| Breadcrumb | `items` | `BreadcrumbItem[]` **required** | `label`, `href` |
| Breadcrumb | `maxItems` | `number` (`4`) | At least 3 |
| Breadcrumb | `renderLink` | `(item, className) => ReactNode` |  |
| Breadcrumb | `onNavigate` | `(href) => void` | For collapsed items |
| Breadcrumb | `label` | `string` (`'Breadcrumb'`) | Accessible name |
| Breadcrumb | `className` | `string` |  |

## Keyboard

| Key | Action |
| --- | --- |
| Tab | Move between links |
| Enter | Follow |

## Accessibility

- A navigation landmark named Breadcrumb, with an ordered list.
- The current page has `aria-current`.

## Styling hooks

Classes `ds-breadcrumb`, `ds-crumb`. Attribute: `aria-current`.

<!-- tokens: breadcrumb -->

## Gotchas

- Labels must be unique within one trail.

## Rules

- `rule/breadcrumb-current`: the last item is the current page and not a link.
