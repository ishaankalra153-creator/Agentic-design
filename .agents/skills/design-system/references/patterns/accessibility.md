# Accessibility

- `rule/a11y-keyboard`: everything works with a keyboard, with a visible focus ring (`ds-focusable`).
- `rule/a11y-name`: every control has an accessible name.
- Text contrast is at least 4.5:1, and control boundaries and focus rings at least 3:1; `npm run validate` checks the listed pairs.
- Nothing is available only on hover.
- Base UI provides roles and focus management. Do not override them.
- Automated checks do not replace testing with a screen reader, which has not yet been done.
