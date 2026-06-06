# Hermes Garden — RATIFIED Roadmap v0.1 → v2

**Ratified:** 2026-06-06 by the mode-council Chair, merging the Design, Eng, Brand, DX, and Critic reviews.
**Supersedes:** the draft in `docs/plans/ROADMAP.md`. **Merge gate every release:** brand guide §9 checklist,
run as a literal checklist (not a vibe). **Standing invariants from v0.1:** `prefers-reduced-motion` honored,
amber never on white, real (non-hardcoded) footer stamp, on-brand atoms only.

---

## Resolved open questions

**Q1 — SINGLE-PAGE showcase, plus exactly two real routes.** Unanimous. The thesis is document /
catalog / instrument; a long dense single scroll *is* that thesis. Ship the narrative homepage, then
`/skills` (catalog, v1.5) and `/docs` (reader, v1.5) as the only additional routes — planned, not
"maybe later" (DX), because a developer-first property with no real `/docs` reads as marketing. No blog,
no news, nothing else gets a route (Critic anti-sprawl).

**Q2 — BLUE PAPER LEADS the frame; the AMBER TERMINAL is the co-equal identity and the emotional climax.**
4 voices (Design/Eng/Brand/DX) say blue-leads / amber-is-centerpiece; the Critic dissents to amber-leads,
citing raw extractions (hermes-agent.nousresearch.com is amber-on-#170D02, 146 amber runs, Mondwest 134x).
Chair ruling, weighting Critic taste + Brand narrative: open on blue duotone to set the 1970s-institute
frame (leading full-bleed amber is the done "terminal-theme" cliché), but the amber pole is NOT a mid-page
widget — it is staged as an **act break** (Brand) and **must be glimpsed at the first fold break** (Design/DX),
then given a full climactic block. The Critic's evidence is honored as *disproportionate visual weight and
early reveal*, not as a layout muddle. Net: blue frames, amber is the turn — and amber is unmistakably the
identity, not a section.

**Q3 — SVG arc-map is the canonical instrument; WebGL globe is a perf-gated v2 stretch.** Unanimous.
DisTrO (the actual mission-control reference) ships svgCount:0 / canvas:0 / webglHint:false and one pulse
keyframe — credibility is data density + motion discipline, not WebGL. Build the great-circle SVG arc-map
ONCE in v0.4 as the always-shipped instrument; WebGL is upside in v2 behind a hard budget: dynamic-imported
(never blocks first paint), byte-for-byte SVG fallback in initial SSR HTML, zero console errors, zero CLS,
reduced-motion static frame. If any gate fails, the polished SVG map IS the showpiece.

**Q4 — SUBSTITUTES ONLY, with the pixel face as the one register that must read as true pixels.**
The real split was never "license vs not" — every voice agrees "Departure Mono" is wrong for the pixel
role (Design/Critic: it's a thin mono, misses Mondwest; it's the signature tell). DX + Critic add that
shipping *unlicensed commercial* faces is an integrity + legal tell to an MIT/open-source crowd. Ruling:
self-host free/OFL substitutes via `next/font/local` with fallback metrics + a clean swap seam; use a
genuine **bitmap** face for the pixel display (validate it reads as PIXELS at `--fs-display`), NOT Departure
Mono. Do not burn budget chasing licensed Mondwest/Rules/Sigurd; nail the composition. Swap if assets land.

---

## Cross-cutting must-haves (apply to every release that touches them)

- **Front-load proof-of-taste.** The two hardest-to-fake assets (amber terminal + live instruments) are
  what prove taste. The amber terminal is built in v0.3 and is present in the first impression at v1.0 —
  not three "nice blue catalog" releases first.
- **On-brand atoms in v0.1.** Hard-offset shadow (`6px 6px 0 #000`, no blur) + 2px border card primitive,
  dashed-divider section component with a corner ref-code slot prop, marching-ants utility, `CopyButton`/
  `CommandLine` primitive — every later section composes from these so genericness can't creep in.
- **Theming architecture in v0.1, toggle UI in v2.** Semantic tokens resolve per `data-theme` (paper/phosphor).
  Retrofitting a second theme later is where templates leak.
- **Voice from v0.1, not v1.5.** Real voice-locked copy (wordmark, nav, taglines, footer stamps) ships in
  v0.1; the define-by-negation hero headline in v0.2; the authored terminal script in v0.3. v1.5 is polish,
  not first appearance.
- **Reduced-motion = intentional still, never broken.** Terminal shows full transcript, charts show final
  state, arcs static. Enforced as a merge gate.
- **Real-looking, honestly-labeled data.** Tabular-nums monotonic counters (no jitter, no random walk),
  plausible values (loss ~2.09, tok/s ~134k), draw-in-once-and-hold charts (no looping). Synthetic data
  stamped `[ DEMO ]`/`[ SAMPLE ]`; at least one genuinely live number (e.g. GitHub release tag/stars via API).
- **View-source survives scrutiny.** Footer stamp generated from package version + git short-SHA + year;
  deterministic ref-codes from section slug; no values lifted from Hermes; no minified slop in the hero.
- **Per-release perf budgets in CI** (Eng), not a deferred v2 "perf pass": font payload <~150KB Latin-subset
  with capped weights, hero image <~200KB AVIF/WebP, route JS cap, no heavy viz in the initial bundle, LCP/CLS targets.
- **Vercel preview from v0.1** so every release is reviewable on real hardware by Nous-taste reviewers.

---

## Releases

### v0.1 — Foundation + Atoms + Voice spine
**Theme:** a shell that already smells like Nous and ships the atoms every later release composes from.
**Scope:**
- Next.js (App Router, TS) + Tailwind v4 at `/site`; import `tokens.css` as the global token layer.
- **Semantic theme tokens** resolving per `data-theme` (paper + phosphor both wired now; toggle UI = v2).
- Fonts via `next/font/local`, self-hosted, free/OFL only, fallback metrics, swap seam. Pixel = a genuine
  bitmap face (NOT Departure Mono). Cap weights for the font budget.
- **Atoms:** `Card` (hard offset shadow + 2px border, sharp corners), `Divider` (2px dashed + corner
  ref-code slot prop), marching-ants utility, `RefCode` generator util (deterministic from slug),
  `CommandLine`/`CopyButton` (mono, `❯`/`→` glyph, click-to-copy + "copied" state).
- App shell: sticky mono nav (two-line wordmark + uppercase links + `↗`), `Section` wrapper, footer with
  **generated** version + MIT stamp + `→` GitHub/HuggingFace/Discord links (rel=noopener, new tab).
- **Voice:** real taglines + nav + footer copy now (no lorem). Write the one-line **page thesis** (a
  declarative define-by-negation sentence) into the roadmap as the north star.
- Placeholder hero only (real hero = v0.2). Deploy a Vercel preview.
**Exit:** `build` clean (no type/lint errors); nav/footer/dashed-divider/ref-code/generated-stamp render;
both theme token sets present (toggle deferred); reduced-motion kill-switch verified; preview URL live;
font + perf budgets pass in CI; §9 items in scope checked.

### v0.2 — The Paper Pole (hero + features + install)
**Theme:** establish the blue-duotone institute frame and the developer-first spine — demoted from "the
identity" because the amber terminal is co-lead.
**Scope:**
- Hero: pixel-display UPPERCASE headline as a **define-by-negation** construction ("Not a chatbot wrapper.
  Not a copilot in your IDE. An instrument…"); eyebrow ref-code; mono subhead.
- **Install command** directly under the headline: copyable `curl -fsSL https://… | bash` (or `hermes setup`)
  via the v0.1 `CommandLine` primitive — the single highest-leverage dev signal; it is the hero spine, not v1.5.
- **Duotone art-direction spec (hard guardrails — #1 AI-slop risk):** real SVG `feComponentTransfer` duotone
  (navy shadows → pale-cyan highlights) over ONE deliberately uncanny curated image (fog cabin / glass-sphere
  refraction / still water / lone figure), grayscale + contrast(1.05) then overlay ~0.51; pre-baked to
  AVIF/WebP (<~200KB). **Bans:** gradient meshes, 3D blobs, generic stock "tech", people-at-laptops, any CSS
  linear-gradient impersonating a photo. If no genuinely uncanny image can be sourced → pure type + dashed-rule
  hero. A generic photo is worse than no photo.
- Feature triptych (3-col → 1-col): three verb-led Title Case names as REAL copy (the names are design objects).
- Type/shadow discipline (Critic): body ~14–15px, H2 ~36px, buttons ~10.5px / ls ~2.6px; carry the pixel /
  expanded-grotesk register into eyebrows + stat labels, not only the headline. Hard offset shadows live on the
  paper/catalog surfaces — NOT sprayed on the (later) amber surface, which ships zero shadows.
**Exit:** hero + features read unmistakably as Nous on desktop + mobile; install command copies correct/runnable
text; duotone is a real filter over a real image (or the type fallback); hero image + font budgets hold (no CLS).

### v0.3 — The Machine (the signature, front-loaded)
**Theme:** the most ownable moment in the system — built early so everything later composes around it.
**Scope:**
- Amber phosphor terminal (`--amber` on `--phosphor-black`) rendering a **believable agent session**:
  `❯` prompt → a real tool call with a dim right-aligned timing annotation (`session_search "…"  1.4s`) →
  a typed, confident, human answer. Block caret `█` (not a line caret). **Variable-speed, occasionally-pausing**
  typing cadence — constant-velocity typing is the #1 "it's a demo" tell.
- **Authored script reviewed as COPY before the typewriter is built** (Brand): a specific, slightly-punk,
  in-voice engineering moment (e.g. `❯ how did we fix that Docker networking issue?`) that sounds like Hermes
  (autonomous, server-resident, define-by-negation) — not a generic "agent session".
- **Honest terminal (DX):** the prompt accepts focus + keystrokes and echoes them over a canned response set
  (`help`, `hermes setup`) — a terminal a dev can't type into is a GIF. Typewriter is the idle/autoplay state;
  interaction is the headline.
- The documented animated **gradient-stroke / arc-border** signature (the `--arc-*` system) on the active
  terminal frame (Critic — absent from the draft). Marching-ants as the alternate active border.
- **Reduced-motion:** render the full static transcript instantly (content present without JS/motion).
- **CUT:** the "≤4% scanline" *as an open option* — either commit to one tuned, reduced-motion-aware value or
  cut it; "optional" effects ship as inconsistent effects. Default to cutting it (lowest impact for the spend).
**Exit:** terminal reads as alive and content-correct; a keyboard user can focus + type into it; reduced-motion
shows the full transcript; the script passes a voice review; arc-border renders; zero console errors / zero CLS.

### v0.4 — Instruments (SVG, right-sized)
**Theme:** mission control as DOM/CSS + SVG + one pulse — not a charting-library lift (DisTrO evidence).
**Scope:**
- Animated counters easing on a deceleration curve, landing on fixed-width `tabular-nums`; **monotonic to a
  fixed target** (no random walk). Plausible values (loss ~2.09, tok/s ~134k); invented round numbers read fake.
- **Max 2** hand-rolled SVG line charts; left-to-right `stroke-dashoffset` reveal on enter, then HOLD (no loop);
  at least one with a real axis + a labeled stat (`LOSS 2.09`). Looping data motion reads as a screensaver.
- World-map node-arc motif built ONCE in SVG as the canonical, always-shipped instrument (real great-circle
  math — v2's globe reuses the same data + math): positioned nodes + a pulsing origin + a traveling dash on
  great-circle arcs, in amber or electric-blue (red only for alerts).
- **Meaning, not motion (Brand):** label in-voice (ALL-CAPS heads), one big stat callout as the hero number
  (`40B / PARAMETERS`), and make the arc-map legibly say "distributed / not controlled by any single entity" —
  the anti-centralization thesis made visible. One bracketed mono `[ LIVE ]` chip (not a green dot).
- **Honest labeling (DX):** synthetic streams stamped `[ DEMO ]`/`[ SAMPLE ]`; "live" = SIMULATED (no backend);
  wire ONE genuinely live number (GitHub stars / latest release tag via GH API).
**Exit:** counters don't jitter and tick to fixed targets; ≥1 chart draws-in once and holds with a real axis +
labeled stat; the SVG arc-map renders with great-circle arcs + pulsing node; `[ LIVE ]` chip present; synthetic
data labeled + one live number wired; reduced-motion shows final states.

### v1.0 — The Site (compose + arc + harden)
**Theme:** assemble the single page around an intentional emotional arc and harden it. (Deploy already moved
to v0.1, so this is composition + a11y/perf hardening — not first deploy.)
**Scope:**
- **Emotional arc (Brand/Critic reorder):** provocation (negation hero + install) → **the machine speaks**
  (amber terminal climax) → proof it's real (instruments) → **WHY THIS MATTERS** (a new MISSION beat:
  open-source / MIT / anti-centralization / "not controlled by any single entity") → join (developer-first CTA:
  `curl|bash`, GitHub). The amber pole is **teased at the first fold break**, then hits as the act break.
  Do NOT ship features as a flat second beat.
- **a11y as a taste surface:** target **100** with a manual keyboard-trap + visible-focus pass; offset-shadow
  focus rings (not the browser default glow); full keyboard traversal of nav + terminal + theme affordances.
- **Reduced-motion still of every animated section** across the full scroll; verify amber-on-white never occurs.
- **DX merge gate:** install command copies correct/runnable text; every external dev link resolves, opens in a
  new tab, carries rel=noopener; keyboard user can reach + operate the terminal and copy buttons.
- **Perf budget gate here** (not deferred): route JS cap, no heavy viz in the initial bundle, LCP/CLS targets —
  the duotone hero image + fonts are the offenders.
- Run the §9 checklist as a literal merge checklist.
**Exit:** single page deployed; arc reads provocation→machine→proof→why→join with amber teased early + climactic;
a11y = 100 + manual keyboard/focus pass; reduced-motion still intentional everywhere; perf budget met; all dev
links + install verified; §9 fully checked.

### v1.5 — Depth (catalog + docs, as exhibit + quickstart)
**Theme:** a second artifact that proves range (instrument AND catalog) — NOT a first copy pass.
**Scope:**
- `/skills` catalog as an **exhibit index**: gold/blue/green semantic tags mapped to the documented tokens
  (`--gold #FFD700` / `--tag-blue #60A5FA` / `--tag-green #4ADE80`), ref-codes per entry, define-by-negation
  entry descriptions. Each card links somewhere real or is clearly marked a sample.
- `/docs` reader carrying ALL the signatures (mono eyebrows, dashed rules, corner ref-codes) so it never reads
  as default Docusaurus/Inter slop. **Real quickstart:** ≥1 multi-line, syntax-highlighted, copyable code block
  via **Shiki at build time** (zero client JS, SSR — matches the static/instrument ethos); show one end-to-end
  dev path (install → run → a skill invocation). Inline **LaTeX via KaTeX** (math-as-texture is a documented tell).
- Copy polish to voice (define-by-negation as a checklist item on ≥ the hero + one feature block). This is
  polish — real voice already shipped from v0.1.
- **CUT:** any blog/news section (scope creep toward generic SaaS); chasing licensed Rules/Sigurd faces.
**Exit:** `/skills` + `/docs` exist and resolve as their own routes; tags use the semantic tokens; ≥1 SSR
syntax-highlighted copyable code block + a runnable end-to-end path; KaTeX renders; both pages read as OURS.

### v2.0 — Showpiece + Theme (de-bundled)
**Theme:** the guaranteed deliverable is a flawless theme toggle; the globe is gated upside.
**Scope (guaranteed):**
- **Persisted paper⇄phosphor theme toggle** (architecture done in v0.1): token-swap, no FOUC, persisted, honors
  `prefers-color-scheme` on first load (DisTrO parity). This is the real parity move and must be flawless.
- The "designed by studying Nous" easter egg rendered as a **real footer catalog ref-code stamp** (visible in
  the UI) AND optionally a witty in-voice hidden terminal command — NOT a console.log (invisible to the people
  we're impressing). Keep it a 5-minute artifact, not a milestone.
- Final polish; the closing footer beat lands the mission tagline as the last word.
**Scope (gated stretch — WebGL globe):**
- regl renderer (~30KB, not Three.js) that **progressively upgrades** the v0.4 SVG arc-map; dynamic-imported,
  gated behind a WebGL-capability check + `prefers-reduced-motion`, sharing the same data/math. Ship ONLY if it
  holds the perf budget on a mid-tier laptop with the SVG fallback in initial SSR HTML, zero console errors,
  zero CLS, and a reduced-motion static frame. If any gate fails, the v0.4 SVG map IS the showpiece.
- **CUT:** the standalone "perf pass" milestone (budgets are enforced per-release in CI); the unmeasurable
  "would make a Nous engineer smile" exit criterion (replaced by §9 + perf budget + theme-toggle correctness test).
**Exit:** theme toggle persists, no FOUC, honors `prefers-color-scheme` first-load; easter-egg stamp visible in
footer; §9 checklist passes; perf budget met. Globe ships only if all four gates pass; otherwise SVG map stands.

---

## Sequencing
v0.1 (atoms + theming arch + voice spine + deploy) → v0.2 (paper hero + install) → **v0.3 amber terminal,
built early as the signature** → v0.4 (SVG instruments, great-circle math built once) → v1.0 (compose around
the provocation→machine→proof→why→join arc + harden a11y/perf) → v1.5 (catalog exhibit + docs quickstart) →
v2.0 (theme toggle guaranteed; WebGL globe as gated upside). Each ships in its own worktree `../hermes-garden-vX`
on `release/vX`, merged + tagged on `main`, with a Vercel preview and a passing §9 + perf gate.

## Consolidated cut list
- WebGL/regl globe as a committed v2 deliverable → gated stretch; SVG map is canonical.
- "Departure Mono" as the pixel face → genuine bitmap face; Departure may stay as body/code mono at most.
- Looping chart animations / perpetual non-terminal motion → draw-in-once-and-hold.
- "≤4% scanline" as an open option → commit one tuned value or cut (default: cut).
- Bundling theme-toggle + WebGL + perf + polish into v2 → toggle is guaranteed and standalone; perf is per-release.
- A second photographic image we can't art-direct to the uncanny standard → one hero image done right.
- console.log easter egg → real footer catalog ref-code stamp.
- "Blue paper leads" read as "amber is a mid-page widget" → amber is co-lead, teased at first fold, climactic.
- Deferring all copy/voice to v1.5 → voice front-loaded from v0.1.
- Deferring all perf to a v2 "perf pass" → per-release CI budgets + a v1.0 CLS/first-paint gate.
- Extra display-face variants that inflate font payload; any blog/news route.

## Key risks
- **Duotone hero is the top AI-slop risk** — mitigated by the hard art-direction spec + the type-only fallback.
- **Amber terminal authenticity** hinges on the authored script + variable-cadence typing; a generic session or
  constant-velocity typing reads as a demo. Script is reviewed as copy before build.
- **Pixel-face fidelity** — Departure Mono would quietly de-brand the hero; validate the chosen bitmap face reads
  as PIXELS at `--fs-display`.
- **WebGL is the largest failure mode** — a broken/janky/erroring globe reads worse than none; hence the hard gate
  and SSR SVG fallback as acceptance criteria.
- **Genericness creep** if later sections don't compose from v0.1 atoms, or if the `/docs` page defaults to
  Docusaurus/Inter; signatures must be carried into every route.
- **Integrity tells to an MIT/open-source audience:** unlicensed faces, hardcoded/lifted footer values, unlabeled
  synthetic data, console errors — all are merge-blocking, not cosmetic.
