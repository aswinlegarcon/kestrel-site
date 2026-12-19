export type Block =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'code'; code: string }
  | { type: 'quote'; text: string };

export type Author = { name: string; role: string; tint: string };

export const AUTHORS = {
  ravi: { name: 'Ravi Menon', role: 'Engineering', tint: 'from-cyan-300 to-cyan-600' },
  lena: { name: 'Lena Fischer', role: 'Design', tint: 'from-rose to-violet-500' },
  kofi: { name: 'Kofi Asante', role: 'Product', tint: 'from-amber to-rose' },
  marta: { name: 'Marta Lindqvist', role: 'Co-founder', tint: 'from-violet-300 to-violet-600' },
} satisfies Record<string, Author>;

export type PostCategory = 'Engineering' | 'Product' | 'Design' | 'Company';

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: PostCategory;
  authors: Author[];
  minutes: number;
  cover: [string, string];
  featured?: boolean;
  body: Block[];
};

/** Invented blog posts. Three long reads and four shorter notes. */
export const POSTS: Post[] = [
  {
    slug: 'the-28-millisecond-bar',
    title: 'How we got the bar to 28 milliseconds',
    excerpt:
      'A launcher is only as good as the gap between your keystroke and the answer. Here is the budget we set, and what we cut to meet it.',
    date: 'December 9, 2026',
    category: 'Engineering',
    authors: [AUTHORS.ravi],
    minutes: 9,
    cover: ['#7C5CFF', '#2EE6D6'],
    featured: true,
    body: [
      {
        type: 'p',
        text: 'People notice latency long before they can name it. Somewhere around 100 milliseconds an interface stops feeling like an extension of your hand and starts feeling like a machine you are waiting on. For a launcher, which you open hundreds of times a day, that feeling is the whole product.',
      },
      {
        type: 'p',
        text: 'Kestrel 2 took a median of 46 milliseconds from keystroke to painted results. That was fine. We wanted it to be invisible, so for Kestrel 3 we wrote down a budget and agreed that a release which broke it would not ship.',
      },
      { type: 'h2', text: 'The budget' },
      {
        type: 'p',
        text: 'Thirty milliseconds, split three ways. It is deliberately less than two frames on a 60 Hz display, so that the result of a keystroke is on screen by the frame after next.',
      },
      {
        type: 'ul',
        items: [
          'Index lookup: 14 ms. Find every candidate that could match the query.',
          'Ranking: 6 ms. Score the candidates and pick the top results.',
          'Paint: 8 ms. Lay out the rows and hand them to the compositor.',
        ],
      },
      { type: 'h2', text: 'Lookup: stop parsing, start mapping' },
      {
        type: 'p',
        text: 'The old index was a set of files we parsed into memory at launch. The new one is a single file laid out so that it can be memory-mapped and read in place. There is no parse step, no allocation per entry, and a cold start touches only the pages a query actually needs.',
      },
      {
        type: 'p',
        text: 'We also stopped searching everything. Each keystroke narrows the candidate set from the previous keystroke, so typing the third letter of a query searches a few hundred entries, not a few hundred thousand.',
      },
      {
        type: 'code',
        code: 'query "g"    ->  18,402 candidates   11.8 ms\nquery "gc"   ->     611 candidates    1.9 ms\nquery "gco"  ->       4 candidates    0.3 ms',
      },
      { type: 'h2', text: 'Ranking: your habits, precomputed' },
      {
        type: 'p',
        text: 'Ranking blends how well the text matches with how often and how recently you picked that result for that query. Computing the habit part on every keystroke was the slow bit, so we moved it. Habit scores are updated when you pick something, which happens a few hundred times a day, and read when you type, which happens tens of thousands of times.',
      },
      { type: 'h2', text: 'Paint: fewer, dumber rows' },
      {
        type: 'p',
        text: 'The bar never shows more than nine rows, so we never build more than nine. Rows are recycled, text is shaped once and cached, and icons are decoded off the main thread into a texture atlas. The result list is boring on purpose.',
      },
      { type: 'quote', text: 'The fastest code is the code that was already finished when you asked.' },
      { type: 'h2', text: 'Keeping it that way' },
      {
        type: 'p',
        text: 'Every pull request runs a benchmark that replays ten thousand recorded keystrokes against a large synthetic index. If the median moves by more than a millisecond, the check fails and a person has to explain why. So far the explanation has always turned out to be a bug.',
      },
      { type: 'p', text: 'The current median is 28 milliseconds. We are not done.' },
    ],
  },
  {
    slug: 'kestrel-ai-can-act',
    title: 'Kestrel AI can now act',
    excerpt: 'Version 3.2 lets Kestrel AI run the commands you already have, after showing you exactly what it is about to do.',
    date: 'December 15, 2026',
    category: 'Product',
    authors: [AUTHORS.kofi, AUTHORS.ravi],
    minutes: 6,
    cover: ['#2EE6D6', '#5B8CFF'],
    body: [
      {
        type: 'p',
        text: 'When we added Kestrel AI last year, it could read what you pointed it at and answer questions about it. That was useful, and it also left you holding the answer with the work still to do. Today that changes.',
      },
      {
        type: 'p',
        text: 'In Kestrel 3.2, every command from every extension you have installed is available to Kestrel AI as a tool. Ask it why a build failed and it can read the logs, find the commit, and offer to rerun the pipeline with the fix.',
      },
      { type: 'h2', text: 'It asks first. Always.' },
      { type: 'p', text: 'An assistant that can act needs rules that are easy to state. Ours are these.' },
      {
        type: 'ul',
        items: [
          'Nothing runs until you press enter on a card that shows the exact command and its arguments.',
          'Anything destructive needs a second, separate confirmation.',
          'Every action is written to a local log you can search, export or wipe.',
          'Admins can limit which commands and models a group may use.',
        ],
      },
      { type: 'h2', text: 'Automations' },
      {
        type: 'p',
        text: 'Once an answer has proved itself, you can keep it. Save any conversation as a command, then run it from a hotkey, on a schedule or when a file changes. The same confirmation rules apply, and you can mark specific steps as safe to run unattended.',
      },
      { type: 'h2', text: 'A smaller on-device model' },
      {
        type: 'p',
        text: 'Private mode gets a new default: Kite Mini. It starts in under a second on a recent laptop and handles the short, tool-heavy requests that make up most of what people ask. For longer reasoning you can switch to Kite, or to a cloud model if your policy allows it.',
      },
      { type: 'quote', text: 'We would rather Kestrel AI do three things you trust than thirty you have to check.' },
      { type: 'p', text: 'Act mode is available today on every plan. Free includes 20 actions a month; Pro includes 2,000.' },
    ],
  },
  {
    slug: 'why-local-first',
    title: 'Why Kestrel is local-first',
    excerpt: 'Your launcher sees everything you do. That is exactly why almost none of it should ever leave your machine.',
    date: 'November 24, 2026',
    category: 'Company',
    authors: [AUTHORS.marta],
    minutes: 7,
    cover: ['#FF6B8B', '#7C5CFF'],
    body: [
      {
        type: 'p',
        text: 'A launcher sits in an unusually sensitive place. It sees the names of your files, the apps you open, the things you copy and the half-finished thoughts you type before you decide what you meant. If you set out to build a perfect surveillance tool, it would look a lot like the thing we make.',
      },
      {
        type: 'p',
        text: 'We decided early that the only responsible way to build Kestrel was to make that data stay where it is created.',
      },
      { type: 'h2', text: 'What that means in practice' },
      {
        type: 'ul',
        items: [
          'The index, the clipboard timeline and your usage history live in a database on your disk.',
          'What you type into the bar is never sent to us. There is no analytics event for a query.',
          'Kestrel works without an account and without a network connection.',
          'Sync, when you turn it on, is end-to-end encrypted with a key we do not hold.',
        ],
      },
      { type: 'h2', text: 'What it costs us' },
      {
        type: 'p',
        text: 'Local-first is slower to build. We cannot look at a dashboard to see which features people use; we have to ask them. We cannot fix a ranking problem on a server; we have to ship a release. Recommendations in the Aviary are based on install counts, because that is all we know.',
      },
      {
        type: 'p',
        text: 'We think that is the right trade. The questions we cannot answer from telemetry are usually better answered by a conversation anyway.',
      },
      { type: 'h2', text: 'Where the cloud earns its place' },
      {
        type: 'p',
        text: 'Some things need a server: sharing commands with a team, sync between machines, and the larger AI models. For each of those we send the minimum, encrypt it, say plainly what is stored and for how long, and give you a way to run without it.',
      },
      { type: 'quote', text: 'The safest data is the data we never had.' },
    ],
  },
  {
    slug: 'a-keycap-that-feels-pressed',
    title: 'Designing a keycap that feels pressed',
    excerpt: 'Four shadows, one gradient and a two pixel move: the anatomy of the keys you see all over this site.',
    date: 'November 10, 2026',
    category: 'Design',
    authors: [AUTHORS.lena],
    minutes: 4,
    cover: ['#FFB84D', '#FF6B8B'],
    body: [
      {
        type: 'p',
        text: 'Kestrel is a keyboard product, so keys are our main illustration. We wanted them to read as physical objects without tipping into skeuomorphism, and to respond when you touch them.',
      },
      {
        type: 'p',
        text: 'Each key is a single element. A vertical gradient gives the face a slight dish. An inset highlight on the top edge catches the light. An inset shadow on the bottom edge suggests the chamfer. A hard, dark offset shadow underneath is the travel, and a soft shadow below that grounds it on the surface.',
      },
      {
        type: 'code',
        code: 'box-shadow:\n  inset 0 1px 0 rgba(255,255,255,0.14),   /* lit top edge   */\n  inset 0 -2px 0 rgba(0,0,0,0.5),         /* chamfer        */\n  0 0 0 1px rgba(0,0,0,0.8),              /* outline        */\n  0 3px 0 #050508,                        /* travel         */\n  0 6px 12px rgba(0,0,0,0.5);             /* contact shadow */',
      },
      {
        type: 'p',
        text: 'On press the key moves down two pixels and the travel shadow shrinks by the same amount, so the bottom edge stays put and only the cap appears to move. It takes 150 milliseconds. Anything slower feels like mud.',
      },
      {
        type: 'p',
        text: 'The lit state swaps the outline for a violet ring and adds a wide, soft glow. We use it sparingly: for the dive chord, and for whichever shortcut you are hovering.',
      },
    ],
  },
  {
    slug: 'kestrel-3',
    title: 'Kestrel 3: one codebase, three platforms',
    excerpt: 'macOS, Windows and Linux now ship on the same day with the same features. Here is how the rewrite went.',
    date: 'October 20, 2026',
    category: 'Product',
    authors: [AUTHORS.marta, AUTHORS.ravi],
    minutes: 5,
    cover: ['#5B8CFF', '#7C5CFF'],
    body: [
      {
        type: 'p',
        text: 'For three years Kestrel was a macOS app with a Windows port that trailed it by a few months, and a Linux build that a handful of generous people kept alive. Kestrel 3 ends that. The core is now one Rust codebase with a thin native shell on each platform.',
      },
      {
        type: 'p',
        text: 'The shell handles the things an operating system is opinionated about: the global hotkey, window management, accessibility and the way a floating panel should behave. Everything else, including the index, ranking, the extension runtime and sync, is shared.',
      },
      { type: 'h2', text: 'What you get' },
      {
        type: 'ul',
        items: [
          'The same release, on the same day, on all three platforms.',
          'Extensions that run everywhere without changes.',
          'A median response time that fell from 46 ms to 28 ms.',
          'About 40 percent less memory at idle.',
        ],
      },
      {
        type: 'p',
        text: 'Your settings and extensions migrate automatically. If something does not, tell us; the migration tool is the part of this release we are most nervous about and most eager to improve.',
      },
    ],
  },
  {
    slug: 'field-guide-to-script-commands',
    title: 'A field guide to script commands',
    excerpt: 'Four comment lines turn any script into a command in the bar. Here are the patterns our own team uses every day.',
    date: 'October 6, 2026',
    category: 'Engineering',
    authors: [AUTHORS.ravi],
    minutes: 5,
    cover: ['#9BE564', '#2EE6D6'],
    body: [
      {
        type: 'p',
        text: 'Extensions are the right tool when you want a list, a form or a detail view. For everything else there are script commands: a file in any language, with a short header, that shows up in the bar.',
      },
      {
        type: 'code',
        code: '#!/usr/bin/env python3\n# @kestrel.title   Convert clipboard to snake_case\n# @kestrel.icon    braces\n# @kestrel.mode    paste\n# @kestrel.arg     text  optional  "Text to convert"\n\nimport re, sys\ntext = sys.argv[1] if len(sys.argv) > 1 else sys.stdin.read()\nprint(re.sub(r"[\\s-]+", "_", text.strip()).lower())',
      },
      { type: 'h2', text: 'Pick the right mode' },
      {
        type: 'ul',
        items: [
          'silent: run and show a one-line confirmation. Good for toggles.',
          'paste: put the output at the cursor. Good for transforms.',
          'list: one result per line of output. Good for pickers.',
          'full: show the output in a scrollable view. Good for reports.',
        ],
      },
      {
        type: 'p',
        text: 'Keep scripts small and give them real names. The best ones on our team are under twenty lines and replaced something people used to look up in a wiki.',
      },
    ],
  },
  {
    slug: 'what-1900-extensions-taught-us',
    title: 'What 1,900 extensions taught us about APIs',
    excerpt: 'We read every extension in the Aviary to find out where our API made people work too hard. Three changes came out of it.',
    date: 'September 15, 2026',
    category: 'Engineering',
    authors: [AUTHORS.kofi],
    minutes: 6,
    cover: ['#B3A1FF', '#FF6B8B'],
    body: [
      {
        type: 'p',
        text: 'An API is a guess about what people will want to do. After two years and 1,900 extensions, we had enough evidence to check our guesses, so we read the source of every one.',
      },
      { type: 'h2', text: 'People cache everything by hand' },
      {
        type: 'p',
        text: 'Roughly two thirds of extensions had written their own cache around a network request. We added a single hook that fetches, caches, shows stale data immediately and refreshes in the background. The median extension lost forty lines.',
      },
      { type: 'h2', text: 'Forms were too much ceremony' },
      {
        type: 'p',
        text: 'A command that needs one argument should not need a form. Typed arguments now live in the command definition and are filled in right in the bar, with validation and suggestions.',
      },
      { type: 'h2', text: 'Errors were an afterthought' },
      {
        type: 'p',
        text: 'Most extensions handled failure by showing nothing. The runtime now catches unhandled errors and shows a consistent card with a retry action and a way to copy the details for a bug report.',
      },
      { type: 'quote', text: 'If a thousand people write the same helper, it was never a helper. It was a missing feature.' },
    ],
  },
];

export function getPost(slug: string | undefined): Post | undefined {
  return POSTS.find((p) => p.slug === slug);
}
