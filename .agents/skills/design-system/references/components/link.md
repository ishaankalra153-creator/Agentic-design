# Link

Navigation to another page or site.

<!-- playground: link -->

## When to use

- Going somewhere

## When not to use

- Doing something: use Button

## Examples

### Variants

Inline in a sentence, standalone on its own line, muted in footers. External links say so.

<!-- example: link/variants -->

## Import

```tsx
import { Link } from '../src';
import type { LinkProps } from '../src';
```

## Anatomy

```
a: iconStart, text, iconEnd
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| Link | `variant` | `'inline' \| 'standalone' \| 'muted'` | Default `inline` |
| Link | `external` | `boolean` | New tab, icon, announcement |
| Link | `iconStart` | `ReactNode` |  |
| Link | `iconEnd` | `ReactNode` |  |
| Link | `render` | element | For router links |
| Link | `...props` | `a` props |  |

## Keyboard

| Key | Action |
| --- | --- |
| Enter | Follows the link |

## Accessibility

- Inline links are underlined, so colour is not the only cue.

## Styling hooks

Class `ds-link`. Attribute `data-variant`.

## Gotchas

- With `render`, pass the destination on that element, such as `render={<RouterLink to="/x" />}`.

## Rules

- `rule/link-text`: The words describe the destination.
