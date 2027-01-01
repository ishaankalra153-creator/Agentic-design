# Architecture decisions

| # | Decision | Why | Trade-off |
| --- | --- | --- | --- |
| 1 | Three-tier tokens in DTCG JSON | Portable source of truth | A small custom build |
| 2 | Plain CSS with custom properties, no Tailwind or CSS-in-JS | Nothing to configure in consuming apps; themes swap at runtime | Class names are global, so all carry the `ds-` prefix |
| 3 | Own props API over Base UI | Consistent variants; accessibility comes from Base UI | Advanced compositions need Base UI directly |
| 4 | Data-driven `options`, `items`, `groups` props | Hard to assemble incorrectly | Less flexible than compound parts |
| 5 | One folder per component: TSX, CSS, index | Easy to find and delete | Shared CSS lives in `src/styles` |
| 6 | Guidance written once in `.agents/` and rendered by the site | Humans and agents cannot drift apart | Demos and props tables are maintained by hand and checked by a script |
| 7 | Vite single-page site | Small, static, deploys anywhere | No server rendering |
| 8 | Source is consumed directly; not published to npm | First milestone | Add a library build before publishing |

## Second ten components
Accordion, Alert, Avatar, Badge, Popover, Radio Group, Segmented Control, Slider, Textarea, Tooltip: selection, disclosure, status and help, which the first set left to one-off code.

## First ten components
Button, Input, Checkbox, Switch, Select, Dialog, Menu, Tabs, Card, Toast: the parts most application screens need for actions, forms, overlays, navigation, grouping and feedback.
