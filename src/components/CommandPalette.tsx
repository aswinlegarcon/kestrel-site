import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, m } from 'framer-motion';
import { cn } from '../lib/cn';
import { ROUTES, type SiteRoute } from '../lib/site';
import { Icon } from './ui/Icon';
import { Kbd } from './ui/Kbd';
import { EASE } from './ui/Motion';

const OPEN_EVENT = 'kestrel:palette';

/** Opens the palette from anywhere (the navbar button, the 404 page). */
export function openPalette() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

/** Subsequence fuzzy score: lower is better, -1 means no match. */
function score(query: string, text: string): number {
  if (!query) return 0;
  const q = query.toLowerCase();
  const t = text.toLowerCase();
  const direct = t.indexOf(q);
  if (direct >= 0) return direct;
  let ti = 0;
  let gaps = 0;
  for (const ch of q) {
    const found = t.indexOf(ch, ti);
    if (found < 0) return -1;
    gaps += found - ti;
    ti = found + 1;
  }
  return 100 + gaps;
}

/**
 * Site-wide command palette. Cmd/Ctrl+K toggles it, arrows move, Enter navigates,
 * Escape closes. It is the site's small demonstration of what the product does.
 */
export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const navigate = useNavigate();

  const results = useMemo(() => {
    return ROUTES.map((r) => ({ r, s: score(query.trim(), `${r.label} ${r.keywords ?? ''} ${r.hint}`) }))
      .filter((x) => x.s >= 0)
      .sort((a, b) => a.s - b.s)
      .map((x) => x.r);
  }, [query]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener('keydown', onKey);
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener(OPEN_EVENT, onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      lastFocus.current = document.activeElement as HTMLElement | null;
      setQuery('');
      setActive(0);
      document.body.style.overflow = 'hidden';
      requestAnimationFrame(() => inputRef.current?.focus());
    } else {
      document.body.style.overflow = '';
      lastFocus.current?.focus?.();
    }
  }, [open]);

  useEffect(() => setActive(0), [query]);
  useEffect(() => {
    listRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  function go(r: SiteRoute) {
    setOpen(false);
    navigate(r.path);
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Escape') setOpen(false);
    else if (e.key === 'ArrowDown') setActive((i) => Math.min(i + 1, results.length - 1));
    else if (e.key === 'ArrowUp') setActive((i) => Math.max(i - 1, 0));
    else if (e.key === 'Enter' && results[active]) go(results[active]);
    else if (e.key === 'Tab') inputRef.current?.focus();
    else return;
    e.preventDefault();
  }

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center px-4 pt-[12vh] sm:pt-[18vh]" onKeyDown={onKeyDown}>
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-ink-950/75 backdrop-blur-sm"
            onClick={() => setOpen(false)}
            aria-hidden
          />
          <m.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="gradient-border relative w-full max-w-[600px] overflow-hidden rounded-xl bg-ink-850/95 shadow-window backdrop-blur-2xl"
          >
            <div className="flex items-center gap-3 border-b border-white/[0.07] px-4">
              <Icon name="search" size={18} className="shrink-0 text-fg-subtle" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                role="combobox"
                aria-expanded="true"
                aria-controls="palette-list"
                aria-activedescendant={results[active] ? `palette-${active}` : undefined}
                aria-label="Search pages"
                placeholder="Where to?"
                autoComplete="off"
                spellCheck={false}
                className="h-14 w-full bg-transparent text-[17px] text-fg placeholder:text-fg-faint focus:outline-none"
              />
              <Kbd size="sm">esc</Kbd>
            </div>

            <ul ref={listRef} id="palette-list" role="listbox" aria-label="Pages" className="max-h-[min(52vh,420px)] overflow-y-auto p-2">
              {results.length === 0 && (
                <li className="px-3 py-10 text-center text-sm text-fg-subtle">
                  Nothing matches <span className="font-mono text-fg-muted">"{query}"</span>. Even kestrels miss sometimes.
                </li>
              )}
              {results.map((r, i) => (
                <li
                  key={r.path}
                  id={`palette-${i}`}
                  role="option"
                  aria-selected={i === active}
                  onMouseMove={() => setActive(i)}
                  onClick={() => go(r)}
                  className={cn(
                    'flex cursor-pointer items-center gap-3 rounded-md px-3 py-2.5 transition-colors duration-75',
                    i === active ? 'bg-violet-500/[0.16] shadow-[inset_0_0_0_1px_rgba(124,92,255,0.35)]' : '',
                  )}
                >
                  <span
                    className={cn(
                      'grid size-8 shrink-0 place-items-center rounded-md shadow-ring',
                      i === active ? 'bg-violet-500/25 text-violet-200' : 'bg-white/[0.05] text-fg-subtle',
                    )}
                  >
                    <Icon name={r.icon} size={16} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-fg">{r.label}</span>
                    <span className="block truncate text-xs text-fg-subtle">{r.hint}</span>
                  </span>
                  <span className="hidden font-mono text-[11px] text-fg-faint sm:block">{r.path}</span>
                  {i === active && <Icon name="enter" size={14} className="shrink-0 text-violet-300" />}
                </li>
              ))}
            </ul>

            <div className="flex items-center justify-between border-t border-white/[0.07] bg-white/[0.02] px-4 py-2.5 font-mono text-[11px] text-fg-subtle">
              <span className="flex items-center gap-3">
                <span className="flex items-center gap-1.5">
                  <Kbd size="xs">↑</Kbd>
                  <Kbd size="xs">↓</Kbd> move
                </span>
                <span className="flex items-center gap-1.5">
                  <Kbd size="xs">↵</Kbd> open
                </span>
              </span>
              <span>{results.length} results</span>
            </div>
          </m.div>
        </div>
      )}
    </AnimatePresence>
  );
}
