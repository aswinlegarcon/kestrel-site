import type { IconName } from '../components/ui/Icon';

/** Injected by vite.config.ts: the deploy origin on Netlify, the preview address locally. */
declare const __SITE_URL__: string;

export const SITE = {
  name: 'Kestrel',
  url: __SITE_URL__,
  tagline: 'The keyboard-driven command launcher for developers',
  version: '3.2.0',
};

export type SiteRoute = {
  path: string;
  label: string;
  hint: string;
  icon: IconName;
  group: 'Product' | 'Resources' | 'Company' | 'Legal';
  keywords?: string;
};

/** Every public page. Drives the navbar, footer, command palette and sitemap. */
export const ROUTES: SiteRoute[] = [
  { path: '/', label: 'Home', hint: 'Start here', icon: 'bolt', group: 'Product', keywords: 'index landing' },
  { path: '/extensions', label: 'Extensions', hint: 'Browse the Aviary', icon: 'grid', group: 'Product', keywords: 'store plugins aviary' },
  { path: '/ai', label: 'Kestrel AI', hint: 'Ask, act, automate', icon: 'sparkles', group: 'Product', keywords: 'assistant models chat' },
  {
    path: '/teams',
    label: 'Teams',
    hint: 'Shared commands for your Flock',
    icon: 'users',
    group: 'Product',
    keywords: 'flock organization',
  },
  {
    path: '/pricing',
    label: 'Pricing',
    hint: 'Free, Pro and Team plans',
    icon: 'layers',
    group: 'Product',
    keywords: 'plans cost billing',
  },
  {
    path: '/download',
    label: 'Download',
    hint: 'Get Kestrel for your OS',
    icon: 'download',
    group: 'Product',
    keywords: 'install mac windows linux',
  },
  {
    path: '/changelog',
    label: 'Changelog',
    hint: 'What shipped, and when',
    icon: 'clock',
    group: 'Resources',
    keywords: 'releases updates versions',
  },
  { path: '/blog', label: 'Blog', hint: 'Engineering notes and news', icon: 'book', group: 'Resources', keywords: 'posts articles' },
  {
    path: '/docs',
    label: 'Docs',
    hint: 'Build your first extension',
    icon: 'code',
    group: 'Resources',
    keywords: 'api developers sdk documentation',
  },
  { path: '/manifesto', label: 'Manifesto', hint: 'Why we build Kestrel', icon: 'flag', group: 'Company', keywords: 'why principles' },
  { path: '/about', label: 'About', hint: 'The people behind the bird', icon: 'heart', group: 'Company', keywords: 'company team careers' },
  {
    path: '/styleguide',
    label: 'Styleguide',
    hint: 'Every token and component',
    icon: 'palette',
    group: 'Resources',
    keywords: 'design system components',
  },
  {
    path: '/legal/privacy',
    label: 'Privacy',
    hint: 'What we collect (very little)',
    icon: 'lock',
    group: 'Legal',
    keywords: 'policy data',
  },
  { path: '/legal/terms', label: 'Terms', hint: 'Terms of service', icon: 'file', group: 'Legal', keywords: 'tos legal' },
];

export const NAV_LINKS = [
  { to: '/extensions', label: 'Extensions' },
  { to: '/ai', label: 'AI', badge: 'New' },
  { to: '/teams', label: 'Teams' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/changelog', label: 'Changelog' },
  { to: '/blog', label: 'Blog' },
  { to: '/docs', label: 'Docs' },
] as const;

export const FOOTER_COLUMNS: { title: string; links: { to: string; label: string }[] }[] = [
  {
    title: 'Product',
    links: [
      { to: '/extensions', label: 'Extensions' },
      { to: '/ai', label: 'Kestrel AI' },
      { to: '/teams', label: 'Teams' },
      { to: '/pricing', label: 'Pricing' },
      { to: '/download', label: 'Download' },
      { to: '/changelog', label: 'Changelog' },
    ],
  },
  {
    title: 'Features',
    links: [
      { to: '/#launch', label: 'Launcher' },
      { to: '/#clipboard', label: 'Clipboard timeline' },
      { to: '/#automate', label: 'Snippets' },
      { to: '/#automate', label: 'Window tiling' },
      { to: '/#keyboard', label: 'Shortcuts' },
    ],
  },
  {
    title: 'Developers',
    links: [
      { to: '/docs', label: 'Documentation' },
      { to: '/docs#api', label: 'API reference' },
      { to: '/docs#quickstart', label: 'Build an extension' },
      { to: '/styleguide', label: 'Styleguide' },
    ],
  },
  {
    title: 'Company',
    links: [
      { to: '/about', label: 'About' },
      { to: '/manifesto', label: 'Manifesto' },
      { to: '/blog', label: 'Blog' },
      { to: '/about#hiring', label: 'Careers' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { to: '/legal/privacy', label: 'Privacy' },
      { to: '/legal/terms', label: 'Terms' },
    ],
  },
];
