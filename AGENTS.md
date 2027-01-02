# Agent instructions

Before any UI work, load `.agents/skills/design-system/SKILL.md`. It says which file to read for the task.

- Components: `src/components/<name>`; public entry `src/index.ts`; data form in `.agents/skills/design-system/manifest.json`.
- Edit `tokens/*.json`. Never edit `dist/`, `docs/tokens/reference.md` or `manifest.json` (`npm run manifest` writes it).
- No hardcoded colours, spacing, sizes, radii, shadows, durations or z-indexes in component CSS. Formulas: `references/foundations/geometry.md`.
- Update light and dark together.
- Build interactive components on Base UI.
- Run `npm run check` before finishing. Do not weaken a check to make it pass; raise it with a person.

## Icons

Icons come from Heroicons through `src/utils/icons.tsx`. Do not hand-draw paths or use text characters as icons.
