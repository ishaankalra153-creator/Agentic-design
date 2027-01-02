# Icons

Every icon is a [Heroicons](https://heroicons.com) glyph (MIT, by Tailwind Labs), exported from the package under a name that says what it means.

<!-- demo: icons -->

## Two cuts

- `solid` (default): the 16px cut, for buttons, menus, list rows and text.
- `outline`: the 24px cut, for tab bars, empty states and toggles that fill when on.

```tsx
<SearchIcon />
<HeartIcon variant="outline" />
```

## Using your own

Import other glyphs from `@heroicons/react` so the set stays consistent. Use `currentColor`, size it with `--ds-size-icon-md`, and hide decorative icons with `aria-hidden="true"`.

## Rules

- `rule/icon-label`: an icon-only control has an `aria-label`.
- `rule/icon-meaning`: never rely on an icon or colour alone for meaning.
