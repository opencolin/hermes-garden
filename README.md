# Hermes Garden

**An independent homage to the taste of [Nous Research](https://nousresearch.com) and [Hermes Agent](https://hermes-agent.nousresearch.com).**
A detailed brand & design guide reverse-engineered from their live properties, plus a website built
to match — shipped across seven versioned releases.

### → Live: **https://hermes-garden.vercel.app**

![Hermes Garden](docs/assets/PROD-live.png)

> Not a landing page. Not a template. An instrument — reverse-engineered from the taste of Nous
> Research, then rebuilt from scratch. Click the **◐ Phosphor** toggle to flip the whole site to
> amber-on-black, and type into the live terminal (`help · skills · setup · whoami`).

---

## What's inside

| | |
|---|---|
| **The brand guide** | [`docs/brand/BRAND-AND-DESIGN-GUIDE.md`](docs/brand/BRAND-AND-DESIGN-GUIDE.md) — the full field guide: the two-pole color system, the type clash, signature motion, the duotone recipe, voice, and an on-brand review checklist. Tokens in [`docs/brand/tokens.css`](docs/brand/tokens.css). |
| **The site** | [`site/`](site) — Next.js 16 · React 19 · Tailwind v4. A single-page showcase + `/skills` catalog + `/docs` reader. |
| **The plan** | [`PLAN.md`](PLAN.md) · [`PROGRESS.md`](PROGRESS.md) · [ratified roadmap](docs/plans/council/RATIFIED-ROADMAP.md). |
| **Research** | [`docs/research/`](docs/research) — raw design-token extractions + screenshots of all seven studied properties. |

## The taste, in one breath

Nous dresses frontier AI like a 1970s scientific institute that learned to code. Two poles: an
**amber phosphor terminal** (the machine) and a **deep-blue duotone catalog** (the brand). Monospace
everywhere, a pixel display face, dashed rules, catalog ref-codes, hard offset shadows, and live
mission-control instruments. The rule held throughout: *make it look like an instrument, not an ad.*

## How it was built

- A **mode-council** of five PM personas ratified the roadmap before any code.
- Seven releases — `v0.1 → v2.0` — each built in its **own git worktree**, reviewed against the brand
  checklist, then merged to `main` and **tagged**.
- The hardest-to-fake assets (the interactive amber terminal, the SVG globe instruments) were
  **front-loaded** so the work couldn't drift generic.

```bash
git clone https://github.com/opencolin/hermes-garden
cd hermes-garden/site && pnpm i && pnpm dev
```

## Notes

- **Independent homage** — not affiliated with or endorsed by Nous Research. Built to study and honor
  the craft, not to impersonate.
- Fonts are **free/OFL substitutes**, self-hosted, behind a swap seam (the licensed Nous display faces
  — Mondwest, Rules, Sigurd — are not bundled).
- `prefers-reduced-motion` honored throughout; amber is never set on white.

## License

[MIT](LICENSE) © 2026
