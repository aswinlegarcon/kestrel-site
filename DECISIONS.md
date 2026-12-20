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

## Phase 2: foundation
- **The command palette (Cmd/Ctrl+K) was built here, not in phase 5**, because the navbar's "Jump to..." button needs it to exist.
- **Tabs slide their pill with measured offsets and a CSS transition** instead of Framer Motion's layout animation. Layout animation needs the larger `domMax` feature bundle; the site ships the smaller `domAnimation` bundle through `LazyMotion`.
- **Accordion height animates with CSS grid rows (0fr to 1fr)**, so no JavaScript measures heights.
- **Icons are an original 60-glyph stroke set** in `Icon.tsx`. No icon library and no brand logos (the download page uses generic device glyphs and text labels for operating systems).
- **Page transitions are enter-only** (fade and 8px rise keyed on the path). Exit animations with lazy routes and Suspense caused more risk than value.
- **SEO tags are set per page by a small `useSeo` hook**, with static defaults in `index.html` for crawlers that do not run scripts.

## Phase 3: home page
- **Hero headline is "Think it. Type it. Done."** with the live launcher demo directly under the buttons. The reference keeps its product shot below the fold; Kestrel shows the product first.
- **Hero artwork is CSS only**: two drifting aurora lights, a masked grid, a perspective grid floor, six floating keycaps and a noise film. No canvas, WebGL or 3D.
- **Every product illustration is live HTML/CSS** driven by small scripted loops (typing, selection, tiling layouts). With `prefers-reduced-motion` each one renders a still final frame.
- **Fictional addresses use the reserved `.example` domain** (for instance `ci.acme.example`) so no mock URL can point at a real site.
- **Extension cards put "Install" in the footer row**, because at four columns the name was being truncated next to it.
- **`.grid > *` and `.flex > *` get `min-width: 0` globally**, and sections clip horizontal overflow, which removed the mobile overflow caused by long code lines and decorative glows.
- **Full-page screenshots sometimes show blank patches** where a blurred or animated layer was mid-frame. Viewport screenshots of the same spot are correct, so those are treated as the source of truth during review.

## Phase 4: other pages
- **`/ai` was built; `/pro` redirects to `/pricing`.** The brief allows either. The paid-plan pitch lives on the pricing page, so a separate `/pro` page would repeat it.
- **`/privacy` and `/terms` redirect to `/legal/privacy` and `/legal/terms`**, so the short URLs people guess also work.
- **The blog has seven posts, not three**: three long reads and four shorter notes, so every card in the list opens a real page.
- **Blog post bodies are plain data blocks** (paragraph, heading, list, code, quote) rendered by one component, not hand-written JSX per post.
- **The download button does not download anything.** Clicking it shows a note that Kestrel is fictional. The terminal install command uses the reserved `get.kestrel.example` host and says so.
- **Legal pages carry a visible notice** that they are sample text for a design study and not real legal documents.
- **Docs guide cards are informational, not links**, because there are no guide pages behind them. The quick start, guide filter and API list are all live.
- **AI model names are invented** (Kite, Peregrine). No real model or provider is named.
- **Extension, changelog, pricing and blog content live in `src/data/`** so pages stay presentational.

## Phase 5: polish and motion
- **The site stays a client-rendered SPA; no prerendering.** A baseline Lighthouse run on the production build scored 97 for performance, so static prerendering was not worth the hydration risk it adds.
- **The site origin is read from the build environment.** `vite.config.ts` uses `SITE_URL`, then Netlify's `URL`, then `http://localhost:4173`. Canonical links, Open Graph tags, `sitemap.xml` and `robots.txt` all use it, so a Netlify build gets the right host with no edits.
- **`sitemap.xml` and `robots.txt` are generated at build time** by a small Vite plugin, which reads blog slugs from `src/data/posts.ts`.
- **`public/og.png` was rendered once** from `scripts/og-template.html` with a headless browser (1200x630). Re-render it only if the headline changes.
- **The mobile drawer is a sibling of the header, not a child.** The header's `backdrop-filter` makes it the containing block for `position: fixed` children, which collapsed the drawer and made its links unclickable. An automated click test caught this.
- **Reveal animations fade opacity in 0.4s** while the rise and unblur take 0.7s, which shortens the moment text is at low contrast.
- **Prettier was added** (`npm run format`) with single quotes and a 140 character line width.
- **Reduced motion:** a global CSS rule cuts animation and transition durations, Framer Motion runs with `reducedMotion="user"`, and each scripted demo checks `useReducedMotion` and renders a still frame.

## Phase 6: verification
- **Screenshots and checks ran through Playwright scripts** (overflow detection, console and network capture, link crawl, interaction tests), with spot checks in the in-app browser. The scripts cover every route at every width in one pass, which the in-app browser cannot do.
- **Lighthouse ran against `vite preview`** (the production build on localhost) using the cached Chromium, with default mobile emulation and throttling.
- **The closing call-to-action reveals without fading.** Lighthouse's contrast audit kept catching its button part-way through the fade. `Reveal` gained a `solid` option that rises and sharpens while staying fully opaque.
- **Plan and extension cards take a heading level.** On `/pricing` and `/extensions` they are `h2` because they sit directly under the page `h1`; on the home page they stay `h3` under a section `h2`.
- **The route-loading fallback is a full screen tall**, so the footer is never on screen while a lazy page loads. That removed a 0.07 layout shift on every inner page.
- **`/download` keeps its lead text fixed** and shows the detected platform on its own fixed-height line, which removed a 0.10 layout shift when detection finished.
- **The 404 page scores 66 for SEO on purpose.** It is marked `noindex`, which is correct for a page that should not be indexed, and Lighthouse counts that against it.
- **Inner pages have a later largest paint than the home page** (about 2.7 s against 0.9 s in the throttled test) because each is a lazily loaded chunk. Performance still scores 95 or more, so the smaller first download was kept.

## Phase 7: deploy
- **Not deployed.** The Netlify CLI has no session and no token on this machine, and `netlify login` needs the account owner to approve access in a browser. Per the instruction to leave Netlify alone if it is not accessible, nothing was deployed and no other host was substituted. `BLOCKERS.md` has the three commands that finish it.
- **`netlify.toml` uses redirect rules in the file as well as `public/_redirects`.** Both carry the SPA rule `/* /index.html 200`; the TOML also holds the short-URL redirects, security headers and cache headers. The config was validated with `netlify build --offline`.
- **A Content-Security-Policy is set** (`default-src 'self'`, inline styles allowed because Framer Motion and the hero use style attributes, `data:` images allowed for the noise texture). It could not be exercised locally because `vite preview` does not send Netlify headers, so check the first deploy's console for CSP reports.
- **Continuous deploys from GitHub are not linked.** That also needs a signed-in Netlify session.
- **The README says "not deployed yet" where the live URL belongs**, rather than a guessed address.
- **The styleguide gained four composite blocks** (extension card, plan card, launcher demo, key cluster) so it shows every reusable piece, not only the primitives.

## Phase 7: deploy (completed after sign-in)
- **Site name is `kestrel-1f7462`** (random suffix, as the brief asks), on the account's only team.
- **Deployed with `netlify deploy --build --prod`.** The build picked up Netlify's `URL`, so canonical links, Open Graph tags, the sitemap and `robots.txt` carry the live host without any edit.
- **Fonts are never inlined** (`assetsInlineLimit: 0` in `vite.config.ts`). Vite had inlined one small font subset as a `data:` URI, which the policy's `font-src 'self'` blocked on the live site.
- **The Content-Security-Policy allows one inline script by hash.** Netlify adds a badge to sites on the free plan; its inline script was being blocked and logged an error on every page. The hash in `netlify.toml` allows exactly that script. If Netlify changes it, the console prints the new hash.
- **`interest-cohort` was removed from `Permissions-Policy`.** Current Chrome does not recognise it and logs a warning.
- **Deploy-on-push is not linked.** `netlify init` cannot connect a repository without an interactive terminal. See `BLOCKERS.md`.
- **`netlify init` side effects were undone.** Without being asked, it added a Netlify MCP server to Claude Code's local config for this folder and installed 16 Netlify skills under `.claude/skills`. Both were removed, since neither was requested. To have them, run `npx netlify-cli init` yourself.
