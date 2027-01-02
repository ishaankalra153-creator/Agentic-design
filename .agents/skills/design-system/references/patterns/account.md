# Account and profile

A profile tab with account settings: personal details edited one at a time, notification switches and logging out.

<!-- screen: account both -->

## The problem

Fix one detail quickly, without a long form that can fail all at once.

## Reference

Airbnb's profile and personal information screens, from general product knowledge: they require signing in, so they were not inspected.

## What is in it

| Part | What it does |
| --- | --- |
| Identity | Who is signed in, with trips, reviews and year joined |
| Next trip | The thing most people came to check |
| Finish your profile | Appears while a detail is missing and opens that field |
| Grouped rows | Account settings and support |
| Personal information | One field per row with Add or Edit |
| Notifications | Switches that apply at once |
| Log out | Confirms first |

## Behaviour and states

| Moment | What happens |
| --- | --- |
| Edit a field | It opens in place; other rows wait until you save or cancel |
| Save something invalid | The error shows under the field |
| Back | Returns to Profile and drops an unsaved edit |
| Change screen | Starts at the top, with focus moved |

## Built from

<!-- uses: account -->

## Responsive behaviour

On wide screens, identity and section navigation sit in a side column beside the chosen section. On a phone it is one column with a large title, grouped rows and a floating tab bar.

## Accessibility

- Each Edit button names its field.
- Inputs use the right type and autofill names.
- Text inputs stay at 16px or more, so iOS does not zoom.

## Use it

1. Copy `account.tsx` and `account.css` from below into one folder, and change the import to your package name.
2. Mount `ToastProvider` once at the app root (see [Installation](/get-started/install)) and remove the default `body` margin. The component and token styles come with the import.
3. Replace:

- `fields` and the initial `info`: your profile
- `save`: your API
- Rows marked "Connect this row": your screens

## Code

<!-- source: account -->
