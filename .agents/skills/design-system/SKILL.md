---
name: design-system
description: Use whenever building or reviewing UI with this design system (the agentic-design package) - choosing or using a component, laying out a screen, styling, adding tokens or components, integrating it into another project, or checking accessibility, motion or responsive behaviour.
---

# Design system skill

## How to work

1. Pick the mode: **Implement** (write UI), **Review** (report only, change nothing), **Extend** (add tokens or components), **Integrate** (use it in another project).
2. Read only what the task needs, using the table below.
3. Use existing components and tokens. Do not re-create one.
4. In this repository, finish with `npm run check`.

| Task | Read |
| --- | --- |
| Which component? | [choosing](references/guidelines/choosing-components.md) |
| One component's props, states, keyboard and limits | `references/components/<name>.md` |
| All components as data | [manifest.json](manifest.json) |
| Sizes, spacing, corners, alignment | [geometry](references/foundations/geometry.md) |
| A whole screen | the closest file under Patterns |
| Change or add a component | [extending](references/guidelines/extending.md) |
| Another project | [integration](references/guidelines/integration.md) |

## Architecture

```
tokens/primitive  ->  tokens/semantic  ->  tokens/component   (DTCG JSON)
                               |
                        dist/tokens.css                       (generated, never edit)
                               |
src/components/<name>/{<name>.tsx, <name>.css, index.ts}      (Base UI behaviour)
                               |
src/index.ts                                                  (the only public entry)
```

Component CSS reads semantic or component tokens, never primitives. Themes switch with `data-theme`.

## Always

- Import from the package entry, not from a component file.
- Colours, spacing, radii, shadows, type, motion and layers come from tokens.
- One primary button per view.
- Every control has an accessible name; state is never shown by colour alone.
- Check light, dark and a 375px touch screen.

## Never

- Restyle `.ds-*` classes from outside the component.
- Hand-draw icons or use text characters as icons.
- Write a z-index number or `transition: all`.
- Weaken a check to make it pass.

## Components
- [accordion](references/components/accordion.md): Shows headings and reveals their content on demand, in place.
- [alert](references/components/alert.md): A message that stays in the page next to what it is about.
- [avatar](references/components/avatar.md): A person or team, shown as a picture or initials.
- [badge](references/components/badge.md): A small static label for status or category.
- [breadcrumb](references/components/breadcrumb.md): Shows where the current page sits and lets people go back up.
- [button](references/components/button.md): Starts an action: saving, sending, creating or deleting.
- [card](references/components/card.md): Groups related content and its actions on one surface.
- [checkbox](references/components/checkbox.md): Includes or excludes an option.
- [combobox](references/components/combobox.md): A text field that filters a list, for picking one or several values from many.
- [dialog](references/components/dialog.md): A modal task or decision.
- [drawer](references/components/drawer.md): A panel that slides from an edge for a task or detail that keeps the page in view.
- [empty-state](references/components/empty-state.md): Explains why an area is empty and offers the next step.
- [input](references/components/input.md): A single line of text with its label, help text and error message wired together.
- [menu](references/components/menu.md): A list of actions that opens from a button.
- [number-field](references/components/number-field.md): A numeric input with buttons to step the value, and locale-aware formatting.
- [pagination](references/components/pagination.md): Moves through a list that is split into pages.
- [popover](references/components/popover.md): A small non-modal panel anchored to the control that opened it.
- [filter-chip](references/components/filter-chip.md): A pill that switches a filter on, or shows an applied one with a remove button.
- [progress](references/components/progress.md): Shows how far a task has got, or that it is still running.
- [radio-group](references/components/radio-group.md): Exactly one choice from a short list, with every option visible.
- [segmented-control](references/components/segmented-control.md): Picks one of a few options that change how the same content is shown.
- [select](references/components/select.md): Picks one value from a list that is too long to show in full.
- [skeleton](references/components/skeleton.md): A placeholder in the shape of content that has not arrived yet.
- [slider](references/components/slider.md): Picks a number from a range by dragging or with the keyboard.
- [switch](references/components/switch.md): Turns one setting on or off, effective immediately.
- [table](references/components/table.md): Rows of records with shared columns, with sorting, selection, loading and empty states.
- [tabs](references/components/tabs.md): Switches between sibling panels of content without leaving the page.
- [textarea](references/components/textarea.md): Several lines of text, with the same label, help and error model as Input.
- [toast](references/components/toast.md): A short report on something that just happened, shown briefly in a corner.
- [toggle-group](references/components/toggle-group.md): A row of buttons that stay pressed, for switching options on and off.
- [tooltip](references/components/tooltip.md): A short label for a control, shown on hover and keyboard focus.
- [button-group](references/components/button-group.md): Joins related buttons into one control.
- [code-block](references/components/code-block.md): Code with copy, wrap, line marks and expand.
- [command](references/components/command.md): A searchable list of actions and destinations in a modal.
- [kbd](references/components/kbd.md): A keyboard key or shortcut.
- [otp-input](references/components/otp-input.md): One box per character for a one-time code.
- [spinner](references/components/spinner.md): A turning ring for waits of unknown length.
- [steps](references/components/steps.md): Ordered steps, with or without progress.
- [tree](references/components/tree.md): Folders and pages that open in place.
- [chart](references/components/chart.md): Stacked bars or lines with a tooltip and totals.
- [image-view](references/components/image-view.md): A picture with caption, states and zoom.
- [middle-truncate](references/components/middle-truncate.md): One line cut in the middle.
- [collapsible](references/components/collapsible.md): One region that opens and closes.
- [date-range-picker](references/components/date-range-picker.md): Quick ranges beside a calendar.
- [color-picker](references/components/color-picker.md): A hex field with a picker.
- [scroll-area](references/components/scroll-area.md): A scrolling region with a thin scrollbar.
- [divider](references/components/divider.md): A hairline between groups.
- [link](references/components/link.md): Navigation to another page or site.

## Mobile
Set the platform with `PlatformProvider`. See [mobile overview](../../../docs/mobile.md).
- [top-bar](references/components/top-bar.md)
- [tab-bar](references/components/tab-bar.md)
- [bottom-sheet](references/components/bottom-sheet.md)
- [action-sheet](references/components/action-sheet.md)
- [alert-dialog](references/components/alert-dialog.md)
- [fab](references/components/fab.md)
- [list](references/components/list.md)
- [search-bar](references/components/search-bar.md)
- [snackbar](references/components/snackbar.md)
- [wheel-picker](references/components/wheel-picker.md)
- [date-picker](references/components/date-picker.md)
- [time-picker](references/components/time-picker.md)
- [menubar](references/components/menubar.md): A row of menus for an application with many commands, as in a desktop editor.
- [hover-card](references/components/hover-card.md): A preview of what a link leads to, shown on hover or keyboard focus.
- [toolbar](references/components/toolbar.md): A set of related controls with one tab stop, moved through with arrow keys.
- [meter](references/components/meter.md): A reading within a known range, such as storage or quota. Progress is for work under way.
- [file-upload](references/components/file-upload.md): A drop zone with a real file input, a list of chosen files and clear limits.
- [tag-input](references/components/tag-input.md): A field for a short list of free-text values, such as labels or email addresses.
- [rating](references/components/rating.md): A score out of five: pick one, or show an average.
- [stat](references/components/stat.md): A headline number with its label and how it changed.
- [timeline](references/components/timeline.md): Events in order, such as an order history or an activity feed.
- [description-list](references/components/description-list.md): Labelled facts about one thing, such as a booking or an invoice.

## Foundations
- [color](references/foundations/color.md)
- [geometry](references/foundations/geometry.md)
- [icons](references/foundations/icons.md)
- [interaction](references/foundations/interaction.md)
- [focus](references/foundations/focus.md)
- [layout](references/foundations/layout.md)
- [motion](references/foundations/motion.md)
- [radius-border-elevation](references/foundations/radius-border-elevation.md)
- [spacing-and-sizing](references/foundations/spacing-and-sizing.md)
- [typography](references/foundations/typography.md)

## Patterns
Complete screens. Start from one before composing your own.
- [explore](references/patterns/explore.md): code in `site/examples/patterns/explore.tsx`
- [place-search](references/patterns/place-search.md): code in `site/examples/patterns/place-search.tsx`
- [search-filters](references/patterns/search-filters.md): code in `site/examples/patterns/search-filters.tsx`
- [listing](references/patterns/listing.md): code in `site/examples/patterns/listing.tsx`
- [booking](references/patterns/booking.md): code in `site/examples/patterns/booking.tsx`
- [trips](references/patterns/trips.md): code in `site/examples/patterns/trips.tsx`
- [saved-lists](references/patterns/saved-lists.md): code in `site/examples/patterns/saved-lists.tsx`
- [inbox](references/patterns/inbox.md): code in `site/examples/patterns/inbox.tsx`
- [file-selection](references/patterns/file-selection.md): code in `site/examples/patterns/file-selection.tsx`
- [members](references/patterns/members.md): code in `site/examples/patterns/members.tsx`
- [issue-tracker](references/patterns/issue-tracker.md): code in `site/examples/patterns/issue-tracker.tsx`
- [create-issue](references/patterns/create-issue.md): code in `site/examples/patterns/create-issue.tsx`
- [command-menu](references/patterns/command-menu.md): code in `site/examples/patterns/command-menu.tsx`
- [project-detail](references/patterns/project-detail.md): code in `site/examples/patterns/project-detail.tsx`
- [data-views](references/patterns/data-views.md): code in `site/examples/patterns/data-views.tsx`
- [cycle-dashboard](references/patterns/cycle-dashboard.md): code in `site/examples/patterns/cycle-dashboard.tsx`
- [first-run](references/patterns/first-run.md): code in `site/examples/patterns/first-run.tsx`
- [settings](references/patterns/settings.md): code in `site/examples/patterns/settings.tsx`
- [account](references/patterns/account.md): code in `site/examples/patterns/account.tsx`
- [what earns a place](references/patterns/overview.md)

## Guidelines
- [choosing components](references/guidelines/choosing-components.md)
- [integration](references/guidelines/integration.md)
- [extending](references/guidelines/extending.md)
- [accessibility](references/guidelines/accessibility.md)
- [forms](references/guidelines/forms.md)
- [overlays](references/guidelines/overlays.md)
- [feedback](references/guidelines/feedback.md)
- [loading-empty-error](references/guidelines/loading-empty-error.md)

## Tokens
Read [naming](../../../docs/tokens/naming.md) and [extending](../../../docs/tokens/extending.md). Token categories are covered by the foundation files above.

If no rule covers a case, say so and propose one. Do not turn a single example into a rule without a person agreeing.
