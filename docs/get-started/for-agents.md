# For agents

Every page is plain Markdown, generated from the same files this site renders, so an agent reads the same prop tables you do.

## Endpoints

| Address | Contents |
| --- | --- |
| `/llms.txt` | Index of all pages |
| `/llms-full.txt` | Every page in one file |
| `/components/button.md` | One page, with example code inlined; the same pattern works for every page |

Fetch with `curl` rather than a tool that summarises, because a summary drops prop tables.

## The skill in the repository

`.agents/skills/design-system/SKILL.md` routes a task to the few references it needs. Copy that folder into your project, then add this to `AGENTS.md`:

```text
UI in this repo uses agentic-design. Read .agents/skills/design-system/SKILL.md
before writing JSX or CSS, and use existing components and tokens.
```

The skill links to token docs under `docs/tokens/` in this repository.

## Checks

`npm run check` validates tokens and contrast, lints stylesheets, confirms every declared prop is documented, and type checks. Rules it cannot detect are listed on each page as `rule/...` IDs for review.
