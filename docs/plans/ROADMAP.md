# Roadmap — Hermes Garden site (v0.1 → v2)

Status: **RATIFIED v0.1 (2026-06-06) by the mode-council Chair.** Supersedes the draft below;
canonical ratified roadmap lives in `docs/plans/council/RATIFIED-ROADMAP.md`. Each release gets a
detailed plan in `docs/plans/releases/vX.md` before its worktree is built.

> Council resolutions (full rationale in the ratified roadmap):
> - **Q1 → SINGLE-PAGE** showcase + exactly two real routes (`/skills` catalog, `/docs` reader). No more.
> - **Q2 → BLUE PAPER LEADS the frame; AMBER TERMINAL is the co-equal identity and the emotional
>   climax — it MUST appear at the first fold break, not buried mid-scroll.** (Critic's amber-dominance
>   evidence is honored as disproportionate visual weight + early reveal, staged as an act break.)
> - **Q3 → SVG arc-map is the canonical instrument (v0.4).** WebGL globe is a perf-gated v2 stretch
>   behind a hard budget (dynamic import, SSR SVG fallback, zero console errors, zero CLS, reduced-motion
>   still); it is never a dependency.
> - **Q4 → SUBSTITUTES ONLY** (free/OFL, self-hosted, swap-seam). The pixel face must be a genuine
>   bitmap face that reads as PIXELS — NOT "Departure Mono". No unlicensed commercial faces.

## Principles (the bar)

- Every release is shippable and visibly more "Nous" than the last.
- Built in an isolated worktree `../hermes-garden-vX` on `release/vX`; merged + tagged on `main`.
- On-brand checklist (guide §9) must pass before merge.
- Reduced-motion + a11y from v1.0 onward are non-negotiable.

## Releases

### v0.1 — Foundation
- Next.js (App Router, TS) + Tailwind v4 in `/site`. Import `tokens.css`.
- `next/font/local` wiring for substitute faces (pixel/serif/mono/expanded/sans).
- App shell: sticky mono nav (two-line wordmark + uppercase links), dashed-divider section system,
  footer with version + MIT stamp + `→` social links. Placeholder hero.
- **Exit:** `npm run build` clean; shell matches nav/footer tells.

### v0.2 — Identity
- Hero: pixel-display headline (UPPERCASE), eyebrow ref-code, duotone photographic backdrop with
  blend overlay, crisp offset-shadow cards, dashed dividers between sections.
- Feature triptych (3-col → 1-col) with verb-led Title Case names from the guide.
- **Exit:** hero + features read unmistakably as Nous on desktop + mobile.

### v0.3 — The Machine (signature)
- Amber phosphor terminal block: typewriter render of an agent session, blinking block caret,
  dim timing annotations, marching-ants active border, optional ≤4% scanline texture.
- **Exit:** terminal feels alive; passes reduced-motion (no typewriter/blink when reduced).

### v0.4 — Instruments
- DisTrO-style dashboard: animated counters (tok/s, %, loss), 2–3 live line charts (SVG/canvas),
  a world-map node-arc motif (SVG first). "LIVE" pulse chip.
- **Exit:** at least one real instrument animates believably; numbers tick.

### v1.0 — The Site
- Compose the full single-page experience: hero → features → terminal → instruments → CTA → footer.
- Responsive, accessible (contrast, focus, semantics), reduced-motion, theme-aware base.
- Deploy to Vercel. **Exit:** deployed URL; Lighthouse a11y ≥ 95; guide §9 fully checked.

### v1.5 — Depth
- Skills/catalog section (gold/blue/green tags) + a docs-style reading page (Inter/JetBrains).
- Content + copy polish to match voice (define-by-negation, ALL-CAPS heads, stat callouts).
- **Exit:** a second page type exists; copy passes a voice review.

### v2.0 — Showpiece
- WebGL/regl (or Three) globe/network with great-circle arcs + pulsing nodes (Psyche style);
  graceful SVG fallback + reduced-motion still.
- Theme toggle paper ⇄ phosphor (persisted). Perf pass (lazy-load heavy viz, fonts, images).
- Final polish + a "designed by studying Nous" easter-egg ref-code. **Exit:** showpiece deployed;
  perf budget met; the page would make a Nous engineer smile.

## Open questions for the council
1. Single-page showcase vs. multi-route mini-site? (draft assumes single page → +catalog/docs pages later)
2. Which pole leads the homepage — amber terminal or blue duotone paper? (draft: blue paper leads, amber terminal is the centerpiece moment)
3. Is the WebGL globe worth the perf/complexity in v2, or is an SVG arc-map enough to impress?
4. Build substitutes only, or attempt to source the real display faces?
