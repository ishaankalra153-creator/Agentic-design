# Using and extending

## Consume tokens in a component

Base UI components are unstyled and expose state as data attributes. Map those to state tokens.

```css
.button {
  height: var(--ds-button-height-md);
  padding-inline: var(--ds-button-padding-x);
  border-radius: var(--ds-button-radius);
  font-family: var(--ds-typography-label-font-family);
  font-size: var(--ds-typography-label-font-size);
  transition: transform var(--ds-motion-duration-press) var(--ds-motion-easing-enter);
}
.button[data-variant="primary"] {
  background: var(--ds-button-primary-bg-rest);
  color: var(--ds-button-primary-fg-rest);
}
.button[data-variant="primary"]:hover { background: var(--ds-button-primary-bg-hover); }
.button:active { transform: scale(var(--ds-motion-scale-press)); }
.button[data-disabled] {
  background: var(--ds-button-bg-disabled);
  color: var(--ds-button-fg-disabled);
}
.button:focus-visible {
  outline: var(--ds-border-width-focus) solid var(--ds-color-border-focus-rest);
  outline-offset: 2px;
}
```

Write the disabled rule after the hover rules and give it equal or higher specificity.

Don't: `background: #2563eb;` (hardcoded) or `var(--ds-ref-color-blue-600)` (skips two tiers).

Popups animate with Base UI's `data-starting-style` and `data-ending-style`:

```css
.popup {
  transition: opacity var(--ds-motion-duration-enter) var(--ds-motion-easing-enter);
}
.popup[data-starting-style],
.popup[data-ending-style] { opacity: var(--ds-opacity-hidden); }
.popup[data-ending-style] { transition-duration: var(--ds-motion-duration-exit); }
```

## Add a colour

1. Add the ramp to `tokens/primitive/color.json`.
2. Map it in **both** theme files.
3. Add its text/background pairs to `pairs` in `scripts/validate.mjs`.
4. Run `npm run build`.

## Add a semantic role

For example `discovery`, for new-feature highlights:

1. Add `discovery` to `ROLES` in the validator and to [naming](naming.md).
2. Add `color.bg.discovery.*` and `color.fg.discovery.*` to both themes.
3. Add contrast pairs. Build.

## Add a spacing value

Add `space.14: "56px"` to `primitive/dimension.json`. Add a semantic alias only if it has a reusable meaning.

## Add a component

Create `tokens/component/badge.json`:

```json
{
  "badge": {
    "$extensions": { "ds": { "parts": [], "variants": ["success"] } },
    "radius": { "$value": "{radius.pill}" },
    "padding-x": { "$value": "{space.inset.sm}" },
    "success": {
      "bg": { "rest": { "$value": "{color.bg.success.subtle}" } },
      "fg": { "rest": { "$value": "{color.fg.success.text}" } }
    }
  }
}
```

- **Variant:** add it to `variants`, then add its tokens.
- **Part:** add it to `parts`, then nest its tokens under that name.
- **State:** use one from the state list. A new state word goes into the validator and [naming](naming.md) first.

## Renaming or removing

Add the new name, point consumers to it, then delete the old one in a later release. The validator catches dangling references in token files, but not yet in CSS.

## Checklist for people and agents

- [ ] Right tier, using the four-step test in [naming](naming.md)
- [ ] Both themes updated
- [ ] Contrast pairs added for new colour combinations
- [ ] `npm run build` passes
