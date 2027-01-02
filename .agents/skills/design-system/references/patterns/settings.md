# Settings and profile

A settings area with preferences that save on change, a profile form that saves on purpose, notifications and security.

<!-- screen: settings both -->

## The problem

Make each change predictable: switches apply now, typed fields wait for Save.

## Reference

Linear's Preferences screen, seen in its public documentation: a settings sidebar, grouped cards, one row per setting with a short hint and the control at the end.

## What is in it

| Part | What it does |
| --- | --- |
| Settings sidebar | Back to app and the account pages |
| Preferences | Select and Switch rows that save at once |
| Profile | Validated fields with a Save bar that appears when something changed |
| Notifications | One switch per kind of event |
| Security | Signed-in devices, and signing them out |
| Delete account | Asks for the email address to be typed |

## Behaviour and states

| Moment | What happens |
| --- | --- |
| Change a preference | Saves, with a short confirmation |
| Edit the profile | Save and Discard appear and stay in view |
| Leave with edits | Asks first; closing the tab warns too |
| Invalid or taken username | Explained under the field; Save is disabled |

## Built from

<!-- uses: settings -->

## Responsive behaviour

Under 48rem the sidebar becomes a list screen, and each page opens over it with a way back.

## Accessibility

- Focus moves to the page heading after navigating.
- Each row's control carries the row title as its label.
- The unsaved-changes bar is a live status.

## Use it

1. Copy `settings.tsx` and `settings.css` from below into one folder, and change the import to your package name.
2. Mount `ToastProvider` once at the app root (see [Installation](/get-started/install)) and remove the default `body` margin. The component and token styles come with the import.
3. Replace:

- The `pages` list and rows: your settings
- `save` and `pref`: your API
- `taken`: a server check for usernames
- The Theme select sets `data-theme` on the page; save the choice and restore it on load

## Code

<!-- source: settings -->
