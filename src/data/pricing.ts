export type Plan = {
  id: 'free' | 'pro' | 'team';
  name: string;
  blurb: string;
  /** Price per month when billed monthly, and per month when billed yearly. */
  monthly: number;
  yearly: number;
  unit: string;
  cta: { label: string; to: string };
  highlights: string[];
  featured?: boolean;
};

export const PLANS: Plan[] = [
  {
    id: 'free',
    name: 'Free',
    blurb: 'The full launcher, for one person, forever.',
    monthly: 0,
    yearly: 0,
    unit: 'forever',
    cta: { label: 'Download', to: '/download' },
    highlights: [
      'Launcher, calculator and file search',
      'Clipboard timeline (last 30 days)',
      'Snippets, quicklinks and window tiling',
      'Every extension in the Aviary',
      'Script commands in any language',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    blurb: 'AI, sync and an unlimited memory.',
    monthly: 10,
    yearly: 8,
    unit: 'per month',
    cta: { label: 'Start 14-day trial', to: '/download' },
    featured: true,
    highlights: [
      'Everything in Free',
      'Kestrel AI with 2,000 actions a month',
      'Unlimited clipboard timeline',
      'Encrypted sync across your machines',
      'Custom themes and bar layouts',
      'Bring your own model key',
    ],
  },
  {
    id: 'team',
    name: 'Team',
    blurb: 'One shared toolbox for the whole Flock.',
    monthly: 16,
    yearly: 13,
    unit: 'per seat / month',
    cta: { label: 'Create a Flock', to: '/teams' },
    highlights: [
      'Everything in Pro',
      'Shared commands, snippets and quicklinks',
      'Private extension registry',
      'SSO and directory sync',
      'Admin policies and audit log',
      'Priority support',
    ],
  },
];

export type CompareRow = { label: string; hint?: string; values: [Cell, Cell, Cell] };
export type Cell = boolean | string;
export type CompareGroup = { title: string; rows: CompareRow[] };

/** Full comparison table for /pricing. Columns are Free, Pro, Team. */
export const COMPARE: CompareGroup[] = [
  {
    title: 'Core launcher',
    rows: [
      { label: 'App, file and command search', values: [true, true, true] },
      { label: 'Calculator and unit conversion', values: [true, true, true] },
      { label: 'Window tiling', values: [true, true, true] },
      { label: 'Snippets and quicklinks', values: ['Unlimited', 'Unlimited', 'Unlimited'] },
      { label: 'Script commands', values: [true, true, true] },
      { label: 'Extensions from the Aviary', values: [true, true, true] },
      { label: 'Clipboard timeline', values: ['30 days', 'Unlimited', 'Unlimited'] },
      { label: 'Custom themes', values: [false, true, true] },
    ],
  },
  {
    title: 'Kestrel AI',
    rows: [
      { label: 'Ask: answers grounded in your files', values: ['20 a month', true, true] },
      { label: 'Act: run commands with confirmation', values: [false, true, true] },
      { label: 'Automate: scheduled and triggered runs', values: [false, true, true] },
      { label: 'Monthly AI actions', values: ['20', '2,000', '5,000 per seat'] },
      { label: 'Bring your own model key', values: [false, true, true] },
      { label: 'On-device model for private mode', values: [false, true, true] },
    ],
  },
  {
    title: 'Sync and sharing',
    rows: [
      { label: 'Encrypted sync across machines', values: [false, true, true] },
      { label: 'Shared commands and snippets', values: [false, false, true] },
      { label: 'Private extension registry', values: [false, false, true] },
      { label: 'Onboarding bundles for new hires', values: [false, false, true] },
    ],
  },
  {
    title: 'Admin and security',
    rows: [
      { label: 'SSO (SAML, OIDC)', values: [false, false, true] },
      { label: 'Directory sync', values: [false, false, true] },
      { label: 'Extension allow-list', values: [false, false, true] },
      { label: 'Audit log', values: [false, false, '1 year'] },
      { label: 'Support', values: ['Community', 'Email, 2 days', 'Priority, 4 hours'] },
    ],
  },
];

export const PRICING_FAQ = [
  {
    q: 'Is the free plan really free forever?',
    a: 'Yes. The launcher, clipboard timeline, snippets, tiling, scripts and every extension are free for personal use with no time limit and no account. We make money from Pro and Team, not from nagging you.',
  },
  {
    q: 'What counts as an AI action?',
    a: 'One request to Kestrel AI: a question, a command it runs for you, or one scheduled run. Reading your own files to ground an answer does not count. Unused actions do not roll over.',
  },
  {
    q: 'Can I use my own model key?',
    a: 'On Pro and Team you can paste a key from any supported provider, or point Kestrel at a model running on your own machine. Requests made with your key do not count against your monthly actions.',
  },
  {
    q: 'What happens to my data if I cancel?',
    a: 'Everything stays on your machine, because that is where it always lived. Sync stops, your clipboard timeline returns to the 30-day window after a 60-day grace period, and you can export synced data at any time.',
  },
  {
    q: 'Do you offer discounts for students or open-source maintainers?',
    a: 'Pro is free for students and for maintainers of open-source projects with at least 100 stars. Write to us from your school address or link the repository and we will switch it on.',
  },
  {
    q: 'How does Team billing work when people join mid-cycle?',
    a: 'Seats are prorated to the day. Add someone on the 20th and you pay for the days left in the cycle; remove them and the credit comes off your next invoice.',
  },
];
