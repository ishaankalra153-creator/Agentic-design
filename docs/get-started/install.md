# Install

The package ships as TypeScript source from GitHub, for bundlers such as Vite that compile it.

## Step 1. Add the package

```bash
npm install github:ishaankalra153-creator/Agentic-design
```

React 19 is a peer dependency. Base UI is installed with the package.

## Step 2. Render a component

Importing from the package also loads the tokens and base styles.

```tsx
import { Button } from 'agentic-design';

export default function App() {
  return <Button>Create project</Button>;
}
```

## Step 3. Set the theme

Light is the default. Set `data-theme` on the root, or on any subtree.

```html
<html data-theme="dark">
```

## Step 4. Fonts (optional)

The tokens name Geist and fall back to system fonts. To ship Geist, install and import it once.

```bash
npm install @fontsource-variable/geist @fontsource-variable/geist-mono
```

## Step 5. Toasts

Wrap the app once so `useToast` works.

```tsx
import { ToastProvider } from 'agentic-design';

<ToastProvider>
  <App />
</ToastProvider>
```
