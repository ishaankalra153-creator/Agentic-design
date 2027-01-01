# Accordion

Stacked headings that show and hide their content.

<!-- playground: accordion -->

## Examples

### Single

Opening one closes the other.

<!-- example: accordion/basic -->

### Multiple

Let readers compare.

<!-- example: accordion/multiple -->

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

## Patterns

Write the heading as the question the reader has.

```tsx
// Don't
{ title: 'Information' }

// Do
{ title: 'When am I billed?' }
```

## When to use

- Optional detail and FAQs

## When not to use

- Content everyone needs: show it
- Switching views: use Tabs

## Rules

- `rule/accordion-optional`: Nothing essential is hidden by default.
