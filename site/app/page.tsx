import { Nav } from "./components/Nav";
import { Footer } from "./components/Footer";
import { Divider } from "./components/Divider";
import { Section } from "./components/Section";
import { Card } from "./components/Card";
import { CommandLine } from "./components/CommandLine";
import { RefCode } from "./components/RefCode";
import { roman } from "./lib/refcode";
import { site } from "./lib/site";

const RELEASES: [string, string][] = [
  ["v0.1", "Foundation + atoms + voice spine"],
  ["v0.2", "The paper pole — hero, features, install"],
  ["v0.3", "The machine — amber terminal, front-loaded"],
  ["v0.4", "Instruments — SVG counters & charts"],
  ["v1.0", "The site — composed, deployed, accessible"],
  ["v1.5", "Depth — /skills catalog + /docs reader"],
  ["v2.0", "Showpiece — globe, theme toggle, perf"],
];

export default function Home() {
  return (
    <>
      <Nav />
      <main id="top" className="flex-1">
        {/* —— hero (placeholder; real define-by-negation hero = v0.2) —— */}
        <section className="wrap pt-20 pb-14 md:pt-28 animate-rise">
          <div className="flex items-baseline justify-between gap-4">
            <span className="eyebrow">{site.kicker}</span>
            <RefCode slug="hero" label={`EST · ${roman(2026)}`} />
          </div>

          <h1 className="mt-8 font-pixel uppercase leading-[0.92] text-[clamp(2.75rem,9vw,6rem)]">
            {site.wordmark.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </h1>

          <p className="mt-7 max-w-2xl font-serif text-xl md:text-2xl">{site.thesis}</p>

          <div className="mt-8 max-w-xl">
            <CommandLine command="git clone https://github.com/NousResearch/hermes-garden" />
          </div>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 eyebrow">
            <span>Open Source • MIT</span>
            <span>v0.1 — Foundation</span>
            <span className="inline-flex items-center gap-1.5">
              <span className="pulse inline-block h-1.5 w-1.5 rounded-full bg-accent" /> Building in public
            </span>
          </div>
        </section>

        <Divider slug="atoms" />

        {/* —— atoms showcase: prove the kit + both themes —— */}
        <Section id="atoms" eyebrow="The kit" title="Atoms, not templates" slug="atoms">
          <p className="mt-4 max-w-2xl font-serif text-muted">
            Every later section composes from these primitives, so genericness cannot creep in:
            a hard-offset card, a dashed divider with a ref-code, a marching-ants frame, and a
            second theme wired from day one.
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <Card>
              <span className="eyebrow">Shadow</span>
              <h3 className="mt-2 font-display text-lg font-extrabold uppercase">Hard offset</h3>
              <p className="mt-2 font-serif text-muted">
                6px 6px 0, no blur. Printed, not glossy.
              </p>
            </Card>

            <div className="ants p-[2px]">
              <div className="bg-surface p-6">
                <span className="eyebrow">Motion</span>
                <h3 className="mt-2 font-display text-lg font-extrabold uppercase">Marching ants</h3>
                <p className="mt-2 font-serif text-muted">
                  The signature active border. Pauses under reduced-motion.
                </p>
              </div>
            </div>

            {/* phosphor panel — the machine, glimpsed early. No shadow on amber surfaces. */}
            <div data-theme="phosphor" className="border-2 border-frame bg-surface p-6">
              <span className="eyebrow">Theme · Phosphor</span>
              <p className="mt-3 font-terminal text-2xl leading-tight text-content">
                <span className="text-accent">❯</span> hermes garden boot
                <span className="blink" aria-hidden>
                  █
                </span>
              </p>
              <p className="mt-2 font-mono text-xs text-muted">
                amber #FFAC02 on #170D02 — wired in v0.1, the climax lands in v0.3
              </p>
            </div>
          </div>
        </Section>

        <Divider slug="brand" />

        {/* —— brand pointer —— */}
        <Section id="brand" eyebrow="The study" title="We read the taste, not the source" slug="brand">
          <p className="mt-4 max-w-2xl font-serif text-muted">
            This site is built from a field guide reverse-engineered from seven Nous properties:
            the amber phosphor terminal, the deep-blue duotone catalog, monospace everywhere, dashed
            rules, ref-code stamps, hard shadows, and live mission-control instruments. The rule we
            held to throughout: make it look like an instrument, not an ad.
          </p>
        </Section>

        <Divider slug="roadmap" />

        {/* —— roadmap train —— */}
        <Section id="roadmap" eyebrow="Release train" title="The road to v2" slug="roadmap">
          <ul className="mt-8 divide-y divide-line border-y-2 border-line">
            {RELEASES.map(([v, t], i) => (
              <li key={v} className="flex items-baseline gap-4 py-3 font-mono text-sm">
                <span className="w-12 shrink-0 tabular-nums text-accent">{v}</span>
                <span className="text-content">{t}</span>
                {i === 0 && (
                  <span className="ml-auto eyebrow text-accent">◂ you are here</span>
                )}
              </li>
            ))}
          </ul>
        </Section>
      </main>
      <Footer />
    </>
  );
}
