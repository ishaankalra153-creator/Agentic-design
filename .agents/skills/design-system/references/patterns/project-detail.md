# Project overview

What a project is, how it is going and what is left, with properties editable in place.

<!-- screen: project-detail both -->

## The problem

Status questions interrupt people. One page should answer them.

## Design decisions

| Choice | Why |
| --- | --- |
| Summary strip first | Health, progress and target answer most visits |
| Health is a word and a dot | Readable without colour |
| Properties apart from narrative | Facts are scanned, prose is read |
| Milestones hold their tasks | Progress is computed, never typed |

## Desktop and phone

| Part | Desktop | Phone |
| --- | --- | --- |
| Properties | Side column, always editable | Summary rows; edit in a sheet |
| Post update | Button by the title | Pinned to the bottom |
| Sections | Overview, Updates and Resources tabs | The same tabs |
| Breadcrumb | Shown | Replaced by back |

## Behaviour and states

| Moment | What happens |
| --- | --- |
| Tick a task | Milestone and total progress update |
| Change a property | Saves at once with a toast |
| Post an update | Becomes the latest |
| No resources | Says what to add |

## Built from

<!-- uses: project-detail -->

## Accessibility

- Tasks are checkboxes.
- The progress bar is labelled with the counts.
- Tabs follow the keyboard pattern.

## Reference

Linear's project overview and updates, from its public documentation and general product knowledge.

## Use it

1. Copy `project-detail.tsx` and `project-detail.css` from below into one folder, and change the import to your package name.
2. Mount `ToastProvider` once at the app root (see [Installation](/get-started/install)) and remove the default `body` margin. The component and token styles come with the import.
3. Replace:

- `initialMilestones` and `updates`: your project
- `set`: your API
- The Resources tab: your links

## Code

<!-- source: project-detail -->
