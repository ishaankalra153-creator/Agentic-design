# Avatar

A person or team, shown as a picture or initials.

<!-- playground: avatar -->

## When to use

- Identifying who did or owns something
- Lists of members

## When not to use

- Brand logos or product pictures: use an image
- Status on its own: use Badge

## Examples

### Sizes

24, 32 and 40 pixels.

<!-- example: avatar/sizes -->

### With a name

Pair it with text wherever there is room.

<!-- example: avatar/group -->

## Guidelines

| Do | Don't |
| --- | --- |
| Pass the full `name` | Rely on the picture alone to identify |
| Keep one size within a list | Mix sizes in a row |

```tsx
// Don't
<Avatar name="avatar_3.png" src={url} />

// Do
<Avatar name="Asha Rao" src={url} />
```

## Interaction

| State | What happens |
| --- | --- |
| Loading | Initials show until the picture loads, and stay if it fails |
| Static | No interaction; wrap it in a button if it opens something |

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
| Avatar | `shape` | `'circle' \| 'square'` (`'circle'`) | Square for workspaces |
| Avatar | `status` | `'online' \| 'away' \| 'busy' \| 'offline'` | Presence, read with the name |
| AvatarGroup | `people` | `{ name, src? }[]` **required** | Who is shown |
| AvatarGroup | `max` | `number` (`4`) | Slots before +N |
| AvatarGroup | `label` | `string` **required** | Names the group |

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

## Rules

- `rule/avatar-name`: `name` is the person or team shown.
