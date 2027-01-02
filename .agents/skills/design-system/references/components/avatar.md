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

### Assignees and reviewers

Groups show who is involved at a glance. Beyond the limit the rest are counted, and their names are still read aloud.

<!-- example: avatar/assignees -->

### Presence in a support inbox

The dot is part of the accessible name, so availability is not colour alone. The text repeats it where it matters.

<!-- example: avatar/presence -->

### Sizes and shapes

Circles are people. Squares are workspaces and companies. Initials stand in when there is no photo or it fails to load.

<!-- example: avatar/sizes -->

### Tints and icon fallbacks

`tinted` gives each name a stable colour, which helps people scan a list without photos.

<!-- example: avatar/tinted -->

## Choosing a variant

| Option | Use it when |
| --- | --- |
| `xs` | Inside a single-line row or next to a name in text |
| `sm`, `md` | Lists and comments |
| `lg`, `xl` | Profile headers |
| `shape="square"` | The subject is an organisation, not a person |
| `AvatarGroup` | Two or more people share one item |

## States and edge cases

| Situation | What happens, and what you do |
| --- | --- |
| No image or broken link | Initials from the first two words of the name |
| One-word name | One initial |
| More than `max` | The last slot becomes `+N` with every hidden name in its label |
| Avatar beside the visible name | It repeats the name to screen readers; wrap it in `aria-hidden` if that is noise |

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
| Avatar | `icon` | `ReactNode` | Replaces initials |
| Avatar | `tinted` | `boolean` | Colour seeded from the name |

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
