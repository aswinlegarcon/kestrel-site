# Final report

## Outcome

The Kestrel site is built, verified and pushed. **It is not deployed**: the Netlify CLI on this machine is not signed in, and signing in needs you to approve access in a browser. Everything the deploy needs is committed, and three commands finish it (see Blockers).

- **Live Netlify URL:** none yet
- **GitHub:** https://github.com/aswinlegarcon/kestrel-site

## Pages built

| Route | Contents |
| --- | --- |
| `/` | Hero with a scripted, typing launcher demo; social proof marquee and stats; launch and clipboard feature rows; automate bento (snippets, window tiling, quicklinks, script commands); extensions showcase with category tabs; Kestrel AI; interactive shortcut key cluster; testimonials; pricing teaser; closing call to action |
| `/extensions` | 42 invented extensions, live search (`/` focuses it), 7 category chips with counts, 3 sort modes, empty state, "build your own" band |
| `/pricing` | Monthly/yearly toggle, 3 plan cards, enterprise strip, grouped comparison table, 6-question FAQ accordion |
| `/teams` | Orbiting avatar hero, stats, 3 feature rows with mocks, 6 admin and security cards, quote |
| `/ai` | Chat mock, Ask / Act / Automate tabs, model table with meters, privacy cards, saved prompts |
| `/changelog` | 6 releases with banners, New / Improved / Fixed groups, platform filter, sticky version rail |
| `/blog` | Featured post, category filter, 6 cards |
| `/blog/:slug` | 7 posts (3 long reads, 4 shorter notes) with cover art, prose, code blocks and "keep reading" |
| `/manifesto` | Poster typography, statements that light up at mid-screen, 6 principles |
| `/download` | Operating system detection, platform switcher, terminal install with copy button, next steps |
| `/docs` | Quick start with a switching code window, 8 guide cards with a live filter, API list |
| `/about` | Numbers, story and timeline, values, team grid, open roles, community and contact |
| `/legal/privacy`, `/legal/terms` | Prose layout with a sticky table of contents |
| `/styleguide` | Every token and component, rendered live |
| any other path | Custom 404 with suggestions and the palette shortcut |

`/pro`, `/privacy` and `/terms` redirect to `/pricing`, `/legal/privacy` and `/legal/terms`.

Site-wide: sticky blurred navbar with a mobile drawer, footer with five link columns, newsletter field and social icons, and a working **Cmd/Ctrl + K** command palette.

## Lighthouse

Run with Lighthouse's default mobile emulation and throttling against the production build served by `vite preview`. Targets were 90+ performance, 95+ accessibility, 95+ SEO.

| Route | Performance | Accessibility | Best practices | SEO | LCP | TBT | CLS |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | 98 | 100 | 100 | 100 | 0.9 s | 160 ms | 0 |
| `/extensions` | 96 | 100 | 100 | 100 | 2.8 s | 50 ms | 0 |
| `/pricing` | 96 | 100 | 100 | 100 | 2.8 s | 40 ms | 0 |
| `/teams` | 97 | 100 | 100 | 100 | 2.6 s | 20 ms | 0 |
| `/ai` | 96 | 100 | 100 | 100 | 2.6 s | 70 ms | 0 |
| `/changelog` | 96 | 100 | 100 | 100 | 2.8 s | 40 ms | 0 |
| `/blog` | 96 | 100 | 100 | 100 | 2.8 s | 40 ms | 0 |
| `/blog/the-28-millisecond-bar` | 96 | 100 | 100 | 100 | 2.8 s | 40 ms | 0 |
| `/manifesto` | 97 | 100 | 100 | 100 | 2.6 s | 20 ms | 0 |
| `/download` | 96 | 100 | 100 | 100 | 2.8 s | 20 ms | 0 |
| `/docs` | 96 | 100 | 100 | 100 | 2.8 s | 20 ms | 0 |
| `/about` | 96 | 100 | 100 | 100 | 2.8 s | 20 ms | 0 |
| `/legal/privacy` | 97 | 100 | 100 | 100 | 2.6 s | 30 ms | 0 |
| `/legal/terms` | 96 | 100 | 100 | 100 | 2.8 s | 20 ms | 0 |
| `/styleguide` | 96 | 100 | 100 | 100 | 2.8 s | 70 ms | 0 |
| `/nope (404 page)` | 96 | 100 | 100 | 66 | 2.8 s | 20 ms | 0 |

Across the 15 real pages the lowest scores are **96 performance, 100 accessibility, 100 best practices and 100 SEO**, so all three targets are met.

- The 404 page scores 66 for SEO because it is marked `noindex`. That is deliberate.
- Inner pages paint their largest element at about 2.7 s in the throttled test, against 0.9 s on the home page, because each is a lazily loaded chunk. Performance is still 96 or more.
- These numbers come from a local server. A real deploy adds network distance and Netlify's compression and caching, so expect small differences.
- The first pass found accessibility as low as 88 (`/about`) and layout shift of 0.07 to 0.10 on inner pages. Those were fixed and re-measured; `DECISIONS.md` lists each fix.

## Verification that was run

- Every route opened at 390, 768, 1024, 1440 and 1920 px on the production build: no horizontal overflow, no console errors or warnings.
- Link crawl from 24 starting URLs: 51 unique internal links, none broken; every `#anchor` target exists; no failed requests.
- Interaction tests: palette open, search, navigate and close; mobile drawer open and navigate; extension search and empty state; billing toggle; hash links.
- Reduced motion: the launcher demo holds a still frame and no CSS animation runs.
- `robots.txt`, `sitemap.xml` (21 URLs), `og.png` and `favicon.svg` all return 200 with the right content type.

## What was skipped or simplified

- **3D and WebGL hero art** is replaced by CSS: aurora lights, a masked grid, a perspective grid floor and floating keycaps.
- **Isometric illustrations, product screenshots and video** are replaced by live HTML/CSS mocks.
- **Real logos and avatars** are replaced by invented wordmarks and initial avatars. No brand logos appear anywhere, including on the download page.
- **`/pro`** is a redirect to `/pricing`; the AI story has its own `/ai` page.
- **Reference pages with no Kestrel counterpart** were not rebuilt: hardware keyboard, wallpapers, merchandise, iOS app, press, customer stories, comparison pages. Careers and contact live on `/about`.
- **No prerendering.** The site is a client-rendered single-page app. It scored well enough without it.
- **The download button, newsletter form and docs guide cards have no backend.** The button explains that Kestrel is fictional, the form confirms locally, and the guide cards are informational.
- **Netlify deploy and the GitHub-to-Netlify link** were not done (see below), so the live-site re-check of home, pricing, extensions and a 404 was done on the local production build only.

## Originality

No text, image, icon, logo or other asset was taken from the reference site, and nothing is hotlinked. The reference was studied for structure and system only; the analysis stays in the git-ignored `/research` folder. Kestrel has its own name, logo, palette (ink `#0B0B10`, violet `#7C5CFF`, cyan `#2EE6D6`), icon set, copy and product artwork. The footer states that the product and everything said about it are invented.

## Blockers

Things that could not be completed after at least three attempts.

### 1. Netlify deploy: the CLI is not signed in

**Status:** not deployed. Everything else for the deploy is ready.

**What was tried**

1. `netlify status` and `netlify sites:list` (through `npx netlify-cli`, version 27.31.0). Both answer "Not logged in" / "Authentication required".
2. Looked for an existing session: `~/.config/netlify/config.json` holds only a CLI id and a telemetry flag, with no user or token, and no `NETLIFY_AUTH_TOKEN` is set in the environment.
3. `netlify login` is the only remaining route. It opens a browser page where the account owner must approve access for the CLI. That is an authorisation on your Netlify account, so it was left for you, as you asked ("if Netlify cannot be accessible, leave that part alone").

No other host was used in its place.

**To finish it (about two minutes)**

```bash
cd ~/kestrel-site
npx netlify-cli login
npx netlify-cli sites:create --name kestrel-$(openssl rand -hex 3)
npx netlify-cli deploy --build --prod
```

`netlify.toml` already sets the build command, the publish folder, the SPA redirect, security headers and cache headers. The build reads Netlify's `URL` variable, so canonical links, Open Graph tags, `sitemap.xml` and `robots.txt` pick up the live address by themselves.

For continuous deploys from GitHub, link the repository in the Netlify dashboard (Site configuration, Build and deploy, Link repository) or run `npx netlify-cli init` and choose the existing site.

After the first deploy, put the live URL at the top of `README.md` where it currently says "not deployed yet".
