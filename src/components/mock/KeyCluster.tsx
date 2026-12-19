import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { cn } from '../../lib/cn';

type Key = { id: string; label: string; grow?: number };

const ROWS: Key[][] = [
  ['esc', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0'].map((k) => ({ id: k, label: k })),
  ['tab', 'Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'].map((k) => ({ id: k, label: k === 'tab' ? '⇥' : k })),
  [
    { id: 'shift', label: '⇧', grow: 1.6 },
    ...['Z', 'X', 'C', 'V', 'B', 'N', 'M', ',', '.'].map((k) => ({ id: k, label: k })),
    { id: 'enter', label: '↵', grow: 1.6 },
  ],
  [
    { id: 'ctrl', label: '⌃' },
    { id: 'alt', label: '⌥' },
    { id: 'cmd', label: '⌘', grow: 1.3 },
    { id: 'space', label: '', grow: 5.4 },
    { id: 'left', label: '←' },
    { id: 'down', label: '↓' },
    { id: 'right', label: '→' },
  ],
];

export const SHORTCUTS: { keys: string[]; show: string[]; action: string; detail: string }[] = [
  { keys: ['cmd', 'space'], show: ['⌘', 'Space'], action: 'Open the bar', detail: 'From anywhere, over anything.' },
  { keys: ['cmd', 'shift', 'V'], show: ['⌘', '⇧', 'V'], action: 'Clipboard timeline', detail: 'Everything you copied, searchable.' },
  { keys: ['cmd', '.'], show: ['⌘', '.'], action: 'Ask Kestrel AI', detail: 'With the current selection as context.' },
  { keys: ['ctrl', 'alt', 'left'], show: ['⌃', '⌥', '←'], action: 'Tile window left', detail: 'Arrow keys pick the half.' },
  { keys: ['tab'], show: ['⇥'], action: 'Fill the next argument', detail: 'Commands take typed parameters.' },
  { keys: ['esc'], show: ['esc'], action: 'Back out', detail: 'One level at a time, then gone.' },
];

/**
 * A compact key cluster wired to a cheat sheet: hovering or focusing a shortcut lights
 * the keys that make it. Left alone, it cycles through the shortcuts by itself.
 */
export function KeyCluster() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (reduce || held) return;
    const t = window.setInterval(() => setActive((v) => (v + 1) % SHORTCUTS.length), 2600);
    return () => window.clearInterval(t);
  }, [reduce, held]);

  const lit = new Set(SHORTCUTS[active].keys);

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
      <div aria-hidden className="relative">
        <div className="glow-violet absolute left-[10%] top-1/2 h-40 w-1/2 opacity-60" />
        <div className="relative space-y-1.5 rounded-2xl bg-ink-850/80 p-3 shadow-card sm:space-y-2 sm:p-5">
          {ROWS.map((row, r) => (
            <div key={r} className="flex gap-1.5 sm:gap-2">
              {row.map((k) => {
                const on = lit.has(k.id);
                return (
                  <span
                    key={k.id}
                    style={{ flexGrow: k.grow ?? 1 }}
                    className={cn(
                      'grid h-8 min-w-0 basis-0 place-items-center rounded-[5px] bg-gradient-to-b from-ink-600 to-ink-700 font-mono text-[10px] text-fg-subtle transition-all duration-300 ease-expo sm:h-12 sm:rounded-md sm:text-sm',
                      'shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_0_0_1px_rgba(0,0,0,0.8),0_2px_0_#050508]',
                      /^[^\w\s]$/u.test(k.label) && 'font-sans text-xs sm:text-base',
                      on &&
                        'translate-y-0.5 text-white [background-image:linear-gradient(180deg,#8f73ff,#5b3fe0)] [box-shadow:inset_0_1px_0_rgba(255,255,255,0.35),0_0_0_1px_rgba(152,129,255,0.9),0_0_28px_rgba(124,92,255,0.8)]',
                    )}
                  >
                    {k.label}
                  </span>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <ul className="space-y-1" onMouseLeave={() => setHeld(false)}>
        {SHORTCUTS.map((s, i) => (
          <li key={s.action}>
            <button
              type="button"
              onMouseEnter={() => {
                setHeld(true);
                setActive(i);
              }}
              onFocus={() => {
                setHeld(true);
                setActive(i);
              }}
              onBlur={() => setHeld(false)}
              aria-pressed={i === active}
              className={cn(
                'flex w-full items-center gap-4 rounded-lg px-4 py-3 text-left transition-colors duration-200',
                i === active ? 'bg-white/[0.06] shadow-ring' : 'hover:bg-white/[0.03]',
              )}
            >
              <span className="flex w-[92px] shrink-0 gap-1">
                {s.show.map((k) => (
                  <kbd
                    key={k}
                    className={cn(
                      'inline-flex h-6 min-w-6 items-center justify-center rounded-sm px-1.5 text-[11px] transition-colors',
                      /^[^\w\s]$/u.test(k) ? 'font-sans text-[13px]' : 'font-mono',
                      i === active
                        ? 'bg-violet-500/30 text-violet-200 ring-1 ring-inset ring-violet-400/50'
                        : 'bg-white/[0.07] text-fg-muted',
                    )}
                  >
                    {k}
                  </kbd>
                ))}
              </span>
              <span className="min-w-0">
                <span className="block text-[15px] font-medium text-fg">{s.action}</span>
                <span className="block truncate text-[13px] text-fg-subtle">{s.detail}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
