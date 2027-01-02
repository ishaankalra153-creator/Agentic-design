# Extending the system

Change the smallest thing that solves the need: a prop before a variant, a variant before a component.

## Change an existing component

1. Read its file in `references/components`, including Gotchas and Rules.
2. Search for its class and its name: other components and patterns reuse them.
3. Keep existing props working. A removed or renamed prop needs a person's agreement.
4. Update its props table and examples.
5. Run `npm run manifest` and `npm run check`.

## Add a component

1. `src/components/<name>/`: `<name>.tsx`, `<name>.css`, `index.ts`. Use Base UI for interaction, `ds-<name>` class names and Heroicons through `src/utils/icons.tsx`.
2. Export it from `src/index.ts`.
3. Export props as `export type <Name>Props = { ... }`.
4. Style with tokens only, following [geometry](../foundations/geometry.md). Add `tokens/component/<name>.json` when a value should be themable on its own.
5. Write `references/components/<name>.md` with these sections: When to use, When not to use, Examples, Import, Anatomy, Props, Keyboard, Accessibility, Styling hooks, Gotchas, Rules.
6. Add an example in `site/examples/<name>/`, a page in `site/pages.json` and a preview in `site/Previews.tsx`.
7. Add the name to `scripts/check-docs.mjs`, to the list in `SKILL.md` and to [choosing](choosing-components.md).
8. Run `npm run manifest` and `npm run check`.

## Done means

| Check | How |
| --- | --- |
| Light and dark | Both themes, no new raw colours |
| Keyboard | Every action reachable, focus visible |
| Touch | 44px targets at a 375px width |
| Width | No horizontal scroll at 375px |
| States | Rest, hover, active, focus, disabled, and error or loading where they apply |
| Motion | Only opacity and transform, still works with reduced motion |

## Rules

- `rule/extend-reuse`: compose existing components before writing a new one.
