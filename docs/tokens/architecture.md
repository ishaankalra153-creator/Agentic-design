# Token architecture

## Three tiers

```mermaid
flowchart LR
  accTitle: Token tiers
  accDescr: Primitive tokens feed semantic tokens, which feed component tokens, which style components
  P["Primitive<br/>raw values<br/>color.pink.600"] --> S["Semantic<br/>intent<br/>color.bg.primary.rest"] --> C["Component<br/>usage<br/>button.primary.bg.rest"] --> UI["Component CSS"]
```

| Tier | Answers | May reference | Lives in |
| --- | --- | --- | --- |
| Primitive | What values exist? | Nothing. Raw values only | `tokens/primitive/` |
| Semantic | What is this value for? | Primitives | `tokens/semantic/` |
| Component | Where does this component use it? | Semantic; primitives for dimensions only | `tokens/component/` |

Why three: a rebrand edits primitives or one semantic mapping; a new theme supplies one semantic file; a single component can change without touching the others.

## Dependency rules

1. References point downward only.
2. A token never references another token in its own tier. This keeps every chain at most three links and rules out cycles.
3. Colour, shadow, layer, duration and easing reach components through the semantic tier, because they change with theme or user preference or must stay globally ordered.
4. Component CSS reads component tokens. Where a component has none for something (such as typography), it reads semantic tokens. It never reads primitives and never hardcodes a value.

Rules 1 to 3 are enforced by `npm run validate`. Rule 4 needs a CSS linter, to be added with the first component.

## One chain, end to end

```mermaid
flowchart TD
  accTitle: One token chain
  accDescr: The primary button background resolves to a different pink in light and dark
  A["button.primary.bg.rest"] --> B["color.bg.primary.rest"]
  B -->|light| L["color.pink.600"]
  B -->|dark| D["color.pink.400"]
```

```css
--ds-button-primary-bg-rest: var(--ds-color-bg-primary-rest);
--ds-color-bg-primary-rest: var(--ds-ref-color-pink-600);
--ds-ref-color-pink-600: oklch(...);
```

The build keeps references as `var()` chains, so a theme swap happens in the browser.

## Theming

`theme.light.json` and `theme.dark.json` implement the same set of token names, and the validator fails if they differ. Components never check which theme is active.

To add a theme (for example high contrast): copy a theme file, change only the references, add its name to `scripts/lib.mjs` and a selector block to `scripts/build.mjs`.

Custom properties resolve where they are declared. Component tokens are therefore declared on `:root, [data-theme]`, so that a dark panel inside a light page gets dark components.

## Scaling

- **New brand:** add a ramp and repoint `color.*.primary.*`.
- **Density:** repoint `size.control.*` and `space.*` under a `data-density` selector.
- **Other platforms:** sources follow the W3C Design Tokens (DTCG) `$value` / `$type` shape, so a tool such as Style Dictionary can be added later. References in source are the contract.

## Decisions to revisit

| Decision | Why | To change |
| --- | --- | --- |
| Pink is primary | A recognisable brand hue, kept apart from destructive red | Repoint the `primary` tokens |
| OKLCH colour | Even perceived lightness across ramps | Needs a modern browser |
| No dependencies in the build | Small and readable | Adopt Style Dictionary when a second platform appears |
