# Decisions

Choices made without asking, with the reason for each.

## Setup
- **Working directory** is `~/kestrel-site`; repo is public at `aswinlegarcon/kestrel-site` (name was free, no suffix needed).
- **Tailwind CSS v3.4**, not v4. The brief asks for a "Tailwind config from the tokens"; v3 keeps tokens in `tailwind.config.ts`, where v4 moves them into CSS.
- **Latest majors for everything else** (React 19, React Router 7, Vite 8, Framer Motion 15, TypeScript 7) because that is what a fresh install resolves to.
- **Fonts:** Inter Variable and JetBrains Mono Variable from Fontsource, self-hosted. JetBrains Mono over Geist Mono because its Fontsource variable package is the better-supported one.

## Phase 1: research
- **Screenshots and style extraction ran through a Playwright script** using the Chromium already cached on this machine, not through the in-app browser. The in-app browser cannot save a screenshot to a chosen path or take full-page captures; Playwright does both in one pass. The in-app browser was used for hover, scroll and mobile-menu checks.
- **`/research` is git-ignored** (screens, raw data and `DESIGN_ANALYSIS.md` stay local). Only `DESIGN_SYSTEM.md` is committed, as the brief asks.
- **No `npm run build` for phase 1**: there is no source yet. Builds start with phase 2.
- **Reference pages with no Kestrel counterpart** (hardware keyboard, wallpapers, merch, iOS app, careers, press, customers stories, comparison pages) are not rebuilt. Careers and customers content is folded into `/about` and `/teams`.

## Design
- **Navbar is a full-width sticky bar** that turns translucent and blurred after scrolling, rather than the reference's always-floating rounded bar. The brief asks for "sticky translucent blurred", and this keeps the layout Kestrel's own.
- **Section headings are large with a mono eyebrow**, not the reference's small two-tone headings, for the same reason.
- **Primary button fill is `#6B4BF6`**, one step darker than the brand violet `#7C5CFF`, because white text on `#7C5CFF` is 4.3:1 and fails WCAG AA. The brand violet is used for glows, rings and accents.
- **A pointer-tracked spotlight on cards** is added even though the reference does not have one site-wide, because the brief asks for it.
- **Every company, person, extension, statistic and quote on the site is invented.** The footer says so, so nobody mistakes the testimonials or numbers for real ones.
