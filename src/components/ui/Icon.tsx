import type { ReactNode, SVGProps } from 'react';

/**
 * Kestrel's own 24px stroke icon set. Each icon is a handful of primitives drawn for this
 * site; nothing is imported from an icon library.
 */
const paths = {
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </>
  ),
  arrowRight: <path d="M5 12h14M13 6l6 6-6 6" />,
  arrowUpRight: <path d="M7 17 17 7M8 7h9v9" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  x: <path d="m6 6 12 12M18 6 6 18" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  minus: <path d="M6 12h12" />,
  plus: <path d="M12 5v14M5 12h14" />,
  chevronDown: <path d="m6 9 6 6 6-6" />,
  chevronRight: <path d="m9 6 6 6-6 6" />,
  enter: <path d="M19 6v6a3 3 0 0 1-3 3H6M9.5 11.5 6 15l3.5 3.5" />,
  clipboard: (
    <>
      <rect x="6" y="5" width="12" height="16" rx="2.5" />
      <path d="M9 5v-.5A1.5 1.5 0 0 1 10.5 3h3A1.5 1.5 0 0 1 15 4.500V5M9 11h6M9 15h4" />
    </>
  ),
  bolt: <path d="M13 3 5 13.5h6L10 21l8.500-11h-6L13 3Z" />,
  grid: (
    <>
      <rect x="4" y="4" width="7" height="7" rx="1.5" />
      <rect x="13" y="4" width="7" height="7" rx="1.5" />
      <rect x="4" y="13" width="7" height="7" rx="1.5" />
      <rect x="13" y="13" width="7" height="7" rx="1.5" />
    </>
  ),
  terminal: (
    <>
      <rect x="3" y="4.5" width="18" height="15" rx="3" />
      <path d="m7 9.500 3 2.500-3 2.500M12.500 15H17" />
    </>
  ),
  sparkles: (
    <path d="m12 4 1.600 4.400L18 10l-4.400 1.600L12 16l-1.600-4.400L6 10l4.400-1.600L12 4ZM18.500 15.500l.7 1.800 1.800.7-1.800.7-.7 1.800-.7-1.800-1.800-.7 1.800-.7.7-1.800Z" />
  ),
  layers: <path d="M12 4 3.500 8.500 12 13l8.500-4.500L12 4ZM4.500 12.500 12 16.500l7.500-4M4.500 16 12 20l7.500-4" />,
  link: <path d="M10 14a4 4 0 0 0 5.660 0l3-3a4 4 0 0 0-5.660-5.660l-1 1M14 10a4 4 0 0 0-5.660 0l-3 3a4 4 0 0 0 5.660 5.660l1-1" />,
  code: <path d="M8.500 7 3.500 12l5 5M15.500 7l5 5-5 5M13.500 5l-3 14" />,
  users: (
    <>
      <circle cx="9" cy="8.5" r="3" />
      <path d="M3.500 19c.6-3 2.800-4.500 5.500-4.500s4.900 1.500 5.500 4.500" />
      <circle cx="17" cy="9.500" r="2.300" />
      <path d="M16.500 14.600c2 .2 3.500 1.500 4 3.900" />
    </>
  ),
  shield: <path d="M12 3.500 5 6v5.500c0 4.300 2.900 7.600 7 9 4.100-1.400 7-4.700 7-9V6l-7-2.500ZM9 12l2.200 2.200L15 10.200" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="8.500" />
      <path d="M12 7.500V12l3 2" />
    </>
  ),
  star: <path d="m12 4 2.500 5 5.500.8-4 3.900.9 5.500L12 16.600 7.100 19.200l.9-5.500-4-3.900 5.500-.8L12 4Z" />,
  download: <path d="M12 4v11M7.500 11l4.500 4.500 4.500-4.500M5 19.500h14" />,
  window: (
    <>
      <rect x="3" y="4.500" width="18" height="15" rx="2.500" />
      <path d="M12 4.500v15M12 12h9" />
    </>
  ),
  braces: (
    <path d="M8 4.500c-2 0-2.500 1-2.500 2.500v2c0 1.500-.7 2.400-2 3 1.300.6 2 1.500 2 3v2c0 1.500.5 2.500 2.500 2.500M16 4.500c2 0 2.500 1 2.500 2.500v2c0 1.500.7 2.400 2 3-1.300.6-2 1.500-2 3v2c0 1.500-.5 2.500-2.500 2.500" />
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="8.500" />
      <path d="M3.500 12h17M12 3.500c2.500 2.600 3.800 5.400 3.800 8.500s-1.300 5.900-3.800 8.500c-2.500-2.600-3.800-5.400-3.800-8.500s1.300-5.900 3.800-8.500Z" />
    </>
  ),
  lock: (
    <>
      <rect x="5" y="10.500" width="14" height="10" rx="2.500" />
      <path d="M8 10.500V8a4 4 0 0 1 8 0v2.500" />
    </>
  ),
  chat: (
    <path d="M4.500 6.500A2.500 2.500 0 0 1 7 4h10a2.500 2.500 0 0 1 2.500 2.500v7A2.500 2.500 0 0 1 17 16h-5l-4.500 3.500V16H7a2.500 2.500 0 0 1-2.500-2.500v-7Z" />
  ),
  rss: (
    <>
      <circle cx="6" cy="18" r="1.200" />
      <path d="M4.500 11a8.500 8.500 0 0 1 8.500 8.500M4.500 5A14.500 14.500 0 0 1 19 19.500" />
    </>
  ),
  play: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="4" />
      <path d="M10.500 9.200v5.600l4.600-2.800-4.600-2.800Z" />
    </>
  ),
  at: (
    <>
      <circle cx="12" cy="12" r="3.500" />
      <path d="M15.500 8.500v5a2.500 2.500 0 0 0 5 0V12a8.500 8.500 0 1 0-3.400 6.800" />
    </>
  ),
  copy: (
    <>
      <rect x="8.500" y="8.500" width="11" height="11" rx="2" />
      <path d="M15.500 8.500v-2a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h2" />
    </>
  ),
  cpu: (
    <>
      <rect x="6.500" y="6.500" width="11" height="11" rx="2" />
      <path d="M9.500 3.500v3M14.500 3.500v3M9.500 17.500v3M14.500 17.500v3M3.500 9.500h3M3.500 14.500h3M17.500 9.500h3M17.500 14.500h3" />
    </>
  ),
  file: <path d="M7 3.500h6.500L18 8v10.500a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2ZM13 3.500V8h5" />,
  calc: (
    <>
      <rect x="5" y="3.500" width="14" height="17" rx="2.500" />
      <path d="M8.500 7.500h7M8.500 12h.01M12 12h.01M15.500 12h.01M8.500 16h.01M12 16h.01M15.500 16h.01" />
    </>
  ),
  git: (
    <>
      <circle cx="7" cy="6" r="2" />
      <circle cx="7" cy="18" r="2" />
      <circle cx="17" cy="9" r="2" />
      <path d="M7 8v8M17 11c0 3-3.500 3.500-7 4" />
    </>
  ),
  box: <path d="m12 3.500-8 4v9l8 4 8-4v-9l-8-4ZM4 7.500l8 4 8-4M12 11.500v9" />,
  palette: <path d="M12 3.500c3.500 4 5.500 6.900 5.500 9.700a5.500 5.500 0 0 1-11 0c0-2.800 2-5.700 5.500-9.700Z" />,
  database: (
    <>
      <ellipse cx="12" cy="6.500" rx="7" ry="3" />
      <path d="M5 6.500v11c0 1.700 3.100 3 7 3s7-1.300 7-3v-11M5 12c0 1.700 3.100 3 7 3s7-1.300 7-3" />
    </>
  ),
  keyboard: (
    <>
      <rect x="2.500" y="6" width="19" height="12" rx="2.500" />
      <path d="M6.500 10h.01M10 10h.01M13.500 10h.01M17 10h.01M7.500 14h9" />
    </>
  ),
  music: (
    <>
      <path d="M9 18V6l10-2v12" />
      <circle cx="6.500" cy="18" r="2.500" />
      <circle cx="16.500" cy="16" r="2.500" />
    </>
  ),
  hash: <path d="M9 4 7 20M17 4l-2 16M4 9h16M3.500 15h16" />,
  timer: (
    <>
      <circle cx="12" cy="13" r="7.500" />
      <path d="M12 9v4l2.500 1.500M9.500 3h5" />
    </>
  ),
  cloud: <path d="M7 18.500a4.500 4.500 0 0 1-.6-8.960A6 6 0 0 1 18 10.500a4 4 0 0 1-.5 8H7Z" />,
  image: (
    <>
      <rect x="3.500" y="5" width="17" height="14" rx="2.500" />
      <circle cx="8.500" cy="10" r="1.500" />
      <path d="m4 17 5-4.500 4 3.500 3-2.500 4 3.500" />
    </>
  ),
  mail: (
    <>
      <rect x="3.500" y="5.500" width="17" height="13" rx="2.500" />
      <path d="m4 7.500 8 6 8-6" />
    </>
  ),
  book: <path d="M5 5.500A2.500 2.500 0 0 1 7.500 3H19v15H7.500A2.500 2.500 0 0 0 5 20.500v-15ZM5 20.500A2.500 2.500 0 0 0 7.500 21H19" />,
  plug: <path d="M9 3.500v5M15 3.500v5M6.500 8.500h11v3a5.500 5.500 0 0 1-11 0v-3ZM12 17v3.500" />,
  info: (
    <>
      <circle cx="12" cy="12" r="8.500" />
      <path d="M12 11v5M12 8h.01" />
    </>
  ),
  laptop: (
    <>
      <rect x="5" y="5" width="14" height="10" rx="2" />
      <path d="M2.500 18.500h19" />
    </>
  ),
  key: (
    <>
      <circle cx="8" cy="15.500" r="3.500" />
      <path d="M10.600 13 19 4.500M15.500 8l3 3M13 10.500l2 2" />
    </>
  ),
  flag: <path d="M6 21V4M6 5h11l-2.500 4L17 13H6" />,
  heart: <path d="M12 19.500s-7-4.300-7-9.500a4 4 0 0 1 7-2.600A4 4 0 0 1 19 10c0 5.200-7 9.500-7 9.500Z" />,
  wand: (
    <path d="m5 19 10-10M14 6l1-2 1 2 2 1-2 1-1 2-1-2-2-1 2-1ZM18.500 13.500l.6 1.400 1.400.6-1.400.6-.6 1.400-.6-1.400-1.400-.6 1.400-.6.6-1.400Z" />
  ),
  gauge: (
    <>
      <path d="M4.500 17a8.500 8.500 0 1 1 15 0" />
      <path d="m12 14 4-5" />
      <circle cx="12" cy="14.500" r="1.200" />
    </>
  ),
  eye: (
    <>
      <path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12Z" />
      <circle cx="12" cy="12" r="2.800" />
    </>
  ),
  bug: (
    <>
      <rect x="7.500" y="8" width="9" height="11.500" rx="4.500" />
      <path d="M9.500 8a2.500 2.500 0 0 1 5 0M3.500 13h4M16.500 13h4M4.500 7.500l3 2M19.500 7.500l-3 2M4.500 19l3-2M19.500 19l-3-2" />
    </>
  ),
  filter: <path d="M4 6h16M7 12h10M10 18h4" />,
  swap: <path d="M4 8h14M14 4l4 4-4 4M20 16H6M10 12l-4 4 4 4" />,
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof paths;
export const ICON_NAMES = Object.keys(paths) as IconName[];

type Props = SVGProps<SVGSVGElement> & { name: IconName; size?: number };

export function Icon({ name, size = 16, strokeWidth = 1.7, ...rest }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {paths[name]}
    </svg>
  );
}
