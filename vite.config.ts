import { readFileSync } from 'node:fs';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * The public origin of the site, with no trailing slash.
 * Netlify sets URL during a build, so canonical links, Open Graph tags, the sitemap and
 * robots.txt pick up the real host with no configuration. SITE_URL overrides it.
 * Local builds fall back to the preview server address.
 */
const siteUrl = (process.env.SITE_URL || process.env.URL || 'http://localhost:4173').replace(/\/$/, '');

const STATIC_PATHS = [
  '/',
  '/extensions',
  '/ai',
  '/teams',
  '/pricing',
  '/download',
  '/changelog',
  '/blog',
  '/docs',
  '/manifesto',
  '/about',
  '/styleguide',
  '/legal/privacy',
  '/legal/terms',
];

/** Fills %SITE_URL% in index.html and emits sitemap.xml and robots.txt. */
function seo(): Plugin {
  return {
    name: 'kestrel-seo',
    transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', siteUrl),
    generateBundle() {
      const posts = readFileSync(new URL('./src/data/posts.ts', import.meta.url), 'utf8');
      const slugs = [...posts.matchAll(/slug: '([^']+)'/g)].map((m) => `/blog/${m[1]}`);
      const today = new Date().toISOString().slice(0, 10);
      const urls = [...STATIC_PATHS, ...slugs]
        .map((p) => {
          const priority =
            p === '/' ? '1.0' : p.startsWith('/legal') || p === '/styleguide' ? '0.3' : p.startsWith('/blog/') ? '0.6' : '0.8';
          return `  <url>\n    <loc>${siteUrl}${p}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${priority}</priority>\n  </url>`;
        })
        .join('\n');
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      });
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), seo()],
  define: {
    __SITE_URL__: JSON.stringify(siteUrl),
  },
  // assetsInlineLimit 0: never inline small fonts as data: URIs, so the CSP can keep font-src 'self'.
  build: { target: 'es2020', cssCodeSplit: true, assetsInlineLimit: 0 },
});
