# Portfolio Refresh Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or executing-plans. Steps use checkbox (`- [ ]`) syntax.

**Goal:** Update portfolio with latest projects and targeted polish on branch `portfolio/improve`, then merge to `main`.

**Architecture:** Content lives in `src/data/portfolio.json`; `src/components/Projects.jsx` renders featured/other lists with `ICON_CFG` icons. No stack change.

**Tech Stack:** React 19, Vite 8, plain CSS, oxlint.

**Spec:** `docs/superpowers/specs/2026-12-16-portfolio-refresh-design.md`

## Global Constraints
- Keep `DESIGN.md` tokens/identity; no new dependencies; no redesign.
- Every project entry links to a real `github.com/dharaneesh-sys/...` URL; no invented metrics or claims.
- Use `env -u GITHUB_TOKEN` for `gh`/`git` network ops (env token is invalid; keyring account works).

## Review Focus
- New featured names missing from `ICON_CFG` render as bare first letters — check every name.
- Longer project list overflows the mockup canvas on mobile — screenshot at 390px.
- Stale/duplicate copy (old ClutchD, CityCare featured) must not remain duplicated in both lists.

---

### Task 1: Content refresh in portfolio.json
**Files:** Modify `src/data/portfolio.json` (projects, otherWork, skills, bio, currently)
- [ ] Replace projects/otherWork per spec curation; verify each URL with `env -u GITHUB_TOKEN gh repo view`.
- [ ] Update skills/bio/currently factually.
- [ ] `node -e "JSON.parse(require('fs').readFileSync('src/data/portfolio.json','utf8'))"` passes.

### Task 2: Icons + vh debt
**Files:** Modify `src/components/Projects.jsx` (ICON_CFG), `src/components/BeliefCarousel.jsx` if it uses inline `vh`
- [ ] Add ICON_CFG entry per new project name (single char, existing palette style).
- [ ] Change inline `*100vh` height to `*100dvh` if present; no other component changes.

### Task 3: Verify
- [ ] `npm run build` exit 0; `npm run lint` clean.
- [ ] Preview screenshots desktop (1280) + mobile (390): projects section, no horizontal overflow, icons render.

### Task 4: Ship (orchestrator, after verification)
- [ ] Commit on `portfolio/improve`; `env -u GITHUB_TOKEN git push origin portfolio/improve`.
- [ ] Merge `portfolio/improve` into `main`, push `main`; verify `gh repo view` pushedAt updates.
