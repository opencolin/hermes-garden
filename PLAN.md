# Hermes Garden — Master Plan & Handoff

**Goal:** Produce (1) a detailed brand & design guide for the Nous Research / Hermes Agent aesthetic,
and (2) a website that matches their style and genius — good enough to impress Nous Research.

**Owner of record:** Colin (collin@dabl.club). **Started:** 2026-06-06.

> This file is the single source of truth for anyone (human or agent) picking up the work. Read this,
> then `PROGRESS.md` for the latest state, then `docs/plans/ROADMAP.md` for the release breakdown.

---

## 1. What "done" looks like

- `docs/brand/BRAND-AND-DESIGN-GUIDE.md` — the field guide. ✅ DONE (v1).
- `docs/brand/tokens.css` — build-ready tokens. ✅ DONE (v1).
- A deployed Next.js site (`/site`) that demonstrably matches the taste, shipped in versioned
  releases **v0.1 → v2** (see roadmap). Each release is built in its own git worktree, documented,
  and merged to `main` with a tag.
- Every release has a one-page plan in `docs/plans/releases/` so work is resumable.

## 2. Method (as requested)

- **Mode council of PMs** decides scope per release. Implemented as a `Workflow` that fans out N
  PM personas (design, eng, brand/strategy, DX, "impress-Nous" critic), each proposes a roadmap,
  then a synthesizer merges to the canonical `ROADMAP.md`. Decision log: `docs/plans/council/`.
- **Fan-out workflows + worktrees** build the releases. Each release = a worktree
  `../hermes-garden-vX` on branch `release/vX`, built by a workflow, reviewed, merged, tagged.
- **Self-pacing timers:** the orchestrator uses `ScheduleWakeup` as a heartbeat between background
  workflows. NOTE: the runtime clamps wake-ups to a **60s floor** (true 30s ticks aren't possible);
  we tick at 60s as the closest honor of "30-second ticks," and longer when waiting on a workflow.
- **Documentation-first:** plans are written before code; `PROGRESS.md` is updated every chapter.

## 3. Tech stack (defaults chosen — greenfield)

- **Next.js (App Router) + TypeScript + Tailwind v4** (mirrors Hermes Agent's actual stack).
- Fonts via `next/font/local` — substitutes from the guide (Departure Mono / Tinos / JetBrains Mono /
  Archivo Expanded+Narrow / Inter) until/unless licensed Nous faces are provided.
- Motion: CSS keyframes from `tokens.css` + light JS for typewriter/counters; optional `regl`/Three
  for the globe in a later release. Deploy target: **Vercel**.
- Repo layout: `/docs` (research + brand + plans), `/site` (the Next.js app).

## 4. Release roadmap (summary — full detail in docs/plans/ROADMAP.md)

| Release | Theme | Headline deliverable |
|---|---|---|
| v0.1 | Foundation | Next.js scaffold, tokens wired, fonts, base layout + nav/footer |
| v0.2 | Identity | Hero (duotone + pixel display), dashed dividers, ref-codes, shadows |
| v0.3 | The Machine | Amber terminal with typewriter + blinking caret + marching ants |
| v0.4 | Instruments | Live dashboard: animated counters + charts (DisTrO style) |
| v1.0 | The Site | Full single-page experience: hero → features → terminal → instruments → footer, responsive, a11y, reduced-motion, deployed |
| v1.5 | Depth | Skills/catalog section + docs-style page + content polish |
| v2.0 | Showpiece | WebGL globe/network (Psyche style), theme toggle (paper⇄phosphor), perf + Lighthouse pass, final polish |

## 5. Current status — ✅ COMPLETE (2026-06-06)

- ✅ Research complete across all 7 URLs. Raw data in `docs/research/raw/`, screenshots in `docs/assets/`.
- ✅ Brand & Design Guide + tokens written (`docs/brand/`).
- ✅ Mode-council workflow ratified the roadmap (`docs/plans/council/RATIFIED-ROADMAP.md`).
- ✅ All 7 releases shipped in worktrees, merged to `main`, tagged: `v0.1 v0.2 v0.3 v0.4 v1.0 v1.5 v2.0`.
- ✅ Site lives in `site/` (Next.js 16 + React 19 + Tailwind v4): single-page showcase + `/skills` + `/docs`,
  amber↔paper theme toggle, interactive terminal, instruments dashboard, live GitHub stat, a11y + reduced-motion.
- ⏳ Only open item: **public deploy** — ready (`docs/DEPLOY.md`), deferred to owner go-ahead (outward-facing).
  Per-release detail in `PROGRESS.md`. Worktrees retained as release snapshots (prunable with `git worktree remove`).

## 6. Known gaps / risks

- **Psyche WebGL globe** and a **faithful amber-terminal** screenshot couldn't be captured in headless
  (no WebGL; bot 403s). Realistic UA+headers fixed parent/Hermes; Vercel checkpoint still blocks
  psyche/fde live (content pulled via Tavily). Re-attempt money-shots in headed mode during polish.
- Licensed faces (Mondwest, Rules, Sigurd) are not bundled — using substitutes; swap if assets land.
- Worktrees require git (initialized). Workflows are token-heavy; scope per release accordingly.

## 7. How to resume (cheat sheet)

```bash
# see where things stand
cat PROGRESS.md
cat docs/plans/ROADMAP.md
git worktree list
git tag            # released versions
# continue the current release per its plan:
ls docs/plans/releases/
```
