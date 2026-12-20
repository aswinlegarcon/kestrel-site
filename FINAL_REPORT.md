# Final report

## Outcome

The Kestrel site is built, verified, pushed and **live on Netlify**. One optional item is open: deploy-on-push from GitHub is not linked, because that setup needs an interactive terminal (see Blockers).

- **Live Netlify URL:** https://kestrel-1f7462.netlify.app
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

### Live site

Measured against https://kestrel-1f7462.netlify.app after the final deploy:

| Route | Performance | Accessibility | Best practices | SEO |
| --- | --- | --- | --- | --- |
| `/` | 93 | 100 | 100 | 100 |
| `/pricing` | 98 | 100 | 100 | 100 |
| `/extensions` | 99 | 100 | 100 | 100 |
| `/blog/the-28-millisecond-bar` | 95 | 100 | 100 | 100 |

The home page scores lower live than locally (93 against 98) because of main-thread time during the hero animation under CPU throttling; it varies by a few points between runs.

## Verification that was run

- Every route opened at 390, 768, 1024, 1440 and 1920 px on the production build: no horizontal overflow, no console errors or warnings.
- Link crawl from 24 starting URLs: 51 unique internal links, none broken; every `#anchor` target exists; no failed requests.
- Interaction tests: palette open, search, navigate and close; mobile drawer open and navigate; extension search and empty state; billing toggle; hash links.
- Reduced motion: the launcher demo holds a still frame and no CSS animation runs.
- `robots.txt`, `sitemap.xml` (21 URLs), `og.png` and `favicon.svg` all return 200 with the right content type.
- **Live site:** home, pricing, extensions and an unknown path (custom 404) were opened in the browser at 390 and 1440 px with a clean console; `/pro`, `/privacy` and `/terms` return 301; security and cache headers are present; hashed assets are served with Brotli and a one-year immutable cache; canonical links, `robots.txt` and the sitemap carry the live host; a crawl of 51 links found none broken.
- **Found and fixed on the first live deploy:** the Content-Security-Policy blocked a font that the build had inlined as a `data:` URI, and blocked the inline script of the badge Netlify adds to free-plan sites. The build no longer inlines fonts, and the policy allows that one script by its hash.

## What was skipped or simplified

- **3D and WebGL hero art** is replaced by CSS: aurora lights, a masked grid, a perspective grid floor and floating keycaps.
- **Isometric illustrations, product screenshots and video** are replaced by live HTML/CSS mocks.
- **Real logos and avatars** are replaced by invented wordmarks and initial avatars. No brand logos appear anywhere, including on the download page.
- **`/pro`** is a redirect to `/pricing`; the AI story has its own `/ai` page.
- **Reference pages with no Kestrel counterpart** were not rebuilt: hardware keyboard, wallpapers, merchandise, iOS app, press, customer stories, comparison pages. Careers and contact live on `/about`.
- **No prerendering.** The site is a client-rendered single-page app. It scored well enough without it.
- **The download button, newsletter form and docs guide cards have no backend.** The button explains that Kestrel is fictional, the form confirms locally, and the guide cards are informational.
- **Deploy-on-push from GitHub** is not linked (see below). Deploys were made with the Netlify CLI.

## Originality

No text, image, icon, logo or other asset was taken from the reference site, and nothing is hotlinked. The reference was studied for structure and system only; the analysis stays in the git-ignored `/research` folder. Kestrel has its own name, logo, palette (ink `#0B0B10`, violet `#7C5CFF`, cyan `#2EE6D6`), icon set, copy and product artwork. The footer states that the product and everything said about it are invented.

## Blockers

Things that could not be completed after at least three attempts.

### 1. Continuous deploys from GitHub are not linked

**Status:** open. The site itself is deployed at https://kestrel-1f7462.netlify.app; only the automatic deploy-on-push link is missing.

**What was tried**

1. `netlify init --git-remote-name origin` with no terminal attached. The CLI answered that project setup asks questions and there is no terminal to answer them in, so it skipped the Git step.
2. `netlify sites:create` has no flag that connects a repository without prompts.
3. Checked the site through the Netlify API afterwards: no repository is attached.

Connecting a repository makes Netlify ask for access to your GitHub account, which has to be approved by you.

**To finish it**

Run this in a real terminal and follow the prompts (choose the existing project `kestrel-1f7462`):

```bash
cd ~/kestrel-site && npx netlify-cli init
```

Or in the Netlify dashboard: Project configuration, Build and deploy, Link repository. Until then, deploy by hand with `npx netlify-cli deploy --build --prod`.

### Resolved

- **Netlify deploy (CLI not signed in).** Resolved once you ran `netlify login`. The site was created as `kestrel-1f7462` and deployed with `netlify deploy --build --prod`.
