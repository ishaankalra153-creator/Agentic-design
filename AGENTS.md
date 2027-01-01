# Rules for agents

- Edit `tokens/*.json`. Never edit `dist/` or `docs/tokens/reference.md`.
- Read `docs/tokens/naming.md` before adding any token.
- No hardcoded colours, spacing, radii, shadows, durations or z-indexes in component code.
- Update light and dark together.
- Run `npm run build` before finishing. Do not weaken a validator rule to make it pass; raise it with a person.
- Build components only on Base UI, and only on these tokens.
