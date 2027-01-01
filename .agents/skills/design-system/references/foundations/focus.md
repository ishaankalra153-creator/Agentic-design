# Focus

Keyboard users always see where they are. One treatment, used everywhere.

<!-- demo: focus -->

## The ring

The class `ds-focusable` draws an outline on `:focus-visible`, using `--ds-border-width-focus` and `--ds-color-border-focus-rest`, offset by the same width. Pointer clicks do not show it.

| Where | How focus shows |
| --- | --- |
| Buttons, fields, tabs, checkboxes, switches | The ring |
| Menu and Select items | `data-highlighted` background |
| Dialog | Focus moves inside, is trapped, and returns to the trigger |

## Rules

- `rule/focus-visible`: never remove an outline without a replacement.
- `rule/focus-order`: DOM order matches visual order.
- `rule/focus-return`: closing an overlay returns focus to what opened it.
