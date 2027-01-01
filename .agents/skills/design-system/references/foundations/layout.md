# Layout and responsive behaviour

Breakpoints: sm 640, md 768, lg 1024, xl 1280, 2xl 1536. Containers: dialog 480, prose 720, page 1200.

## Constraints
- `rule/layout-mobile-first`: design the narrow layout first and add columns as width allows.
- Use a fluid grid such as `repeat(auto-fit, minmax(16rem, 1fr))`, with `gap` from spacing tokens.
- Page gutters are `space.inset.md` on phones and `space.inset.xl` on desktop.
- Respect `env(safe-area-inset-*)` for anything fixed to an edge.
- `rule/layout-input-method`: adapt to pointer type, not only width.

## Scope
These components are React DOM components. They cover desktop and mobile web, including web views. React Native would reuse the tokens but needs its own components.
