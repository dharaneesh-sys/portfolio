# Portfolio Refresh — Design (2026-12-16)

## Intent
Bring `dharaneesh-sys/portfolio` current with latest work and polish, without losing the warm-paper hand-drawn identity documented in `DESIGN.md`.

## Findings
- GitHub `main` = 2 commits (2026-08-17). Real latest work is branch `portfolio/improve` @ `9a042a0`, 14 commits ahead, already pushed.
- `src/data/portfolio.json` still lists 4 featured projects from before Aug 2026; skills/bio/`currently` predate FastAPI/PostGIS/Celery, Bun/Hono, and AI work.
- Content is data-driven: `Projects.jsx` renders `projects` (featured, hover mockups) + `otherWork` (simple rows); unknown names fall back to a first-letter icon via `ICON_CFG`.

## Approach (approved)
A + push/merge: content refresh + targeted polish on `portfolio/improve`, keep stack (React 19 + Vite + plain CSS) and design system; then push branch and merge into `main`.

Rejected: full redesign (loses identity, high risk); content-only (leaves stale bio/skills/debt).

## Content curation
- Featured (6): ClutchD (updated full-stack description, link ClutchD-Backend), Lumina Webworks, SecureMailScope, Email Agent, oh-my-openagent-v2, KavachFuzz Lite.
- Other work: jarvis-site, AI Medical Diagnosis Site, Birthday Website, ClutchD Landing, TN Monsoon Dashboard, CityCare, Maths Problem Solver, Hyprland Dots, My-config.
- Excluded: `animal-classifier` and `odysseus` (local-only, no GitHub URL to link).
- Update `bio`, `currently`, `skills` to reflect FastAPI/PostgreSQL/PostGIS/Celery/Redis, Bun/Hono, Docker, security tooling (SecureMailScope, kavachfuzz), TypeScript.
- Add `ICON_CFG` entries for every new featured/other name. Keep copy plain and factual; no invented metrics.

## Polish (bounded)
- Fix known debt only if trivial: `BeliefCarousel` inline `vh` -> `dvh` (see DESIGN.md Accepted Debt).
- No layout redesign, no new dependencies, no framework/CSS-framework change.

## Verification
`npm run build` + `npm run lint` clean; dev/preview screenshots desktop + mobile checked for overflow and project list rendering.
