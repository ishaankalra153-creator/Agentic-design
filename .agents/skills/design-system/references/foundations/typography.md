# Typography

Nine styles, each a complete set of family, size, line height and weight. Use a whole style, never a mix.

<!-- demo: type-play -->

## Headings

For page and section structure. Tight tracking, used sparingly.

<!-- demo: type-headings -->

## Body and interface

For reading and for controls. Body is the default; label names controls.

<!-- demo: type-body -->

## Code

Geist Mono for code, token names and values.

<!-- demo: type-code -->

## Choosing a style

| Content | Style |
| --- | --- |
| A page title | heading-lg |
| A section title | heading-md |
| A card or dialog title | title |
| Paragraphs | body, or body-lg for an introduction |
| Buttons, field labels, tabs | label |
| Help text and metadata | caption |

## Rules

- Do not mix a size from one style with a weight from another.
- `rule/type-input-16`: text inputs are 16px on touch devices.
- The consuming app must load Geist; this site uses `@fontsource-variable/geist`.
