# Badge

A small static label for status or category.

<!-- playground: badge -->

## When to use

- Status of an item, such as Active or Failed
- A short count or category

## When not to use

- Something clickable: use Button
- A message with an action: use Alert

## Examples

### Applied filters

`onRemove` turns a badge into a filter the person can take away.

<!-- example: badge/filters -->

### Issue statuses and labels

Status is subtle with a dot, labels are outlined, and only the release blocker is solid. Emphasis follows urgency.

<!-- example: badge/issue-list -->

### Fare attributes on a search result

Badges summarise what differs between options, so people can compare without reading the fine print.

<!-- example: badge/fare-cards -->

### Tones and appearances

Every tone in every appearance, both sizes, with dot and icon.

<!-- example: badge/all-variants -->

### Statuses, drafts and categories

Status tones bring their own icon. Drafts are dashed because they do not exist yet. Named hues mark categories and carry no judgement. `inline` sits inside a sentence.

<!-- example: badge/treatments -->

## Choosing a variant

| Option | Use it when |
| --- | --- |
| `subtle` | The default for status: visible without competing |
| `outline` | Categories and tags, which are not states |
| `solid` | At most one thing per view that must not be missed |
| `dot` | A live or changing state |
| `icon` | The state has a recognised symbol, such as verified |
| `size="sm"` | Table cells and single-line rows |

## Writing the content

- One or two words, in sentence case.
- Name the state, not the colour or the system code.
- Use the same word for the same state across the product.

## States and edge cases

| Situation | What happens, and what you do |
| --- | --- |
| Long label | Truncates with an ellipsis; shorten the wording first |
| Several badges on one row | Show the status, then at most one label; count the rest as `+2` |
| Counts above 99 | Write `99+` |
| Colour blindness | The text alone must carry the meaning |
| Needs to be clicked | Use a Button or Toggle Group; a badge never takes a press |

## Guidelines

| Do | Don't |
| --- | --- |
| Use one or two words | Write a sentence in a badge |
| Use status colours for status only | Colour badges for decoration |

```tsx
// Don't
<Badge variant="success">Green</Badge>

// Do
<Badge variant="success">Published</Badge>
```

## Interaction

| State | What happens |
| --- | --- |
| Static | No hover, focus or press |
| Meaning | The text carries it; colour only reinforces |

## Import

```tsx
import { Badge } from '../src';
import type { BadgeProps } from '../src';
```

## Anatomy

```
span
├─ dot (optional)
└─ text
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| Badge | `variant` | `neutral` \| `primary` \| `success` \| `warning` \| `destructive` \| `info` \| `violet` \| `sky` \| `teal` \| `plum` \| `crimson` (`neutral`) | Status tones bring an icon |
| Badge | `dot` | `boolean` (`false`) | Status dot |
| Badge | `...props` | `span` props |  |
| Badge | `appearance` | `'subtle' \| 'surface' \| 'outline' \| 'dashed' \| 'solid'` (`'subtle'`) | Emphasis |
| Badge | `size` | `'inline' \| 'sm' \| 'md'` (`'md'`) | `inline` sits in a sentence |
| Badge | `icon` | `ReactNode` | `null` removes the status icon |
| Badge | `loading` | `boolean` | Spinner in the icon slot |
| Badge | `onRemove` | `() => void` | Adds a remove button |

## Keyboard

Not interactive: nothing to focus or press.

## Accessibility

- Plain text to assistive technology.
- The dot is decorative, so the text must name the state.

## Styling hooks

Classes `ds-badge`, `ds-badge-dot`. Attribute: `data-variant`.

<!-- tokens: badge -->

## Gotchas

- A badge is not a button. Do not attach `onClick`.
- Keep it to one or two words; it does not wrap.

## Rules

- `rule/badge-text`: The label is meaningful without colour.
- `rule/badge-static`: A badge is never interactive.
