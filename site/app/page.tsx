import { Nav } from "./components/Nav";
import { Footer } from "./components/Footer";
import { Divider } from "./components/Divider";
import { Section } from "./components/Section";
import { Card } from "./components/Card";
import { CommandLine } from "./components/CommandLine";
import { RefCode } from "./components/RefCode";
import { DuotonePlate } from "./components/Duotone";
import { roman } from "./lib/refcode";
import { site } from "./lib/site";

const FEATURES: [string, string][] = [
  ["Reads The Taste", "Seven Nous properties studied; their tokens, motion, and voice extracted into a field guide — not screenshotted, decoded."],
  ["Compiles The Signatures", "Amber terminal, dashed rules, ref-codes, hard offset shadows, marching ants — each rebuilt as a real, reusable component."],
  ["Ships As An Instrument", "Live counters, hand-rolled charts, and a typing agent. Nothing glossy. Everything labeled, measured, and honest."],
];

const STATS: [string, string][] = [
  ["07", "Properties studied"],
  ["60+", "Design tokens"],
  ["06", "Signature motions"],
  ["v2", "Release target"],
];

const RELEASES: [string, string][] = [
  ["v0.1", "Foundation + atoms + voice spine"],
  ["v0.2", "The paper pole — hero, install, features"],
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
        {/* —— hero: define-by-negation —— */}
        <section className="wrap pt-16 pb-12 md:pt-24 animate-rise">
          <div className="flex items-baseline justify-between gap-4">
            <span className="eyebrow">{site.kicker}</span>
            <RefCode slug="hero" label={`EST · ${roman(2026)}`} />
          </div>

          <h1 className="mt-8 font-pixel uppercase leading-[0.95] text-[clamp(2.25rem,7vw,5rem)]">
            <span className="block text-muted">Not a landing page.</span>
            <span className="block text-muted">Not a template.</span>
            <span className="block">An instrument.</span>
          </h1>

          <p className="mt-7 max-w-2xl font-serif text-xl md:text-2xl">
            An independent homage to Nous Research, reverse-engineered from seven live properties
            and rebuilt from scratch as real components.
          </p>

          <div className="mt-8 grid max-w-xl gap-3">
            <CommandLine command="git clone https://github.com/NousResearch/hermes-garden" />
            <CommandLine command="cd hermes-garden/site && pnpm i && pnpm dev" />
          </div>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 eyebrow">
            <span>Open Source • MIT</span>
            <span>v0.2 — The Paper Pole</span>
            <span className="inline-flex items-center gap-1.5">
              <span className="pulse inline-block h-1.5 w-1.5 rounded-full bg-accent" /> Building in public
            </span>
          </div>
        </section>

        <Divider slug="plates" />

        {/* —— first fold break: the two poles, side by side —— */}
        <section className="wrap grid items-stretch gap-6 py-12 md:grid-cols-2">
          <DuotonePlate />

          {/* amber glimpsed early (council Q2); the full machine ships in v0.3 */}
          <figure data-theme="phosphor" className="flex flex-col border-2 border-frame bg-surface p-6">
            <span className="eyebrow">Plate 02 · Phosphor</span>
            <pre className="mt-4 whitespace-pre-wrap font-terminal text-xl leading-snug text-content">
              <span className="text-accent">❯</span> how did we fix the docker networking issue?{"\n"}
              <span className="text-muted">session_search &quot;docker networking&quot;   1.4s</span>{"\n"}
              Found it — custom overlay network, explicit aliases,{"\n"}
              dns 8.8.8.8 as fallback.<span className="blink" aria-hidden>█</span>
            </pre>
            <figcaption className="mt-auto pt-5 eyebrow">The full machine → v0.3</figcaption>
          </figure>
        </section>

        <Divider slug="features" />

        {/* —— features —— */}
        <Section id="features" eyebrow="What this is" title="Read · Compile · Ship" slug="features">
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {FEATURES.map(([title, body]) => (
              <Card key={title}>
                <h3 className="font-display text-lg font-extrabold uppercase leading-tight">{title}</h3>
                <p className="mt-3 font-serif text-[15px] text-muted">{body}</p>
              </Card>
            ))}
          </div>
        </Section>

        <Divider slug="stats" />

        {/* —— big-stat band —— */}
        <section className="wrap grid grid-cols-2 gap-8 py-12 md:grid-cols-4">
          {STATS.map(([n, label]) => (
            <div key={label}>
              <div className="font-display text-5xl font-extrabold tabular-nums leading-none md:text-6xl">{n}</div>
              <div className="mt-2 eyebrow">{label}</div>
            </div>
          ))}
        </section>

        <Divider slug="roadmap" />

        {/* —— roadmap train —— */}
        <Section id="roadmap" eyebrow="Release train" title="The road to v2" slug="roadmap">
          <ul className="mt-8 divide-y divide-line border-y-2 border-line">
            {RELEASES.map(([v, t]) => (
              <li key={v} className="flex items-baseline gap-4 py-3 font-mono text-sm">
                <span className="w-12 shrink-0 tabular-nums text-accent">{v}</span>
                <span className="text-content">{t}</span>
                {v === "v0.2" && <span className="ml-auto eyebrow text-accent">◂ you are here</span>}
              </li>
            ))}
          </ul>
        </Section>
      </main>
      <Footer />
    </>
  );
}
