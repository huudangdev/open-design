# AGENTS.md — apps/final-flow-board

This directory contains the standalone, dedicated source code for the **Finviet HĐĐT & CKS — Final Flow Board** extracted from project `"Dựa Vào Fig Hãy Tạo Ra"`.

## Directory sitemap
- `index.html`: Entry point for the interactive Final Flow Board.
- `final-flow-board.html`: Interactive master board with demo flow execution, viewport panning/zooming, and step sidebar.
- `flow-screens-board.html`: Full flow screens board rendering 1:1 Figma Design System components.
- `screen-view.html`: Standalone single screen view container.
- `_ds/`: Embedded Design System assets, fonts, tokens, and React bundle (`onboarding-cks-h-t-design-system-fe299226-f0a2-4bae-920b-7595c15ca406`).
- `brand-spec.md`: Finviet brand and design specifications.
- `Fastboy.fig`: Original binary Figma file.

## Development & Usage
- Serve locally on port 3334:
  `pnpm --filter @open-design/final-flow-board dev` or run `npx vite --port 3334` inside `apps/final-flow-board`.
- All future edits, additions, screen enhancements, and flow connections for project `"Dựa Vào Fig Hãy Tạo Ra"` must be performed inside `apps/final-flow-board/`.
