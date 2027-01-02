# Agent instructions

Before any UI work, load `.agents/skills/design-system/SKILL.md`.

- Edit `tokens/*.json`. Never edit `dist/` or `docs/tokens/reference.md`.
- No hardcoded colours, spacing, radii, shadows, durations or z-indexes in component CSS.
- Update light and dark together.
- Build interactive components on Base UI.
- Run `npm run check` before finishing. Do not weaken a check to make it pass; raise it with a person.

## Icons

Icons come from Heroicons through `src/utils/icons.tsx`. Do not hand-draw paths or use text characters as icons.
