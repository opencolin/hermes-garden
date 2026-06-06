// Voice-locked site config. Copy here is a design object — no lorem, ever.
export const site = {
  name: "Hermes Garden",
  wordmark: ["Hermes", "Garden"] as const,
  url: "https://hermes-garden.vercel.app",
  title: "Hermes Garden — an homage to Nous Research",
  description:
    "An independent homage to the taste of Nous Research and Hermes Agent. Built by studying the instrument, not copying the pixels.",

  // The north-star, define-by-negation thesis (drives the v0.2 hero headline).
  kicker: "Open Source • MIT • A study in taste",
  thesis:
    "Not a landing page. Not a template. An instrument — reverse-engineered from the taste of Nous Research, then rebuilt from scratch.",
  tagline: "Taste, compiled.",

  nav: [
    { label: "Machine", href: "/#machine" },
    { label: "Skills", href: "/skills" },
    { label: "Docs", href: "/docs" },
  ],

  links: [
    { label: "GitHub", href: "https://github.com/NousResearch" },
    { label: "HuggingFace", href: "https://huggingface.co/NousResearch" },
    { label: "Discord", href: "https://discord.gg/jqVphNsB4H" },
    { label: "Nous Research", href: "https://nousresearch.com" },
  ],
} as const;
