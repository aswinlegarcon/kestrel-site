export type Platform = 'macOS' | 'Windows' | 'Linux';
export type Change = { area: string; text: string };

export type Release = {
  version: string;
  date: string;
  title: string;
  platforms: Platform[];
  /** Gradient for the release banner; major and minor releases get one. */
  banner?: [string, string];
  intro?: string;
  added?: Change[];
  improved?: Change[];
  fixed?: Change[];
};

/** Invented release history for the changelog page. */
export const RELEASES: Release[] = [
  {
    version: '3.2.0',
    date: 'December 15, 2026',
    title: 'Kestrel AI learns to act',
    platforms: ['macOS', 'Windows', 'Linux'],
    banner: ['#7C5CFF', '#2EE6D6'],
    intro:
      'Until now Kestrel AI could tell you what to do. From today it can do it: every command from every installed extension is available to it as a tool. It always shows the exact command first, and nothing runs until you press enter.',
    added: [
      { area: 'AI', text: 'Act mode. Kestrel AI can run extension commands after you confirm them.' },
      { area: 'AI', text: 'Automations: save any answer as a scheduled or triggered command.' },
      { area: 'AI', text: 'Kite Mini, a smaller on-device model that starts in under a second.' },
      { area: 'Bar', text: 'Typed arguments now show inline hints for the expected format.' },
      { area: 'Teams', text: 'Admins can choose which models a group may use.' },
    ],
    improved: [
      { area: 'Clipboard', text: 'Image clips are indexed by the text inside them, so you can search screenshots.' },
      { area: 'Tiling', text: 'Layouts remember which display each window was on.' },
      { area: 'Extensions', text: 'Hot reload during development is roughly twice as fast.' },
      { area: 'Linux', text: 'Native Wayland support for the global hotkey on more compositors.' },
    ],
    fixed: [
      { area: 'Bar', text: 'The bar no longer loses focus when a notification arrives while you type.' },
      { area: 'Snippets', text: 'Expansion works again in terminals that use the alternate screen.' },
      { area: 'Sync', text: 'Renaming a quicklink on one machine no longer duplicates it on another.' },
    ],
  },
  {
    version: '3.1.2',
    date: 'December 2, 2026',
    title: 'Small things, fixed',
    platforms: ['macOS', 'Windows', 'Linux'],
    improved: [
      { area: 'Search', text: 'Ranking now weighs how recently a file was edited, not only how often it was opened.' },
      { area: 'Calculator', text: 'Understands "next Friday" and "end of month" in date maths.' },
    ],
    fixed: [
      { area: 'Windows', text: 'Fixed a rare crash when resuming from sleep with an external display attached.' },
      { area: 'Clipboard', text: 'Pinned clips keep their order after a restart.' },
      { area: 'Extensions', text: 'Preferences marked as secret are no longer shown in the debug log.' },
      { area: 'Tiling', text: 'Thirds layout respects the reserved area of a vertical taskbar.' },
    ],
  },
  {
    version: '3.1.0',
    date: 'November 17, 2026',
    title: 'Paste stacks and a faster index',
    platforms: ['macOS', 'Windows', 'Linux'],
    banner: ['#2EE6D6', '#5B8CFF'],
    intro:
      'Copy several things in a row, then paste them one after another without going back to the source. We also rewrote the file indexer; a cold index of a large home folder now finishes in about a third of the time.',
    added: [
      { area: 'Clipboard', text: 'Paste stacks: queue clips and paste them in order with one key.' },
      { area: 'Quicklinks', text: 'Arguments can have a default value and a list of suggestions.' },
      { area: 'Teams', text: 'Onboarding bundles can include a guided first run for any command.' },
    ],
    improved: [
      { area: 'Index', text: 'Cold indexing is about three times faster and uses half the memory.' },
      { area: 'Bar', text: 'Result rows animate at the display refresh rate on high refresh screens.' },
      { area: 'Themes', text: 'Custom themes can set the bar width and corner radius.' },
    ],
    fixed: [
      { area: 'macOS', text: 'The bar opens on the display with the focused window, not the primary one.' },
      { area: 'Scripts', text: 'Scripts with a shebang that contains spaces now run correctly.' },
    ],
  },
  {
    version: '3.0.1',
    date: 'November 3, 2026',
    title: 'Follow-up to 3.0',
    platforms: ['macOS', 'Linux'],
    fixed: [
      { area: 'Linux', text: 'Fixed the tray icon rendering as a blank square on some desktops.' },
      { area: 'Sync', text: 'Large snippet libraries no longer time out on the first sync.' },
      { area: 'AI', text: 'Private mode stays on after an update instead of resetting to the default.' },
    ],
  },
  {
    version: '3.0.0',
    date: 'October 20, 2026',
    title: 'Kestrel 3: one codebase, three platforms',
    platforms: ['macOS', 'Windows', 'Linux'],
    banner: ['#FF6B8B', '#7C5CFF'],
    intro:
      'Kestrel 3 is a rewrite of the core in Rust with a native shell on each platform. It is the first release where macOS, Windows and Linux ship on the same day with the same features, and it is the fastest Kestrel has ever been.',
    added: [
      { area: 'Platform', text: 'Linux is out of beta. x64 and arm64 builds, as a package or a single binary.' },
      { area: 'Extensions', text: 'One extension now runs on every platform without changes.' },
      { area: 'AI', text: 'Private mode: run Kestrel AI entirely on your own machine.' },
      { area: 'Teams', text: 'Private extension registry with signed releases.' },
    ],
    improved: [
      { area: 'Performance', text: 'Median time from keystroke to result fell from 46 ms to 28 ms.' },
      { area: 'Memory', text: 'Idle memory use is down by about 40 percent.' },
      { area: 'Accessibility', text: 'Full screen reader support in the bar and in every built-in command.' },
    ],
    fixed: [{ area: 'General', text: 'More than 200 issues closed during the beta. Thank you to everyone who reported one.' }],
  },
  {
    version: '2.9.0',
    date: 'September 29, 2026',
    title: 'The last 2.x',
    platforms: ['macOS', 'Windows'],
    added: [
      { area: 'Tiling', text: 'Centre stage layout: one focused window with two rails.' },
      { area: 'Snippets', text: 'A new placeholder asks for a value each time the snippet expands.' },
    ],
    improved: [{ area: 'Migration', text: 'Settings and extensions carry over to Kestrel 3 automatically.' }],
    fixed: [{ area: 'Windows', text: 'The global hotkey works while a full screen game is in focus.' }],
  },
];
