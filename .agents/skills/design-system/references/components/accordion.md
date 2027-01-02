# Accordion

Shows headings and reveals their content on demand, in place.

<!-- playground: accordion -->

## When to use

- Questions and answers, or optional detail
- Long pages where most people need one part

## When not to use

- Content everyone must read: leave it visible
- Peer views of one object: use Tabs

## Examples

### Reference material

Titles must let people choose without opening. `meta` answers the question at a glance.

<!-- example: accordion/policy -->

### Variants, sides and indicators

`separate` gives each question its own block. `plain` with a leading indicator suits long documentation.

<!-- example: accordion/variants -->

## Choosing a variant

| Option | Use it when |
| --- | --- |
| Single (default) | Answers read one at a time |
| `multiple` | People compare sections |
| `meta` | A short value or status belongs to the title |
| Tabs instead | Every section is equally important |

## Writing the content

- Write titles as the thing people look for.

## States and edge cases

| Situation | What happens, and what you do |
| --- | --- |
| Long title | Wraps; meta stays on the right |
| Find in page | Closed text is not searchable; do not hide essentials |
| Errors inside | Open that section for the person |

## Guidelines

| Do | Don't |
| --- | --- |
| Write headings that answer “is it in here?” | Use vague headings such as “More” |
| Set `headingLevel` to fit the page outline | Skip heading levels |

```tsx
// Don't
{ title: 'Information' }

// Do
{ title: 'When am I billed?' }
```

## Interaction

| State | What happens |
| --- | --- |
| Open | Height and opacity change together over 200ms |
| Icon | The chevron rotates to show the state |
| Keyboard | Enter or Space toggles the focused heading |

## Import

```tsx
import { Accordion } from '../src';
import type { AccordionItem, AccordionProps } from '../src';
```

## Anatomy

```
Accordion.Root
└─ Accordion.Item
   ├─ Accordion.Header
   │  └─ Accordion.Trigger
   └─ Accordion.Panel
```

## Props

| Part | Prop | Values (default) | Note |
| --- | --- | --- | --- |
| Accordion | `items` | `AccordionItem[]` **required** | `value`, `title`, `content`, `disabled` |
| Accordion | `multiple` | `boolean` (`false`) |  |
| Accordion | `headingLevel` | `h2` \| `h3` \| `h4` (`h3`) | Match the page outline |
| Accordion | `value` | `string[]` | Open items, controlled |
| Accordion | `defaultValue` | `string[]` |  |
| Accordion | `onValueChange` | `(value: string[]) => void` |  |
| Accordion | `className` | `string` |  |
| AccordionItem | `meta` | `ReactNode` | Short value at the end of the trigger |
| Accordion | `variant` | `'joined' \| 'separate' \| 'plain'` (`'joined'`) |  |
| Accordion | `size` | `'sm' \| 'md'` (`'md'`) |  |
| Accordion | `side` | `'start' \| 'end'` (`'end'`) | Where the indicator sits |
| Accordion | `indicator` | `'chevron' \| 'plus'` (`'chevron'`) |  |

## Keyboard

| Key | Action |
| --- | --- |
| Enter, Space | Open or close |
| Arrow Up, Arrow Down | Move between headings |
| Tab | Move focus |

## Accessibility

- Each trigger is a button inside a heading and reports whether it is expanded.

## Styling hooks

Classes `ds-accordion`, `ds-accordion-item`, `ds-accordion-trigger`, `ds-accordion-panel`. Attributes: `data-panel-open`, `data-disabled`.

<!-- tokens: accordion -->

## Gotchas

- Closed content is not searchable with find-in-page.
- Height animates, and stops animating with reduced motion.

## Rules

- `rule/accordion-optional`: Nothing essential is hidden by default.
