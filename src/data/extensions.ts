import type { IconName } from '../components/ui/Icon';

export const CATEGORIES = ['Developer', 'Ops', 'Data', 'Design', 'Productivity', 'Team', 'System'] as const;
export type Category = (typeof CATEGORIES)[number];

export type Extension = {
  id: string;
  name: string;
  author: string;
  description: string;
  category: Category;
  icon: IconName;
  /** Two colours for the glyph tile gradient. */
  tint: [string, string];
  installs: number;
  commands: number;
  /** Days since the last update: drives the "Recently updated" sort. */
  updated: number;
  featured?: boolean;
  official?: boolean;
};

const T = {
  violet: ['#8F73FF', '#5B3FE0'],
  cyan: ['#3FF0E0', '#0E9E97'],
  blue: ['#6FA8FF', '#2F62E6'],
  pink: ['#FF8FB8', '#D9477A'],
  amber: ['#FFCB6B', '#E08A1E'],
  lime: ['#B5F27A', '#4FA82E'],
  slate: ['#A5A9C4', '#565B7C'],
  coral: ['#FF9A7A', '#E0553A'],
} satisfies Record<string, [string, string]>;

/** Forty-two invented extensions. None of these exist; any resemblance is coincidental. */
export const EXTENSIONS: Extension[] = [
  { id: 'branch-hopper', name: 'Branch Hopper', author: 'kestrel', description: 'Switch, create and prune Git branches with fuzzy search across every repo on your machine.', category: 'Developer', icon: 'git', tint: T.violet, installs: 184200, commands: 9, updated: 2, featured: true, official: true },
  { id: 'port-reaper', name: 'Port Reaper', author: 'inesk', description: 'See what is listening on a port and end it. No more hunting for a stray dev server.', category: 'Developer', icon: 'plug', tint: T.coral, installs: 162900, commands: 3, updated: 9, featured: true },
  { id: 'json-lens', name: 'JSON Lens', author: 'bao', description: 'Format, query and diff JSON straight from your clipboard, with path copying.', category: 'Developer', icon: 'braces', tint: T.amber, installs: 141300, commands: 6, updated: 4, featured: true },
  { id: 'regex-bench', name: 'Regex Bench', author: 'mira.codes', description: 'Test a pattern against sample text and watch the capture groups light up as you type.', category: 'Developer', icon: 'hash', tint: T.pink, installs: 98400, commands: 4, updated: 21 },
  { id: 'env-vault', name: 'Env Vault', author: 'kestrel', description: 'Swap .env profiles per project and copy a secret without ever putting it on screen.', category: 'Developer', icon: 'key', tint: T.cyan, installs: 87600, commands: 5, updated: 6, official: true },
  { id: 'stack-peek', name: 'Stack Peek', author: 'olu', description: 'Paste an error. Search your notes, your team runbooks and the public docs at once.', category: 'Developer', icon: 'bug', tint: T.coral, installs: 76100, commands: 3, updated: 12 },
  { id: 'package-scout', name: 'Package Scout', author: 'sven', description: 'Search package registries, compare versions and copy the right install command.', category: 'Developer', icon: 'box', tint: T.blue, installs: 119800, commands: 7, updated: 3 },
  { id: 'diff-glance', name: 'Diff Glance', author: 'priya-n', description: 'Compare your last two clipboard entries side by side, word by word.', category: 'Developer', icon: 'swap', tint: T.lime, installs: 54300, commands: 2, updated: 30 },
  { id: 'http-scratch', name: 'HTTP Scratch', author: 'hale', description: 'Fire a request, inspect the response and save it as a command for next time.', category: 'Developer', icon: 'globe', tint: T.blue, installs: 91200, commands: 8, updated: 5 },
  { id: 'commit-smith', name: 'Commit Smith', author: 'kestrel', description: 'Drafts a conventional commit message from your staged diff. You stay the editor.', category: 'Developer', icon: 'wand', tint: T.violet, installs: 133700, commands: 4, updated: 1, featured: true, official: true },

  { id: 'container-deck', name: 'Container Deck', author: 'juno', description: 'Start, stop, restart and tail your local containers. Exec into one in two keystrokes.', category: 'Ops', icon: 'layers', tint: T.blue, installs: 127500, commands: 11, updated: 7, featured: true },
  { id: 'cluster-compass', name: 'Cluster Compass', author: 'dmitri.v', description: 'Switch contexts and namespaces, find a pod by name and follow its logs.', category: 'Ops', icon: 'cpu', tint: T.cyan, installs: 83900, commands: 12, updated: 10 },
  { id: 'deploy-watch', name: 'Deploy Watch', author: 'kestrel', description: 'Follow a pipeline from the bar and get a quiet notification when it lands or fails.', category: 'Ops', icon: 'gauge', tint: T.lime, installs: 102400, commands: 6, updated: 2, official: true },
  { id: 'cron-clarity', name: 'Cron Clarity', author: 'noor', description: 'Turns a cron expression into a sentence, and a sentence back into cron.', category: 'Ops', icon: 'timer', tint: T.amber, installs: 61700, commands: 2, updated: 44 },
  { id: 'log-lantern', name: 'Log Lantern', author: 'aiko', description: 'Tail and filter log files with saved queries. Highlights the lines that changed.', category: 'Ops', icon: 'terminal', tint: T.slate, installs: 58800, commands: 5, updated: 16 },
  { id: 'uptime-perch', name: 'Uptime Perch', author: 'felix.w', description: 'The status of every endpoint you care about, one glance away.', category: 'Ops', icon: 'eye', tint: T.lime, installs: 39600, commands: 3, updated: 25 },

  { id: 'query-quill', name: 'Query Quill', author: 'zara', description: 'Run saved SQL against local databases and read the result as a tidy table.', category: 'Data', icon: 'database', tint: T.violet, installs: 72300, commands: 6, updated: 8 },
  { id: 'table-peek', name: 'Table Peek', author: 'bao', description: 'Preview CSV and Parquet files without opening a spreadsheet. Sort, filter, copy a column.', category: 'Data', icon: 'grid', tint: T.cyan, installs: 48100, commands: 4, updated: 19 },
  { id: 'epoch', name: 'Epoch', author: 'kestrel', description: 'Convert timestamps, time zones and durations. Understands "3 weeks from Friday".', category: 'Data', icon: 'clock', tint: T.amber, installs: 156000, commands: 5, updated: 3, featured: true, official: true },
  { id: 'base-shift', name: 'Base Shift', author: 'sven', description: 'Hex, binary, Base64, URL encoding and hashes. Paste anything, get every form.', category: 'Data', icon: 'calc', tint: T.slate, installs: 67900, commands: 9, updated: 33 },
  { id: 'id-mint', name: 'ID Mint', author: 'mira.codes', description: 'Generate UUIDs, ULIDs and short IDs in bulk, and decode the ones that carry a timestamp.', category: 'Data', icon: 'sparkles', tint: T.pink, installs: 44200, commands: 4, updated: 51 },

  { id: 'hue-forge', name: 'Hue Forge', author: 'aiko', description: 'Pick, convert and save colours. Checks contrast against your palette as you go.', category: 'Design', icon: 'palette', tint: T.pink, installs: 138600, commands: 7, updated: 5, featured: true },
  { id: 'glyph-hunt', name: 'Glyph Hunt', author: 'hale', description: 'Search open icon sets by meaning and copy the result as SVG or JSX.', category: 'Design', icon: 'star', tint: T.amber, installs: 95500, commands: 3, updated: 13 },
  { id: 'pixel-ruler', name: 'Pixel Ruler', author: 'olu', description: 'Measure the distance between any two things on screen, in points or pixels.', category: 'Design', icon: 'window', tint: T.blue, installs: 52700, commands: 2, updated: 28 },
  { id: 'shot-frame', name: 'Shot Frame', author: 'priya-n', description: 'Wrap a screenshot in padding, a shadow and a backdrop, ready to share.', category: 'Design', icon: 'image', tint: T.violet, installs: 81300, commands: 4, updated: 11 },
  { id: 'type-ladder', name: 'Type Ladder', author: 'zara', description: 'Generate a modular type scale and copy it as CSS variables or design tokens.', category: 'Design', icon: 'file', tint: T.slate, installs: 29800, commands: 2, updated: 60 },

  { id: 'focus-flight', name: 'Focus Flight', author: 'kestrel', description: 'Timed focus sessions that silence notifications and block the sites you choose.', category: 'Productivity', icon: 'timer', tint: T.cyan, installs: 171400, commands: 5, updated: 2, featured: true, official: true },
  { id: 'tab-roost', name: 'Tab Roost', author: 'juno', description: 'Search every open browser tab by title or URL and jump straight to it.', category: 'Productivity', icon: 'globe', tint: T.lime, installs: 149900, commands: 4, updated: 6 },
  { id: 'quick-capture', name: 'Quick Capture', author: 'noor', description: 'Send a thought to your notes inbox without leaving what you are doing.', category: 'Productivity', icon: 'clipboard', tint: T.amber, installs: 112600, commands: 3, updated: 9 },
  { id: 'day-plan', name: 'Day Plan', author: 'felix.w', description: 'Today at a glance: meetings, join links and the gaps you can actually work in.', category: 'Productivity', icon: 'clock', tint: T.blue, installs: 93800, commands: 4, updated: 14 },
  { id: 'link-shelf', name: 'Link Shelf', author: 'dmitri.v', description: 'Save a link with tags in one keystroke. Find it again by anything you remember.', category: 'Productivity', icon: 'link', tint: T.violet, installs: 64400, commands: 5, updated: 22 },
  { id: 'unit-sense', name: 'Unit Sense', author: 'bao', description: 'Convert units and currencies inline. Type "18 mi in km" and keep moving.', category: 'Productivity', icon: 'calc', tint: T.coral, installs: 78200, commands: 2, updated: 17 },
  { id: 'text-tidy', name: 'Text Tidy', author: 'inesk', description: 'Count words, change case, strip formatting and sort lines on whatever you copied.', category: 'Productivity', icon: 'filter', tint: T.slate, installs: 57100, commands: 8, updated: 38 },

  { id: 'standup-scribe', name: 'Standup Scribe', author: 'kestrel', description: "Collects yesterday's commits, reviews and tickets into a standup you can paste.", category: 'Team', icon: 'chat', tint: T.violet, installs: 88700, commands: 3, updated: 4, official: true },
  { id: 'huddle', name: 'Huddle', author: 'olu', description: "Type a teammate's name to start a call, share your screen or drop them a link.", category: 'Team', icon: 'users', tint: T.cyan, installs: 46900, commands: 4, updated: 20 },
  { id: 'status-flip', name: 'Status Flip', author: 'priya-n', description: 'Set your status and do-not-disturb across every chat app at once.', category: 'Team', icon: 'at', tint: T.pink, installs: 53200, commands: 3, updated: 27 },
  { id: 'review-queue', name: 'Review Queue', author: 'hale', description: 'Every pull request waiting on you, sorted by how long it has been waiting.', category: 'Team', icon: 'eye', tint: T.amber, installs: 69500, commands: 4, updated: 8 },

  { id: 'now-playing', name: 'Now Playing', author: 'aiko', description: 'Play, pause, skip and search your library. Works with whatever player is running.', category: 'System', icon: 'music', tint: T.lime, installs: 143100, commands: 7, updated: 10 },
  { id: 'stay-awake', name: 'Stay Awake', author: 'sven', description: 'Keep the machine awake for a long build, then let it sleep when the job exits.', category: 'System', icon: 'bolt', tint: T.amber, installs: 99300, commands: 3, updated: 35 },
  { id: 'disk-scout', name: 'Disk Scout', author: 'zara', description: 'Find what is eating your disk: caches, old builds and forgotten virtual machines.', category: 'System', icon: 'gauge', tint: T.coral, installs: 71800, commands: 4, updated: 15 },
  { id: 'net-wrangler', name: 'Net Wrangler', author: 'juno', description: 'Switch networks, copy your IP, flush DNS and run a speed test from the bar.', category: 'System', icon: 'rss', tint: T.blue, installs: 60600, commands: 6, updated: 23 },
  { id: 'emoji-nest', name: 'Emoji Nest', author: 'noor', description: 'Search emoji by meaning, not by name. Remembers the ones you actually use.', category: 'System', icon: 'heart', tint: T.pink, installs: 158300, commands: 2, updated: 7 },
];

/** 184200 becomes "184k". */
export function formatInstalls(n: number): string {
  return n >= 1000 ? `${Math.round(n / 1000)}k` : String(n);
}
