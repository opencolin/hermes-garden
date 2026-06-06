# Nous Research / Hermes Agent — Brand & Design Guide

> A field guide to the visual language, motion, and voice of Nous Research and the Hermes
> Agent ecosystem — reverse-engineered from the live properties on 2026-06-06 and written so
> any designer or agent can reproduce the "taste" with confidence.
>
> Sources studied: `nousresearch.com`, `hermes-agent.nousresearch.com` (+ `/docs`, `/docs/skills`),
> `distro.nousresearch.com`, `psyche.network` / `nousresearch.com/nous-psyche`,
> `nousresearch.com/forward-deployed-engineer`. Raw extractions live in `docs/research/raw/`.

---

## 0. The one-paragraph thesis

Nous Research dresses frontier AI in the clothes of **a 1970s scientific institute that learned to
code**. The aesthetic is **retro-computing meets fine-art catalog meets terminal**: monospace and
pixel typefaces, an **amber-phosphor terminal** for the product, **deep-blue duotone** surreal
photography for the brand, **dashed rules and catalog reference stamps**, hard **offset shadows**,
and **live, data-dense, scientific dashboards** rendered like mission control. The voice is
declarative, technically fearless, and humanist — *"Artificial Intelligence Made Human."* Nothing is
glossy. Everything looks **printed, instrumented, or compiled**. That restraint *is* the flex.

The unifying tagline of the taste: **make it look like an instrument, not an ad.**

---

## 1. Ecosystem map (so you know what you're matching)

| Property | URL | Stack | Skin |
|---|---|---|---|
| Nous (parent) | nousresearch.com | WordPress + Elementor | Blue duotone "catalog" — Times New Roman + Courier + Mondwest |
| Hermes Agent | hermes-agent.nousresearch.com | Next.js + Tailwind v4 | Blue "paper" marketing **+** amber "phosphor terminal" product |
| Hermes Docs | …/docs | Docusaurus | Light, Inter + JetBrains Mono, gold accent |
| Skills Hub | …/docs/skills | Docusaurus | Gold/blue/green semantic tags |
| DisTrO | distro.nousresearch.com | Custom (client-rendered) | Cream "mission control" dashboard, Ubuntu Mono, blue |
| Psyche | psyche.network | Custom + regl/WebGL | Live training-run **WebGL** visualization |
| Psyche (writeup) | …/nous-psyche | WordPress | ALL-CAPS sci-paper, big stat callouts, LaTeX |

**What carries across every property (the real brand DNA):**
1. **Monospace is the native tongue.** Courier / JetBrains Mono / Ubuntu Mono / a custom mono appear everywhere.
2. **Amber + blue are the two poles.** Amber (#FFAC02) = the machine/terminal. Blue (#0171A9 / #1769FF) = the brand/science.
3. **Pixel & antique type for personality** (Mondwest pixel face; Times New Roman serif).
4. **Everything is labeled like an exhibit** — reference codes, ALL-CAPS section heads, `→` link arrows, version stamps.
5. **Instruments over illustrations** — real charts, live counters, world maps, terminals.
6. **Duotone surreal photography** — blue-tinted nature with glass spheres, water, lone figures.
7. **Open-source, MIT, developer-first** posture in copy and UI (`curl | bash`, GitHub links).

---

## 2. Color

### 2.1 Core palette (canonical tokens)

```css
:root {
  /* ——— Amber phosphor (Hermes Agent product / terminal) ——— */
  --amber:           #FFAC02;   /* primary machine color; terminal text */
  --amber-soft:      rgba(255,172,2,0.80);
  --amber-dim:       rgba(255,172,2,0.65);
  --phosphor-black:  #170D02;   /* warm near-black terminal bg (srgb .090 .051 .008) */
  --signal-red:      #FF2702;   /* alerts, destructive, error cursor */

  /* ——— Nous blue (parent brand / science) ——— */
  --blue:            #0171A9;   /* Elementor primary */
  --blue-text:       #0371A9;
  --blue-electric:   #1769FF;   /* DisTrO accent / links */
  --indigo:          #3430F7;   /* rare high-energy accent */
  --navy:            #010A26;   /* darkest brand ink */
  --teal-deep:       #013B4F;
  --steel:           #276285;
  --green:           #61CE70;   /* parent accent / success */

  /* ——— Docs / Skills semantic tags ——— */
  --gold:            #FFD700;   /* skill tag */
  --gold-ink:        #7A5800;   /* gold text on light */
  --tag-blue:        #60A5FA;
  --tag-green:       #4ADE80;

  /* ——— Neutrals ——— */
  --paper:           #FFFFFF;
  --paper-warm:      #F6F8FA;   /* docs surface */
  --ink:             #1C1E21;   /* docs body text */
  --ink-soft:        #525860;
  --hairline:        rgba(0,0,0,0.12);
}
```

### 2.2 How the two poles are used

- **Amber-on-phosphor-black** = the *product personality*. Use for: the live agent terminal, code
  output, the "boot" feel, any "the machine is talking" moment. Amber text `#FFAC02` on `#170D02`.
  This is the single most ownable look in the system — lean on it.
- **Blue-on-paper** = the *brand & science*. Use for: marketing chrome, prose, photography duotone,
  data plots, dashboards. Cream/white paper, blue ink and accents.
- **Gold** = *cataloging / skills / "indexed"* contexts. A warmer, brassier amber for tags and chips.
- Keep **black + white** structural. Color is a signal, not a wash.

### 2.3 Duotone photography recipe

Brand imagery is **monochrome blue duotone** over surreal/serene nature (cabins in fog, a glass
sphere refracting a landscape, still water, a lone figure walking toward light). To reproduce:

```css
/* shadows → deep navy, highlights → pale cyan */
filter: grayscale(1) contrast(1.05);
/* then a duotone via SVG <feComponentTransfer> or a blend stack: */
background: linear-gradient(var(--navy), var(--steel));
mix-blend-mode: lighten;        /* image sits beneath, tinted */
/* overlay tuning seen in the wild: */
--overlay-opacity: 0.51;
--overlay-transition: 0.3s;
```

Tone: **quiet, a little uncanny, contemplative.** Never stock-photo "team smiling at laptop."

---

## 3. Typography

The system is a **deliberate clash of four registers**: pixel display, antique serif, monospace, and
clean grotesk. Mixing them is the point.

### 3.1 The typefaces (with substitutes)

| Role | Nous uses | Open substitute | Notes |
|---|---|---|---|
| **Pixel display** (signature) | **Mondwest** (PP Mondwest, Pangram) | "W95FA", "Departure Mono", or any bitmap face | The hero personality face. Used big, in caps. |
| **Antique serif** (parent body/heads) | **Times New Roman** | Times / Tinos / PT Serif | Yes, *actual* Times. Literary, institutional. |
| **Monospace** (everywhere) | Courier Prime · JetBrains Mono · Ubuntu Mono · custom `monoFont` | **JetBrains Mono** (UI), Courier Prime (editorial) | The connective tissue of the whole brand. |
| **Custom display widths** | **Rules Expanded / Rules Compressed** | "Archivo Expanded" / "Archivo Narrow" | Wide & condensed grotesk for labels/large heads. |
| **Variable display** | **Sigurd** (300–900) | "Fraunces" / "Hubot Sans" | Used for expressive headings. |
| **UI sans** | Inter · DM Sans · Geist / Geist Mono · Open Sans | **Inter** + **Geist Mono** | Docs & app chrome. |

> Loaded-font evidence: `mondwestFont`, `monoFont` (Courier New fallback), `sansFont`,
> `rulesExpanded`/`rulesCompressed`, `sigurdFont` (Hermes Agent); `Inter`+`JetBrains Mono`+`DM Sans`
> (docs); `Ubuntu Mono` (DisTrO); `Times New Roman`+`Courier Prime`+`Geist`/`Geist Mono` (parent).

### 3.2 Type treatments (the "tells")

- **ALL-CAPS section headers**, often mono or wide-grotesk, with generous letter-spacing.
  `INTRODUCTION`, `KEY FEATURES`, `SEE IT IN ACTION`, `TRAINING PROGRESS`.
- **Catalog reference codes** as eyebrow/caption microtext — looks like a museum/archive stamp:
  `ESTSEP 09`, `NOUS: 5717855147`, `EXPORT 117`, `EXP01: 3198184687`. Monospace, tiny, uppercase.
- **Big numeric stat callouts**: huge number + tiny label stacked. `40B / Parameters`, `20T / Tokens`,
  `134k tok/s`, `LOSS 2.09`. The number is the hero.
- **`→` arrow prefix** on links and CTAs (`→ HuggingFace`, `VIEW RUNS →`).
- **Title Case feature names** that are verb-forward and benefit-framed: "Lives Where You Do",
  "Grows the Longer It Runs", "Delegates & Parallelizes", "Real Sandboxing".
- **Inline LaTeX** in technical prose. Math is part of the visual texture.
- **Version & license stamps** in the footer: `Hermes Agent v0.16.0 · Nous Research ↗ · MIT License · 2026`.

### 3.3 Suggested type scale (for the build)

```
Display  (Mondwest/Sigurd)  clamp(2.5rem, 6vw, 5.5rem)  / 0.95 / tracking -0.01em / UPPERCASE
H1       (Rules Exp / Sigurd) clamp(2rem, 4vw, 3.25rem) / 1.02
H2       UPPERCASE mono/grotesk  1.5rem / 1.1 / tracking 0.06em
Eyebrow  mono UPPERCASE  0.75rem / tracking 0.18em / --ink-soft
Body     serif (Times/Tinos) or Inter  1.0625rem / 1.6
Mono/code JetBrains Mono  0.875rem / 1.5
Caption/refcode mono UPPERCASE 0.6875rem / tracking 0.1em
```

---

## 4. Layout & composition

- **Document, not landing page.** Generous margins, single strong column for prose, content that
  reads like a paper or a catalog. Max content width ~1140px (their `--container-max-width`).
- **Dashed dividers** between sections — *signature*. `border-top: 2px dashed` in a faint brand color.
  (`--divider-border-style: dashed; --divider-border-width: 2px`.)
- **3-column grids** for cards/features (`repeat(3,1fr)`), collapsing to 1 on mobile.
- **Hard 2px black borders** on cards/containers; **sharp corners** dominate (radii are tiny: 3–8px,
  often 0). Roundness is the exception, not the rule.
- **Hairline tables & lists** for specs (DisTrO evals, Psyche lifecycle tables).
- **Eyebrow + heading + body** blocks, each tagged with a tiny mono ref code in the corner.
- **Sticky, minimal top nav**: wordmark left (often two-line `HERMES / AGENT` or `NOUS / RESEARCH`),
  sparse links right (DOCS, PORTAL, DESKTOP APP, SOCIALS), all uppercase/mono.

### 4.1 Shadows (a real signature — keep them hard)

```css
--shadow-crisp:    6px 6px 0px #000;                       /* hard offset, no blur */
--shadow-sharp:    6px 6px 0px rgba(0,0,0,0.2);
--shadow-outlined: 6px 6px 0px -3px #fff, 6px 6px 0 #000;   /* white gap + black */
--shadow-natural:  6px 6px 9px rgba(0,0,0,0.2);            /* the soft exception */
--shadow-deep:     12px 12px 50px rgba(0,0,0,0.4);
```

Prefer **`--shadow-crisp`** — the blur-less offset shadow reads "printed sticker / risograph" and is
very on-brand. Avoid soft modern drop-shadows except sparingly.

---

## 5. Motion & special effects

Motion is **snappy, mechanical, and terminal-flavored** — not bouncy, not "delightful." Standard
easing is `cubic-bezier(0.4, 0, 0.2, 1)` (Tailwind's default) at **0.15s–0.3s**. Transform combos
(`transform/translate/scale/rotate`) run ~0.2s. Parent site uses simple `0.3s/0.4s` fades.

### 5.1 The signature keyframes (observed on Hermes Agent — reproduce these)

| Name | What it does | Where to use |
|---|---|---|
| **`blink`** | Hard on/off opacity — a **terminal cursor** | Caret in prompts, "live" dots |
| **`march`** | **Marching ants** — animated dashed border offset | Selected/active containers, focus, "scanning" |
| **`spin-slow`** | Very slow rotation | Loader glyphs, logo orbit, ASCII spinner |
| **`gradient-stroke`** | Animated gradient *border* sweep | Hover on primary cards/CTAs |
| **`fade-in` / `fade-out`** | Opacity in/out | Section reveals |
| **`slide-up` / `slide-down`** | Translate + fade | Lists, menus, content enter |
| **`pulse`** | Soft scale/opacity throb | Live status, "training" indicators |
| **`toast-in` / `toast-out`** | Slide+fade notifications | System messages |
| **`enter` / `exit`** | Generic mount/unmount | Modals, popovers |

```css
@keyframes blink     { 0%,49%{opacity:1} 50%,100%{opacity:0} }
@keyframes march     { to { background-position: 16px 0, -16px 100%, 0 -16px, 100% 16px } }
@keyframes spin-slow { to { transform: rotate(360deg) } }   /* animation: spin-slow 8s linear infinite */
@keyframes pulse     { 0%,100%{opacity:1} 50%{opacity:.5} }
```

**Marching-ants border** (the `march` look), the single most "Nous" micro-effect:

```css
.ants {
  background-image:
    linear-gradient(90deg,var(--amber) 50%,transparent 0),
    linear-gradient(90deg,var(--amber) 50%,transparent 0),
    linear-gradient(0deg,var(--amber) 50%,transparent 0),
    linear-gradient(0deg,var(--amber) 50%,transparent 0);
  background-size: 16px 2px, 16px 2px, 2px 16px, 2px 16px;
  background-position: 0 0, 0 100%, 0 0, 100% 0;
  background-repeat: repeat-x, repeat-x, repeat-y, repeat-y;
  animation: march 0.6s infinite linear;
}
```

### 5.2 Big-ticket special effects (the "wow")

1. **Amber terminal with typewriter + blinking caret.** The Hermes hero shows a live agent session:
   `❯ How did we fix that Docker networking issue?` then a tool call `session_search "Docker networking"  1.4s`
   then a typed answer. Reproduce: monospace, amber text, dim timing annotations, blinking block caret,
   character-by-character typing, occasional `█` cursor. This is the product's signature moment.
2. **Live WebGL globe / network (Psyche).** A `regl`-powered visualization of training nodes across a
   globe/network with animated arcs between peers, live run stats. For our build: a canvas/Three.js or
   regl globe with great-circle arcs + pulsing nodes; degrade to an SVG world map with animated dashes.
3. **Mission-control dashboards (DisTrO).** Real-time line charts (loss, eval accuracy), counters
   (tok/s, bandwidth, % complete), a world map with node arcs, a `dark mode` toggle. Animate the
   numbers ticking; draw plot lines with a left-to-right reveal.
4. **Duotone photo hero** with subtle parallax / blend-mode overlay (`--overlay-opacity: .51`).
5. **Boot / scanline texture** (optional): faint CRT scanlines + noise behind terminal sections to
   sell the phosphor feel. Keep ≤4% opacity.

### 5.3 Motion principles

- **Respect `prefers-reduced-motion`** — kill blink/march/parallax, keep instant states.
- **Mechanical, not playful.** Linear or `cubic-bezier(0.4,0,0.2,1)`; durations 0.15–0.3s for UI.
- **Loops are slow** (8s spins, 0.6s ant cycles). Reveals are quick.
- **Numbers animate; layout doesn't bounce.**

---

## 6. Iconography & ornament

- **`→` arrows** as the universal "go" mark (links, CTAs, lists).
- **`❯` prompt glyph** for terminal/command contexts.
- **`↗`** for external links.
- **Dashed rules**, **hairlines**, **2px black frames**, **corner ref-codes**, **bracketed labels**
  `[ LIVE ]`, `[ MIT ]`.
- **ASCII/▓░ textures** and small **dot grids** for backgrounds in technical sections.
- FontAwesome is present on the parent for social glyphs; prefer crisp inline SVG in the build.

---

## 7. Voice & tone

**Persona:** a brilliant, slightly punk research engineer who respects you enough to be direct.

- **Declarative and confident.** "The Agent That Grows With You." "Artificial Intelligence Made Human."
- **Define by negation, then assert.** *"Not a coding copilot tethered to an IDE or a chatbot wrapper
  around a single API. An autonomous agent that lives on your server…"*
- **Mission-driven.** Democratize AI; decentralize compute; open source; MIT; "not controlled by any
  single entity." Big-tent, anti-centralization.
- **Technically fearless.** Real algorithms, LaTeX, benchmarks, insider words ("benchmaxxing"),
  links to arXiv and GitHub. Never dumbs down.
- **Developer-first.** `curl -fsSL … | bash`, `hermes setup`, copy buttons, version + license stamps.
- **ALL-CAPS section headers**; **Title Case, verb-led feature names**; short muscular sentences.
- **Taglines to echo:** `ARTIFICIAL INTELLIGENCE MADE HUMAN` · `THE AI ACCELERATOR COMPANY` · `NODES`
  · `OPEN SOURCE • MIT LICENSE`.

**Avoid:** corporate buzzwords, "revolutionary/seamless/cutting-edge," emoji-heavy hype, rounded
friendly SaaS gradients, soft pastel illustration. The brand earns trust by looking like an instrument.

---

## 8. Accessibility & guardrails

- Amber `#FFAC02` on `#170D02` ≈ contrast 10:1 (AAA) — great. Amber on white **fails** — never do it.
- Provide a **non-amber light theme** for long reading (docs use ink `#1C1E21` on paper).
- Honor `prefers-reduced-motion` and `prefers-color-scheme`. DisTrO already ships a dark-mode toggle —
  match that pattern (paper ⇄ phosphor).
- Keep body text ≥16px; don't set long-form copy in the pixel face.

---

## 9. "Definition of on-brand" checklist (use at review)

- [ ] Monospace appears in at least the eyebrows, code, and captions.
- [ ] Either the amber-terminal **or** blue-duotone pole is clearly the lead, not a muddy mix.
- [ ] At least one **live instrument** (counter, chart, terminal, globe) on the page.
- [ ] **Dashed dividers** and/or **hard offset shadows** present.
- [ ] ALL-CAPS section headers + at least one **catalog ref-code** microtext.
- [ ] A **big numeric stat** callout.
- [ ] `→`/`❯`/`↗` glyphs used for nav/commands/external.
- [ ] Version + MIT/license stamp in footer; GitHub/HuggingFace/Discord links.
- [ ] `prefers-reduced-motion` respected; amber never on white.
- [ ] Nothing looks like a generic SaaS template. It looks **printed, instrumented, or compiled.**

---

*Token source of truth for the build: `docs/brand/tokens.css` (generated from §2–§5).*
