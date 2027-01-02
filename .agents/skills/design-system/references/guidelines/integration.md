# Using it in another project

The package ships TypeScript and CSS source and is not on npm. It needs React 19 and a bundler that compiles TypeScript and imports CSS, such as Vite.

## Install

```bash
npm install github:ishaankalra153-creator/Agentic-design @fontsource-variable/geist
```

## Set up once

```tsx
import '@fontsource-variable/geist';
import { ToastProvider, TooltipProvider, Button } from 'agentic-design';

export function Root() {
  return (
    <TooltipProvider>
      <ToastProvider>
        <Button>Save</Button>
      </ToastProvider>
    </TooltipProvider>
  );
}
```

- Importing from `agentic-design` loads the tokens and base styles. Each component loads its own CSS.
- `ToastProvider` is needed before `useToast`. `TooltipProvider` shares tooltip delay.
- `PlatformProvider platform="ios" | "android"` sets the look of mobile components.
- Dark mode: set `data-theme="dark"` on `<html>` or any subtree.
- Next.js: add `transpilePackages: ['agentic-design']` to the Next config.

## Keep it intact

- Lay out with the spacing tokens, for example `gap: var(--ds-space-gap-lg)`.
- Do not override `.ds-*` classes. Change a token, or add a variant in this repository.
- Do not copy one component's CSS into your app.
- To rebrand, override semantic tokens (`--ds-color-bg-primary-rest` and its states) in both themes, then check contrast.

## Tell your agent

Add this to the consuming project's `AGENTS.md`:

```md
UI uses the agentic-design package. Before writing UI, read
node_modules/agentic-design/.agents/skills/design-system/SKILL.md
and follow it. Do not add another component library or hardcode colours or sizes.
```

## Rules

- `rule/integration-no-override`: never restyle `.ds-*` classes from the consuming app.
