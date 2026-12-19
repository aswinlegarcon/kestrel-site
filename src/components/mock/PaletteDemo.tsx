import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { cn } from '../../lib/cn';
import { modKey, useOS } from '../../lib/platform';
import { Icon, type IconName } from '../ui/Icon';
import { Kbd } from '../ui/Kbd';
import { LogoMark } from '../ui/Logo';

type Row = { icon: IconName; title: string; sub: string; kind: string };
type Scene = { query: string; rows: Row[]; pick: number; done: string };

/** The script the hero bar performs, on a loop. */
const SCENES: Scene[] = [
  {
    query: 'deploy api',
    pick: 0,
    done: 'Deploying',
    rows: [
      { icon: 'gauge', title: 'Deploy api-gateway to staging', sub: 'Deploy Watch · last run 4m 12s', kind: 'Command' },
      { icon: 'terminal', title: 'Run script: deploy.sh', sub: '~/work/api/scripts', kind: 'Script' },
      { icon: 'git', title: 'Open pull request #482', sub: 'api · release/3.2', kind: 'Quicklink' },
      { icon: 'file', title: 'deploy-runbook.md', sub: '~/notes/ops · edited yesterday', kind: 'File' },
    ],
  },
  {
    query: 'kill 3000',
    pick: 0,
    done: 'Port freed',
    rows: [
      { icon: 'plug', title: 'End process on port 3000', sub: 'Port Reaper · node (pid 48213)', kind: 'Command' },
      { icon: 'eye', title: 'Show everything listening', sub: 'Port Reaper · 7 open ports', kind: 'Command' },
      { icon: 'terminal', title: 'Open a terminal here', sub: '~/work/storefront', kind: 'System' },
      { icon: 'clock', title: 'kill -9 48213', sub: 'Clipboard · copied 2 hours ago', kind: 'Clip' },
    ],
  },
  {
    query: '#7c5cff',
    pick: 1,
    done: 'Copied',
    rows: [
      { icon: 'palette', title: '#7C5CFF', sub: 'rgb(124 92 255) · hsl(252 100% 68%)', kind: 'Colour' },
      { icon: 'eye', title: 'Check contrast against #0B0B10', sub: 'Hue Forge · 4.6 : 1, passes AA', kind: 'Command' },
      { icon: 'copy', title: 'Copy as design token', sub: '--violet-500', kind: 'Action' },
      { icon: 'star', title: 'Save to palette "Kestrel"', sub: 'Hue Forge · 12 colours', kind: 'Action' },
    ],
  },
  {
    query: 'standup',
    pick: 0,
    done: 'Drafted',
    rows: [
      { icon: 'sparkles', title: 'Draft my standup from yesterday', sub: 'Kestrel AI · 6 commits, 2 reviews, 1 ticket', kind: 'AI' },
      { icon: 'chat', title: 'Post to #eng-standup', sub: 'Standup Scribe', kind: 'Command' },
      { icon: 'clock', title: 'Standup · 09:30', sub: 'Day Plan · starts in 12 minutes', kind: 'Event' },
      { icon: 'braces', title: ';standup', sub: 'Snippet · expands to your template', kind: 'Snippet' },
    ],
  },
];

const sleep = (ms: number, timers: number[]) => new Promise<void>((r) => timers.push(window.setTimeout(r, ms)));

/**
 * The hero's working launcher: types a query, resolves results, moves the selection,
 * runs the command, then moves to the next scene. With reduced motion it shows the first
 * scene fully typed and stays still.
 */
export function PaletteDemo({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const os = useOS();
  const [scene, setScene] = useState(0);
  const [typed, setTyped] = useState(reduce ? SCENES[0].query.length : 0);
  const [sel, setSel] = useState(0);
  const [fired, setFired] = useState(false);

  useEffect(() => {
    if (reduce) {
      setTyped(SCENES[0].query.length);
      return;
    }
    let cancelled = false;
    const timers: number[] = [];
    (async () => {
      let i = 0;
      while (!cancelled) {
        const s = SCENES[i];
        setScene(i);
        setTyped(0);
        setSel(0);
        setFired(false);
        await sleep(650, timers);
        for (let c = 1; c <= s.query.length && !cancelled; c++) {
          setTyped(c);
          await sleep(55 + Math.random() * 70, timers);
        }
        await sleep(1000, timers);
        for (let p = 1; p <= s.pick && !cancelled; p++) {
          setSel(p);
          await sleep(420, timers);
        }
        await sleep(550, timers);
        if (cancelled) return;
        setFired(true);
        await sleep(1700, timers);
        i = (i + 1) % SCENES.length;
      }
    })();
    return () => {
      cancelled = true;
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [reduce]);

  const s = SCENES[scene];
  const text = s.query.slice(0, typed);
  const show = typed > 0;

  return (
    <div
      role="img"
      aria-label="Animated demo of the Kestrel bar: a query is typed, matching commands appear, and the selected one runs."
      className={cn(
        'gradient-border relative overflow-hidden rounded-xl bg-ink-850/90 text-left shadow-window backdrop-blur-2xl',
        className,
      )}
    >
      <div className="flex h-[60px] items-center gap-3 border-b border-white/[0.07] px-5">
        <Icon name="search" size={18} className="shrink-0 text-fg-subtle" />
        <div className="flex min-w-0 flex-1 items-center text-[17px] md:text-lg">
          <span className="truncate whitespace-pre text-fg">{text}</span>
          <span className="ml-px h-5 w-[2px] shrink-0 animate-blink bg-violet-400" />
          {!show && <span className="ml-1 truncate text-fg-faint">Search apps, commands, files...</span>}
        </div>
        <span className="hidden rounded-sm bg-white/[0.06] px-2 py-1 font-mono text-[11px] text-fg-subtle sm:block">Everything</span>
      </div>

      <div className="h-[244px] p-2">
        <p className="px-3 pb-1.5 pt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-faint">
          {show ? 'Best matches' : 'Recent'}
        </p>
        <ul key={scene} className={cn('transition-opacity duration-200', show ? 'opacity-100' : 'opacity-0')}>
          {s.rows.map((r, i) => {
            const active = i === sel;
            return (
              <li
                key={r.title}
                style={{ transitionDelay: `${i * 40}ms` }}
                className={cn(
                  'flex h-[52px] items-center gap-3 rounded-md px-3 transition-[background-color,transform,opacity] duration-300 ease-expo',
                  show ? 'translate-y-0 opacity-100' : 'translate-y-1 opacity-0',
                  active && 'bg-violet-500/[0.16] shadow-[inset_0_0_0_1px_rgba(124,92,255,0.38)]',
                  active && fired && 'bg-cyan-400/[0.12] shadow-[inset_0_0_0_1px_rgba(46,230,214,0.45)]',
                )}
              >
                <span
                  className={cn(
                    'grid size-8 shrink-0 place-items-center rounded-md shadow-ring transition-colors',
                    active
                      ? fired
                        ? 'bg-cyan-400/20 text-cyan-300'
                        : 'bg-violet-500/25 text-violet-200'
                      : 'bg-white/[0.05] text-fg-subtle',
                  )}
                >
                  <Icon name={active && fired ? 'check' : r.icon} size={16} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium text-fg">{r.title}</span>
                  <span className="block truncate text-xs text-fg-subtle">{r.sub}</span>
                </span>
                <span className={cn('shrink-0 font-mono text-[11px]', active && fired ? 'text-cyan-300' : 'text-fg-faint')}>
                  {active && fired ? s.done : r.kind}
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="flex h-11 items-center justify-between border-t border-white/[0.07] bg-white/[0.02] px-4 text-xs text-fg-subtle">
        <span className="flex items-center gap-2">
          <LogoMark size={16} />
          <span className="font-mono text-[11px]">28 ms</span>
        </span>
        <span className="flex items-center gap-4">
          <span className="flex items-center gap-1.5">
            Run <Kbd size="xs">↵</Kbd>
          </span>
          <span className="hidden items-center gap-1.5 sm:flex">
            Actions
            <span className="flex gap-0.5">
              <Kbd size="xs">{modKey(os)}</Kbd>
              <Kbd size="xs">K</Kbd>
            </span>
          </span>
        </span>
      </div>
    </div>
  );
}
