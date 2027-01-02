# Members and invitations

Who has access, what they can do, who has been invited and how many seats are left.

<!-- screen: members both -->

## The problem

Let an admin add, change and remove people without making a mistake that locks the team out.

## Reference

Linear's Manage members page and invitation flow, from its public documentation: search and filter above the list, invite several addresses at once with a role and teams, and a reusable invite link.

## What is in it

| Part | What it does |
| --- | --- |
| Seats | One segment per seat, joined and invited apart, and what to do when none are left |
| Search and role filter | Apply to members and invitations |
| Tabs | Members and pending invitations, each with a count |
| Rows | Person, last active, inline role and an actions menu |
| Invite dialog | Several addresses, a role, teams and an invite link |

## Behaviour and states

| Moment | What happens |
| --- | --- |
| Only one admin | Their role and removal are disabled, with the reason |
| Invite | Addresses are checked together: format, duplicates and seats |
| Change a role or revoke | Applies at once, with Undo |
| Remove or leave | Confirms first, and says what is kept |
| Expired invitation | Marked, with Resend |

## Built from

<!-- uses: members -->

## Responsive behaviour

Under 34rem of width, last active is hidden and row controls wrap under the name.

## Accessibility

- Each role menu and action button names the person it changes.
- Invitation errors are tied to the field.
- The invite form submits with the keyboard.

## Use it

1. Copy `members.tsx` and `members.css` from below into one folder, and change the import to your package name.
2. Mount `ToastProvider` once at the app root (see [Installation](/get-started/install)) and remove the default `body` margin. The component and token styles come with the import.
3. Replace:

- `seats`: your plan limit
- The sample members and invitations: your data
- The handlers in `send`, the role menu and the removal dialog: your API

## Code

<!-- source: members -->
