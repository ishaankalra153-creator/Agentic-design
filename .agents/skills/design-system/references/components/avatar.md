# Avatar

A picture of a person or team, with initials when there is no picture.

<!-- playground: avatar -->

## Examples

### Sizes

24, 32 and 40 pixels.

<!-- example: avatar/sizes -->

### With a name

Pair it with text wherever there is room.

<!-- example: avatar/group -->

## Import

```tsx
import { Avatar } from '../src';
import type { AvatarProps } from '../src';
```

## Anatomy

```
Avatar.Root (role="img")
├─ Avatar.Image (when src loads)
└─ Avatar.Fallback (initials)
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| Avatar | `name` | `string` **required** | Accessible name and initials |
| Avatar | `src` | `string` | Image address |
| Avatar | `size` | `sm` \| `md` \| `lg` (`md`) |  |
| Avatar | `className` | `string` | On the root |

## Keyboard

Not interactive: nothing to focus or press.

## Accessibility

- Exposed as one image named by `name`.
- Initials are hidden from assistive technology so the name is not read twice.

## Styling hooks

Classes `ds-avatar`, `ds-avatar-image`. Attribute: `data-size`.

<!-- tokens: avatar -->

## Gotchas

- A broken image falls back to initials by itself.
- Initials use the first two words of the name.

## Patterns

Pass the real name, not a filename.

```tsx
// Don't
<Avatar name="avatar_3.png" src={url} />

// Do
<Avatar name="Asha Rao" src={url} />
```

## When to use

- Identifying people in lists, comments and headers

## When not to use

- Logos or illustrations: use an image

## Rules

- `rule/avatar-name`: `name` is the person or team shown.
