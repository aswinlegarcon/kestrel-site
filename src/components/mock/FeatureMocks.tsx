import { useEffect, useState, type ReactNode } from 'react';
import { m, useReducedMotion } from 'framer-motion';
import { cn } from '../../lib/cn';
import { Icon, type IconName } from '../ui/Icon';
import { Kbd } from '../ui/Kbd';
import { EASE } from '../ui/Motion';
import { Window } from '../ui/Window';

/** Advances an index on an interval; stays at 0 when the visitor prefers reduced motion. */
function useCycle(length: number, ms: number): [number, (i: number) => void] {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (reduce || held) return;
    const t = window.setInterval(() => setI((v) => (v + 1) % length), ms);
    return () => window.clearInterval(t);
  }, [length, ms, reduce, held]);
  return [
    i,
    (next: number) => {
      setHeld(true);
      setI(next);
    },
  ];
}

/* ------------------------------------------------------------------ */
/* Launch: fuzzy ranking with a latency budget                         */
/* ------------------------------------------------------------------ */

function Match({ text, hit }: { text: string; hit: string }) {
  // highlight the characters of `hit` in order of appearance
  const out: ReactNode[] = [];
  let h = 0;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (h < hit.length && ch.toLowerCase() === hit[h].toLowerCase()) {
      out.push(
        <span key={i} className="text-violet-300 underline decoration-violet-400/60 underline-offset-4">
          {ch}
        </span>,
      );
      h++;
    } else out.push(ch);
  }
  return <>{out}</>;
}

const RANKED: { icon: IconName; title: string; sub: string; score: number }[] = [
  { icon: 'git', title: 'Git: Checkout branch', sub: 'Branch Hopper · used 41 times this week', score: 96 },
  { icon: 'globe', title: 'Go to Console', sub: 'Quicklink · console.acme.example', score: 71 },
  { icon: 'file', title: 'gradle-cache-notes.md', sub: '~/notes · opened last month', score: 38 },
  { icon: 'cpu', title: 'GPU Console Output', sub: 'Log Lantern · never used', score: 17 },
];

const BUDGET = [
  { label: 'index', ms: 14, cls: 'bg-violet-500' },
  { label: 'rank', ms: 6, cls: 'bg-violet-300' },
  { label: 'paint', ms: 8, cls: 'bg-cyan-400' },
];

export function RankMock() {
  return (
    <Window bare className="gradient-border">
      <div className="flex h-14 items-center gap-3 border-b border-white/[0.07] px-5">
        <Icon name="search" size={17} className="text-fg-subtle" />
        <span className="text-[17px] text-fg">gco</span>
        <span className="h-5 w-[2px] animate-blink bg-violet-400" />
        <span className="ml-auto font-mono text-[11px] text-fg-subtle">4 of 2,318</span>
      </div>
      <ul className="p-2">
        {RANKED.map((r, i) => (
          <li
            key={r.title}
            className={cn(
              'flex items-center gap-3 rounded-md px-3 py-2.5',
              i === 0 && 'bg-violet-500/[0.14] shadow-[inset_0_0_0_1px_rgba(124,92,255,0.35)]',
            )}
          >
            <span
              className={cn(
                'grid size-8 shrink-0 place-items-center rounded-md shadow-ring',
                i === 0 ? 'bg-violet-500/25 text-violet-200' : 'bg-white/[0.05] text-fg-subtle',
              )}
            >
              <Icon name={r.icon} size={16} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium text-fg">
                <Match text={r.title} hit="gco" />
              </span>
              <span className="block truncate text-xs text-fg-subtle">{r.sub}</span>
            </span>
            <span className="hidden w-24 items-center gap-2 sm:flex" title={`Rank score ${r.score}`}>
              <span className="h-1 flex-1 overflow-hidden rounded-full bg-white/[0.07]">
                <m.span
                  className="block h-full rounded-full bg-brand"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${r.score}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, ease: EASE, delay: 0.2 + i * 0.08 }}
                />
              </span>
              <span className="w-5 text-right font-mono text-[10px] text-fg-subtle">{r.score}</span>
            </span>
          </li>
        ))}
      </ul>
      <div className="border-t border-white/[0.07] bg-white/[0.02] px-5 py-4">
        <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-fg-subtle">
          <span>keystroke to pixels</span>
          <span className="text-cyan-300">28 ms</span>
        </div>
        <div className="flex h-2 gap-0.5 overflow-hidden rounded-full">
          {BUDGET.map((b, i) => (
            <m.span
              key={b.label}
              className={cn('h-full origin-left rounded-full', b.cls)}
              style={{ width: `${(b.ms / 28) * 100}%` }}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: EASE, delay: 0.4 + i * 0.25 }}
            />
          ))}
        </div>
        <div className="mt-2 flex gap-4 font-mono text-[10px] text-fg-subtle">
          {BUDGET.map((b) => (
            <span key={b.label} className="flex items-center gap-1.5">
              <span className={cn('size-1.5 rounded-full', b.cls)} />
              {b.label} {b.ms}
            </span>
          ))}
        </div>
      </div>
    </Window>
  );
}

/* ------------------------------------------------------------------ */
/* Clipboard timeline                                                  */
/* ------------------------------------------------------------------ */

type Clip = { icon: IconName; label: string; meta: string; kind: string; preview: ReactNode };

const CLIPS: Clip[] = [
  {
    icon: 'code',
    label: 'const retry = async (fn, n = 3) => {',
    meta: 'Editor · 2 min ago',
    kind: 'Code',
    preview: (
      <pre className="whitespace-pre-wrap font-mono text-[12px] leading-relaxed text-fg-muted">
        <span className="text-violet-300">const</span> retry = <span className="text-violet-300">async</span> (fn, n ={' '}
        <span className="text-amber">3</span>) =&gt; {'{'}
        {'\n'} <span className="text-violet-300">try</span> {'{'} <span className="text-violet-300">return await</span> fn(); {'}'}
        {'\n'} <span className="text-violet-300">catch</span> (e) {'{'}
        {'\n'} <span className="text-violet-300">if</span> (n &lt;= <span className="text-amber">1</span>){' '}
        <span className="text-violet-300">throw</span> e;
        {'\n'} <span className="text-violet-300">return</span> retry(fn, n - <span className="text-amber">1</span>);
        {'\n'} {'}'}
        {'\n'}
        {'}'};
      </pre>
    ),
  },
  {
    icon: 'palette',
    label: '#2EE6D6',
    meta: 'Hue Forge · 11 min ago',
    kind: 'Colour',
    preview: (
      <div>
        <div className="h-24 rounded-md bg-cyan-400 shadow-ring" />
        <p className="mt-3 font-mono text-xs text-fg-muted">#2EE6D6 · rgb(46 230 214)</p>
      </div>
    ),
  },
  {
    icon: 'link',
    label: 'ci.acme.example/pipelines/9412',
    meta: 'Browser · 26 min ago',
    kind: 'Link',
    preview: (
      <div className="rounded-md bg-white/[0.04] p-3 shadow-ring">
        <p className="text-sm font-medium text-fg">Pipeline #9412 · failed</p>
        <p className="mt-1 font-mono text-xs text-fg-subtle">ci.acme.example</p>
        <p className="mt-3 text-xs leading-relaxed text-fg-muted">checkout-service · stage "integration" · 2 of 148 tests failed</p>
      </div>
    ),
  },
  {
    icon: 'terminal',
    label: 'kubectl logs -f deploy/checkout --since=10m',
    meta: 'Terminal · 1 h ago',
    kind: 'Command',
    preview: (
      <pre className="whitespace-pre-wrap font-mono text-[12px] leading-relaxed text-cyan-300">
        $ kubectl logs -f deploy/checkout \{'\n'} --since=10m
      </pre>
    ),
  },
  {
    icon: 'lock',
    label: '••••••••••••••••••••',
    meta: 'Env Vault · 3 h ago · hidden',
    kind: 'Secret',
    preview: (
      <p className="text-sm leading-relaxed text-fg-muted">
        Copied from a password field. Kestrel keeps it for 90 seconds, never shows it, and never syncs it.
      </p>
    ),
  },
  {
    icon: 'image',
    label: 'Screenshot 1440 × 900',
    meta: 'Shot Frame · yesterday',
    kind: 'Image',
    preview: (
      <div className="relative h-28 overflow-hidden rounded-md bg-brand shadow-ring">
        <div className="absolute inset-x-6 bottom-0 top-5 rounded-t-md bg-ink-850 shadow-window" />
      </div>
    ),
  },
];

export function ClipboardMock() {
  const [active, setActive] = useCycle(CLIPS.length, 2400);
  const clip = CLIPS[active];
  return (
    <Window
      title="Clipboard timeline"
      actions={
        <span className="flex items-center gap-1">
          <Kbd size="xs">⌘</Kbd>
          <Kbd size="xs">⇧</Kbd>
          <Kbd size="xs">V</Kbd>
        </span>
      }
    >
      <div className="grid sm:grid-cols-[1.15fr_1fr]">
        <ul className="border-white/[0.06] p-2 sm:border-r">
          {CLIPS.map((c, i) => (
            <li key={c.label}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={i === active}
                className={cn(
                  'flex w-full items-center gap-3 rounded-md px-2.5 py-2 text-left transition-colors duration-200',
                  i === active ? 'bg-violet-500/[0.15] shadow-[inset_0_0_0_1px_rgba(124,92,255,0.35)]' : 'hover:bg-white/[0.04]',
                )}
              >
                <span
                  className={cn(
                    'grid size-7 shrink-0 place-items-center rounded-md shadow-ring',
                    i === active ? 'bg-violet-500/25 text-violet-200' : 'bg-white/[0.05] text-fg-subtle',
                  )}
                >
                  <Icon name={c.icon} size={14} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-mono text-[12px] text-fg">{c.label}</span>
                  <span className="block truncate text-[11px] text-fg-subtle">{c.meta}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
        <div className="hidden min-h-[300px] flex-col p-4 sm:flex">
          <div className="mb-3 flex items-center justify-between">
            <span className="rounded-full bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-fg-subtle">
              {clip.kind}
            </span>
            <span className="font-mono text-[10px] text-fg-faint">
              {active + 1} / {CLIPS.length}
            </span>
          </div>
          <m.div
            key={active}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="flex-1"
          >
            {clip.preview}
          </m.div>
          <div className="mt-4 flex items-center gap-3 border-t border-white/[0.06] pt-3 text-[11px] text-fg-subtle">
            <span className="flex items-center gap-1.5">
              Paste <Kbd size="xs">↵</Kbd>
            </span>
            <span className="flex items-center gap-1.5">
              Pin <Kbd size="xs">P</Kbd>
            </span>
          </div>
        </div>
      </div>
    </Window>
  );
}

/* ------------------------------------------------------------------ */
/* Snippets: keyword expands in place                                  */
/* ------------------------------------------------------------------ */

const SNIPPETS = [
  { key: ';bug', out: 'KES-2291 (triage today, owner: me)' },
  { key: ';sig', out: 'Thanks, Ines · Platform team' },
  { key: ';now', out: '2026-12-20T09:41:07Z' },
];

export function SnippetMock() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [typed, setTyped] = useState(reduce ? 99 : 0);
  const [expanded, setExpanded] = useState(!!reduce);

  useEffect(() => {
    if (reduce) return;
    let cancelled = false;
    const timers: number[] = [];
    const wait = (ms: number) => new Promise<void>((r) => timers.push(window.setTimeout(r, ms)));
    (async () => {
      let n = 0;
      while (!cancelled) {
        setI(n);
        setExpanded(false);
        setTyped(0);
        await wait(700);
        for (let c = 1; c <= SNIPPETS[n].key.length && !cancelled; c++) {
          setTyped(c);
          await wait(130);
        }
        await wait(350);
        if (cancelled) return;
        setExpanded(true);
        await wait(2100);
        n = (n + 1) % SNIPPETS.length;
      }
    })();
    return () => {
      cancelled = true;
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [reduce]);

  const s = SNIPPETS[i];
  return (
    <div
      role="img"
      aria-label="A typed keyword expands into a full snippet."
      className="rounded-lg bg-ink-950/70 p-4 font-mono text-[13px] leading-relaxed shadow-ring"
    >
      <p className="text-fg-faint">// reply to the incident thread</p>
      <p className="mt-1 min-h-[44px] text-fg-muted">
        Tracking this as{' '}
        {expanded ? (
          <m.span
            initial={{ backgroundColor: 'rgba(46,230,214,0.35)' }}
            animate={{ backgroundColor: 'rgba(46,230,214,0)' }}
            transition={{ duration: 0.9 }}
            className="rounded-sm text-cyan-300"
          >
            {s.out}
          </m.span>
        ) : (
          <span className="rounded-sm bg-violet-500/20 text-violet-200">{s.key.slice(0, typed)}</span>
        )}
        <span className="ml-px inline-block h-4 w-[2px] translate-y-0.5 animate-blink bg-violet-400" />
      </p>
      <div className="mt-3 flex flex-wrap gap-2 border-t border-white/[0.06] pt-3">
        {SNIPPETS.map((x, n) => (
          <span
            key={x.key}
            className={cn(
              'rounded-sm px-2 py-1 text-[11px] transition-colors',
              n === i ? 'bg-violet-500/20 text-violet-200' : 'bg-white/[0.05] text-fg-subtle',
            )}
          >
            {x.key}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Window tiling                                                       */
/* ------------------------------------------------------------------ */

type Box = [left: number, top: number, width: number, height: number];
const LAYOUTS: { name: string; keys: string[]; boxes: [Box, Box, Box] }[] = [
  {
    name: 'Halves + stack',
    keys: ['⌃', '⌥', 'H'],
    boxes: [
      [0, 0, 50, 100],
      [50, 0, 50, 50],
      [50, 50, 50, 50],
    ],
  },
  {
    name: 'Thirds',
    keys: ['⌃', '⌥', 'T'],
    boxes: [
      [0, 0, 33.3, 100],
      [33.3, 0, 33.4, 100],
      [66.7, 0, 33.3, 100],
    ],
  },
  {
    name: 'Focus + rail',
    keys: ['⌃', '⌥', 'F'],
    boxes: [
      [0, 0, 72, 100],
      [72, 0, 28, 50],
      [72, 50, 28, 50],
    ],
  },
  {
    name: 'Centre stage',
    keys: ['⌃', '⌥', 'C'],
    boxes: [
      [18, 8, 64, 84],
      [0, 0, 18, 100],
      [82, 0, 18, 100],
    ],
  },
];
const TILE = ['bg-violet-500/30 ring-violet-400/50', 'bg-cyan-400/20 ring-cyan-400/40', 'bg-white/[0.08] ring-white/20'];
const TILE_LABEL = ['editor', 'terminal', 'docs'];

export function TilingMock() {
  const [i] = useCycle(LAYOUTS.length, 2200);
  const layout = LAYOUTS[i];
  return (
    <div role="img" aria-label="Three windows rearrange into different tiling layouts.">
      <div className="relative aspect-[16/9] overflow-hidden rounded-lg bg-ink-950/70 p-1.5 shadow-ring">
        <div className="relative size-full">
          {layout.boxes.map((b, n) => (
            <div
              key={n}
              className="absolute p-1 transition-all duration-700 ease-expo"
              style={{ left: `${b[0]}%`, top: `${b[1]}%`, width: `${b[2]}%`, height: `${b[3]}%` }}
            >
              <div className={cn('flex size-full items-start rounded-md p-2 ring-1 ring-inset', TILE[n])}>
                <span className="font-mono text-[10px] text-fg-muted">{TILE_LABEL[n]}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <span className="font-mono text-xs text-fg-muted">{layout.name}</span>
        <span className="flex gap-1">
          {layout.keys.map((k) => (
            <Kbd key={k} size="sm">
              {k}
            </Kbd>
          ))}
        </span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* AI chat with tool calls                                             */
/* ------------------------------------------------------------------ */

const STEPS = ['Read pipeline #9412 logs', 'Searched checkout-service for PAYMENTS_TIMEOUT', 'Compared with the last green build'];

export function AiChatMock({ className }: { className?: string }) {
  const item = (delay: number) => ({
    initial: { opacity: 0, y: 10 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.4 },
    transition: { duration: 0.5, ease: EASE, delay },
  });
  return (
    <Window
      title="Kestrel AI"
      className={className}
      actions={
        <span className="rounded-sm bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] text-fg-subtle">private mode · on-device</span>
      }
      bodyClassName="space-y-4 p-5"
    >
      <m.div
        {...item(0)}
        className="ml-auto w-fit max-w-[85%] rounded-lg rounded-br-sm bg-violet-500/20 px-4 py-2.5 text-sm text-fg shadow-[inset_0_0_0_1px_rgba(124,92,255,0.3)]"
      >
        Why did the checkout build fail last night?
      </m.div>

      <ul className="space-y-2">
        {STEPS.map((s, i) => (
          <m.li key={s} {...item(0.35 + i * 0.3)} className="flex items-center gap-2.5 text-[13px] text-fg-subtle">
            <span className="grid size-5 place-items-center rounded-full bg-cyan-400/15 text-cyan-300">
              <Icon name="check" size={11} strokeWidth={2.4} />
            </span>
            {s}
          </m.li>
        ))}
      </ul>

      <m.div
        {...item(1.35)}
        className="rounded-lg rounded-tl-sm bg-white/[0.04] px-4 py-3 text-sm leading-relaxed text-fg-muted shadow-ring"
      >
        Two integration tests timed out calling the payments sandbox. Commit{' '}
        <code className="rounded-sm bg-white/[0.07] px-1 font-mono text-[12px] text-cyan-300">a41f9c2</code> lowered{' '}
        <code className="rounded-sm bg-white/[0.07] px-1 font-mono text-[12px] text-cyan-300">PAYMENTS_TIMEOUT</code> from 8s to 2s. The
        sandbox answered in 3.1s.
      </m.div>

      <m.div {...item(1.7)} className="flex flex-wrap gap-2">
        {[
          { icon: 'swap' as const, label: 'Open the diff' },
          { icon: 'gauge' as const, label: 'Rerun with 8s' },
          { icon: 'chat' as const, label: 'Draft a note to #checkout' },
        ].map((a) => (
          <span
            key={a.label}
            className="inline-flex h-8 items-center gap-2 rounded-md bg-white/[0.05] px-3 text-[13px] text-fg shadow-ring"
          >
            <Icon name={a.icon} size={14} className="text-violet-300" />
            {a.label}
          </span>
        ))}
      </m.div>

      <div className="flex h-11 items-center gap-3 rounded-md bg-ink-950/60 px-3.5 shadow-ring">
        <Icon name="sparkles" size={15} className="text-violet-300" />
        <span className="text-sm text-fg-faint">Ask a follow-up, or tell Kestrel what to do...</span>
        <span className="ml-auto">
          <Kbd size="xs">↵</Kbd>
        </span>
      </div>
    </Window>
  );
}
