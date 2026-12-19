# Kestrel design system

Kestrel is a fictional keyboard-driven command launcher for developers. This document is
the original design spec for its marketing site. It was written after studying how a
best-in-class dark launcher site is structured (layout rhythm, type hierarchy, motion),
and it deliberately uses its own palette, logo, copy, artwork and components.

## 1. Brand

- **Name:** Kestrel. A kestrel hovers in place, then dives precisely: the metaphor for a
  launcher that waits on one hotkey and takes you straight to the thing.
- **Logo:** a rounded-square tile with a violet-to-cyan gradient and a white "dive" mark
  (an abstract wing/chevron cut by a keystroke line). Wordmark set in Inter 600.
- **Voice:** dry, precise, developer-to-developer. Short sentences. Numbers over adjectives.
  No exclamation marks.
- **Vocabulary:** the launcher window is "the bar"; the hotkey is "the dive key";
  extensions live in "the Aviary"; the team workspace is "a Flock"; the AI is "Kestrel AI".

## 2. Tokens

### Colour

| Token | Value | Use |
| --- | --- | --- |
| `ink-950` | `#07070B` | deepest wells, footer |
| `ink-900` | `#0B0B10` | page background |
| `ink-850` | `#101017` | raised sections |
| `ink-800` | `#14141C` | cards |
| `ink-700` | `#1B1B26` | card hover, inputs |
| `ink-600` | `#262635` | chips, key faces |
| `ink-500` | `#35354A` | strong borders |
| `fg` | `#F4F3FA` | headings, primary text |
| `fg-muted` | `#A9A7BD` | body text |
| `fg-subtle` | `#8785A0` | captions, meta (AA on all ink surfaces) |
| `fg-faint` | `#55536A` | decorative only |
| `violet-300` | `#B3A1FF` | accent text on dark |
| `violet-400` | `#9881FF` | hover accents |
| `violet-500` | `#7C5CFF` | brand, glows, focus ring |
| `violet-600` | `#6B4BF6` | primary button fill (AA with white text) |
| `violet-700` | `#4F31C4` | pressed |
| `cyan-300` | `#7FF3E8` | accent text |
| `cyan-400` | `#2EE6D6` | brand secondary, success-ish highlights |
| `cyan-600` | `#14B8AA` | pressed |
| `amber` | `#FFB84D` | warnings, "improved" tag |
| `rose` | `#FF6B8B` | errors, "fixed" tag |
| `lime` | `#9BE564` | "new" tag |
| `line` | `rgba(255,255,255,0.08)` | hairlines |
| `line-strong` | `rgba(255,255,255,0.14)` | hover hairlines |

### Gradients

- `brand`: `linear-gradient(120deg, #7C5CFF 0%, #5B8CFF 45%, #2EE6D6 100%)`
- `brand-text`: `linear-gradient(100deg, #C9BCFF 0%, #9881FF 35%, #2EE6D6 100%)`
- `aurora`: stacked radial gradients, violet at top-left, cyan at bottom-right, 20 to 35% alpha, blurred 80px
- `surface`: `linear-gradient(180deg, rgba(255,255,255,0.05), rgba(255,255,255,0.015))`
- `hairline`: `linear-gradient(90deg, transparent, rgba(255,255,255,0.16), transparent)`
- `gradient-border`: 1px mask border running `rgba(124,92,255,0.6)` to `rgba(255,255,255,0.06)` to `rgba(46,230,214,0.5)`

### Typography

Families: **Inter Variable** (sans), **JetBrains Mono Variable** (mono). Both self-hosted
through Fontsource.

| Role | Size / line-height | Weight | Tracking |
| --- | --- | --- | --- |
| `display` | clamp(44px, 7.2vw, 88px) / 1.0 | 600 | -0.04em |
| `h1` | clamp(38px, 5.4vw, 64px) / 1.04 | 600 | -0.035em |
| `h2` | clamp(30px, 3.8vw, 46px) / 1.08 | 600 | -0.03em |
| `h3` | 22px / 1.25 | 600 | -0.015em |
| `lead` | clamp(17px, 1.5vw, 20px) / 1.55 | 400 | -0.005em |
| `body` | 16px / 1.65 | 400 | 0 |
| `small` | 14px / 1.55 | 400 | 0 |
| `eyebrow` | 12px / 1 mono, uppercase | 500 | 0.14em |
| `micro` | 11px / 1.3 mono | 500 | 0.04em |

Kestrel's section headings are large with a mono eyebrow above them and one gradient
phrase, which is a different hierarchy from the small two-tone headings of the reference.

### Spacing

4px base: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128, 160.
Section padding: 80px mobile, 112px tablet, 144px desktop. Card padding 24 to 32px.

### Layout

- Containers: `narrow` 760px, `default` 1180px, `wide` 1320px. Gutters 20px mobile, 32px tablet+.
- Breakpoints: 640, 768, 1024, 1280, 1536 (Tailwind defaults). Verified at 390, 768, 1024, 1440, 1920.
- Grids: 12 column mental model; cards in 1 / 2 / 3 columns; bento uses a 6 column grid.

### Radius

`sm` 6, `md` 10, `lg` 14, `xl` 20, `2xl` 28, `full`. Buttons `md`, cards `xl`, windows `xl`, keys `md`.

### Shadows

- `ring`: `0 0 0 1px rgba(255,255,255,0.08)`
- `card`: `inset 0 1px 0 rgba(255,255,255,0.06), 0 0 0 1px rgba(255,255,255,0.07), 0 24px 48px -24px rgba(0,0,0,0.7)`
- `window`: `inset 0 1px 0 rgba(255,255,255,0.1), 0 0 0 1px rgba(255,255,255,0.09), 0 40px 100px -30px rgba(0,0,0,0.9), 0 0 120px -20px rgba(124,92,255,0.25)`
- `key`: `inset 0 1px 0 rgba(255,255,255,0.14), inset 0 -2px 0 rgba(0,0,0,0.5), 0 0 0 1px rgba(0,0,0,0.8), 0 3px 0 #050508, 0 6px 12px rgba(0,0,0,0.5)`
- `glow-violet`: `0 0 0 1px rgba(124,92,255,0.5), 0 0 32px -4px rgba(124,92,255,0.55)`
- `glow-cyan`: `0 0 0 1px rgba(46,230,214,0.45), 0 0 32px -6px rgba(46,230,214,0.45)`

### Textures

- `bg-grid`: 1px lines every 56px at 4% white, radially masked.
- `bg-dots`: 1px dots every 22px at 10% white.
- `bg-noise`: inline SVG fractal noise at 5% opacity, `mix-blend-mode: overlay`.

## 3. Motion principles

1. **One easing.** `cubic-bezier(0.16, 1, 0.3, 1)` (ease-out-expo) for entrances; plain `ease` for colour.
2. **Three speeds.** 150ms (hover/press), 300ms (state change: tabs, accordion, drawer), 700ms (scroll reveal).
3. **Reveal once.** Sections fade up 18px with a 6px blur-out, staggered 70ms between children, triggered at 15% visibility, never replayed.
4. **Light follows the pointer.** Cards carry a violet/cyan radial spotlight that tracks the cursor (Framer Motion values), plus a border highlight at the same point.
5. **Keys feel pressed.** Keycaps translate 2px and lose their bottom shadow on press; the hero and CTA key chords pulse on a 3s loop.
6. **The product performs.** The hero bar types real queries, results resolve, a row is selected, then it loops. Each demo is a deterministic script, not a video.
7. **Respect preferences.** With `prefers-reduced-motion: reduce`: no parallax, no marquee drift, no typing loop (static final frame), reveals become plain opacity.
8. **Page transitions.** 250ms fade + 8px rise on route change; scroll resets to top.

## 4. Component inventory

Foundations: `Container`, `Section`, `SectionHeading` (eyebrow + title + lead), `GradientText`, `Logo`, `Icon` (original 24px stroke set).

Controls: `Button` (primary / secondary / ghost; sm / md / lg; optional trailing arrow and key hint), `Badge` (neutral / violet / cyan / lime / amber / rose), `Kbd` (keycap, sm / md / lg, glowing variant), `Tabs` (segmented control with sliding pill), `Accordion`, `Toggle` (billing switch), `Input`.

Surfaces: `Card` (pointer spotlight, optional gradient border), `Window` (mock app chrome), `Marquee`, `Reveal` / `RevealGroup`.

Product mocks (all HTML/CSS): `PaletteDemo` (typing launcher), `ClipboardMock`, `SnippetMock`, `TilingMock`, `AiChatMock`, `KeyCluster`, `HeroBackdrop`.

Layout: `Navbar` (sticky, full-width, turns translucent + blurred with a hairline after 8px of scroll; mobile drawer), `Footer` (five link columns, newsletter, social icons), `CommandPalette` (Cmd/Ctrl+K site navigation), `PageHero`, `CtaBand`.

States: every interactive element has hover, active and `:focus-visible` (2px violet ring with 2px ink offset).

## 5. Page blueprints

### `/` Home
1. **Hero**: announcement badge, display headline, lead, primary "Download" + secondary "Browse extensions", platform hint in mono. Below the copy sits the live `PaletteDemo` inside a glowing window, over the aurora + perspective grid, with floating keycaps.
2. **Social proof strip**: "Trusted by teams at" + marquee of invented wordmarks, three headline stats.
3. **Feature: Launch** (mock right): fuzzy launcher with ranked results, latency readout.
4. **Feature: Clipboard timeline** (mock left).
5. **Feature: Snippets and tiling** (two-up bento with mini demos).
6. **Extensions grid**: category tabs, 8 extension cards, link to the Aviary.
7. **Kestrel AI**: chat mock with tool calls, three capability cards.
8. **Keyboard**: key cluster with the dive chord glowing and a shortcut cheat-sheet.
9. **Testimonials**: masonry of six quotes from invented developers.
10. **Pricing teaser**: three compact plans.
11. **Final CTA**: big key chord, headline, download.
12. **Footer**.

### `/extensions` (the Aviary)
Hero with search field (focus on `/`), category chips with counts, sort tabs, responsive grid of 40 invented extensions (glyph tile, name, author, description, installs, command count), empty state, "build your own" band.

### `/pricing`
Hero, monthly/yearly toggle (yearly saves 20%), three plan cards (Free / Pro / Team) with the middle raised, enterprise strip, grouped comparison table, FAQ accordion, CTA.

### `/teams`
Hero with orbiting avatar rings, logo strip, three alternating feature rows (shared commands, private extensions, onboarding), admin/security grid, quote, CTA.

### `/ai`
Hero with chat mock, three modes (Ask / Act / Automate) in tabs, model picker table with speed and context meters, privacy section, prompt gallery, CTA.

### `/changelog`
Title + platform tabs, timeline with sticky version rail, per-release banner, New / Improved / Fixed groups.

### `/blog` and `/blog/:slug`
Featured post, category tabs, three-column card grid; post page with narrow prose column, author row, reading time, next-post links.

### `/manifesto`
Poster typography: large statements that light up as they scroll into view, numbered principles, signature.

### `/download`
Detects the visitor's OS and promotes that build, other platforms listed below, install-by-terminal command with copy button, requirements, "what happens next" steps.

### `/docs`
Docs landing: search, quick-start code window, topic cards, API primitives list, community links.

### `/about`
Mission, numbers, timeline, values, team grid (initial avatars), hiring CTA.

### `/legal/privacy`, `/legal/terms`
Narrow prose layout with sticky table of contents.

### `*` 404
Glitching key chord, "Command not found", suggestions and the command palette hint.

### `/styleguide`
Every token and component rendered for review.
