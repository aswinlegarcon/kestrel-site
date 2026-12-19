# Kestrel

- **Live site:** not deployed yet. The Netlify CLI on this machine is not signed in; see [BLOCKERS.md](BLOCKERS.md) for the three commands that finish it.
- **Repository:** https://github.com/aswinlegarcon/kestrel-site

An original marketing site for **Kestrel**, a fictional keyboard-driven command launcher for developers.

This is a design study. It was built after studying how a well-made dark launcher site is structured (layout rhythm, type hierarchy, motion), and it uses its own name, logo, palette, copy, icons and product artwork. No text, image, icon or other asset was copied from any other site. Every company, person, extension, quote and number on the site is invented.

## Tech stack

| Layer | Choice |
| --- | --- |
| Build | Vite 8 |
| UI | React 19, TypeScript 7 |
| Styling | Tailwind CSS 3.4 with tokens in `tailwind.config.ts` |
| Motion | Framer Motion 15 (`LazyMotion` with the small `domAnimation` bundle) |
| Routing | React Router 7 |
| Fonts | Inter Variable and JetBrains Mono Variable, self-hosted through Fontsource |
| Hosting | Static output in `dist`, configured for Netlify in `netlify.toml` |

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check, then build to dist/
npm run preview  # serve dist/ at http://localhost:4173
```

## Pages

| Route | What it is |
| --- | --- |
| `/` | Home: typing launcher demo, feature sections, extensions, AI, shortcuts, testimonials, pricing teaser |
| `/extensions` | The Aviary: 42 invented extensions with search, category chips and sorting |
| `/pricing` | Billing toggle, three plans, enterprise strip, comparison table, FAQ |
| `/teams` | Shared commands, private registry, onboarding bundles, admin controls |
| `/ai` | Kestrel AI: modes, models, privacy, saved prompts |
| `/changelog` | Release timeline with a platform filter |
| `/blog`, `/blog/:slug` | Seven posts with category filter |
| `/manifesto` | Poster-style statement of principles |
| `/download` | Detects your operating system and offers that build |
| `/docs` | Developer landing page: quick start, guides, API list |
| `/about` | Story, timeline, values, team, careers, contact |
| `/legal/privacy`, `/legal/terms` | Sample legal pages with a table of contents |
| `/styleguide` | Every token and component, rendered live |
| anything else | Custom 404 |

Press **Cmd/Ctrl + K** on any page to open a working command palette that navigates the site.

## Project layout

```
src/
  components/ui/        Button, Badge, Kbd, Card, Tabs, Accordion, Icon, Logo, Window, layout and motion helpers
  components/layout/    Navbar, Footer
  components/sections/  PageHero, CtaBand, FeatureRow, PlanCard, ExtensionCard
  components/mock/      Product illustrations built in HTML and CSS
  data/                 Extensions, pricing, changelog and blog content
  lib/                  Site map, SEO hook, platform detection
  pages/                One file per route
```

## Project notes

- [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md): tokens, components, motion principles and page blueprints
- [DECISIONS.md](DECISIONS.md): choices made along the way, with reasons
- [PROGRESS.md](PROGRESS.md): phase checklist with timestamps
- [BLOCKERS.md](BLOCKERS.md): what could not be completed
- [FINAL_REPORT.md](FINAL_REPORT.md): summary, Lighthouse scores and what was simplified
