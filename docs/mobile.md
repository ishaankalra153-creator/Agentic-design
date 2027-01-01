# Mobile

Components for iOS and Android apps built with web technology, such as mobile web, PWAs and web views. They follow Apple's Human Interface Guidelines and Material 3 in layout and behaviour, and share this system's colour, type and motion tokens. They are not SwiftUI or Jetpack Compose code.

## Choosing a platform

Set it once at the root. Any component also takes a `platform` prop.

```tsx
<PlatformProvider platform="android">
  <App />
</PlatformProvider>
```

## Coverage

| Need | iOS | Android | Component |
| --- | --- | --- | --- |
| Screen header | Navigation bar | Top app bar | Top Bar |
| Top-level navigation | Tab bar | Navigation bar | Tab Bar |
| Short task | Sheet with detents | Modal bottom sheet | Bottom Sheet |
| Item actions | Action sheet | Bottom sheet list | Action Sheet |
| Decisions | Alert | Dialog | Alert Dialog |
| Main action | In the top bar | Floating action button | Fab (Android only) |
| Side navigation | Not typical | Navigation drawer | Drawer |
| On and off, choices | Switch, segmented control | Switch, segmented button | Switch, Segmented Control |
