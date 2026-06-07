# Deploy — Hermes Garden

The site is a Next.js app in the **`site/`** subdirectory. Build is verified green.

## Vercel (recommended)
- **Root Directory:** `site`
- **Framework:** Next.js (auto-detected) · **Build:** `next build` (our `build` script runs
  `node scripts/gen-version.mjs && next build` so the footer stamp gets the real version + git SHA)
- **Install:** pnpm (lockfile present)

CLI from the repo:
```bash
cd site
vercel            # preview
vercel --prod     # production
```

Notes:
- `pnpm build` via Next's wrapper trips a deps-status check on pnpm's build-script approval; CI/Vercel
  run `next build` directly so it's fine. Locally, build with `./node_modules/.bin/next build`.
- The footer "live" number calls the public GitHub API client-side (PsycheFoundation/psyche stars) with
  a graceful `—` fallback, so rate limits never break the page.
- Fonts are self-hosted OFL (no runtime third-party). Honors `prefers-reduced-motion` and is responsive.

## Status — ✅ LIVE
Deployed to **production**: **https://hermes-garden.vercel.app** (project `hermes-garden`, scope
`dablclub`). Vercel build green (13s, 4 static routes); verified live in-browser — theme toggle +
localStorage persistence, live GitHub stat, 0 console errors. Redeploy: `cd site && vercel --prod`.
