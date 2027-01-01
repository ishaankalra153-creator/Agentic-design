# Research notes

What was read, and what was taken from it. Only public pages and search results were used; nothing was copied.

| Reference | How it was read | Taken into this system |
| --- | --- | --- |
| [emilkowalski/skills](https://github.com/emilkowalski/skills) | Cloned; design engineering skill and recipes read | Easing, durations, press scale, hover gating, reduced motion, transform origin, no keyboard animation |
| [Vercel: teaching agents product design](https://vercel.com/blog/teaching-agents-product-design-at-vercel) | Summary of the article | One routing skill, focused references, stable rule IDs, lint only what code can detect |
| [Supabase design system](https://supabase.com/design-system) | Summary of the landing page only | Sidebar grouped into getting started, foundations, patterns, components; search shortcut |
| [Mentha](https://www.mintlify.design/) (primary reference for the docs site) | Read in a browser: the page index, the Button page in full, parts of Dialog, Select, Color and For agents; screenshots of Button, Color and the navigation | Page anatomy (summary, playground, titled examples with code, import, anatomy, one props table, accessibility, styling hooks, gotchas, patterns), copy page, Markdown endpoints and llms.txt, previous and next links. Its content and code were not copied |
| [Base UI](https://base-ui.com/) | Documentation shipped in the package | Component anatomy and data attributes |

## Differences from Mentha
- No per-part className contract or custom lint preset; our components expose fewer parts.
- No installable skill endpoint; the skill is copied from the repository.
- Fewer components (thirty).

## Not reviewed
- The X post in the brief could not be retrieved.
- Supabase was read only as a summary of its landing page.
- Most Mentha component pages were not opened.

## Visual pass
Drawn from Mentha, a PDF of interface references and [Emil Kowalski's design engineering skill](https://github.com/emilkowalski/skills): a ladder of surfaces with raised panels inside recessed trays, layered shadows with a half-pixel ring in place of solid borders, tactile controls (sheened buttons, a recessed switch with a raised knob, a sliding segmented thumb), tight semibold headings over muted text, and short ease-out motion that starts from the trigger. The colour, mark and drawings are our own.
