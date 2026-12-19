import { useEffect, useState } from 'react';

export type OS = 'mac' | 'windows' | 'linux' | 'mobile' | 'unknown';

/** Best-effort OS detection from the user agent. Runs in the browser only. */
export function detectOS(): OS {
  if (typeof navigator === 'undefined') return 'unknown';
  const ua = navigator.userAgent.toLowerCase();
  if (/iphone|ipad|ipod|android/.test(ua)) return 'mobile';
  if (ua.includes('mac')) return 'mac';
  if (ua.includes('win')) return 'windows';
  if (ua.includes('linux') || ua.includes('x11') || ua.includes('cros')) return 'linux';
  return 'unknown';
}

/** OS as state, so the first render matches on every client and updates after mount. */
export function useOS(): OS {
  const [os, setOs] = useState<OS>('unknown');
  useEffect(() => setOs(detectOS()), []);
  return os;
}

/** The label for the platform modifier key: the command glyph on Apple devices, Ctrl elsewhere. */
export function modKey(os: OS): string {
  return os === 'mac' ? '⌘' : 'Ctrl';
}
