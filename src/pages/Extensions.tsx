import { useEffect, useMemo, useRef, useState } from 'react';
import { ExtensionCard, ExtensionGlyph } from '../components/sections/ExtensionCard';
import { Aurora } from '../components/sections/PageHero';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Icon } from '../components/ui/Icon';
import { Kbd } from '../components/ui/Kbd';
import { Container, GradientText, Section } from '../components/ui/Layout';
import { Reveal } from '../components/ui/Motion';
import { Tabs } from '../components/ui/Tabs';
import { CATEGORIES, EXTENSIONS, type Category } from '../data/extensions';
import { cn } from '../lib/cn';
import { useSeo } from '../lib/seo';

type Sort = 'popular' | 'recent' | 'name';
type Filter = 'All' | Category;

const FLOATERS = ['branch-hopper', 'hue-forge', 'focus-flight', 'json-lens', 'container-deck', 'epoch', 'now-playing', 'port-reaper'];

export default function Extensions() {
  useSeo({
    title: 'Extensions: the Aviary',
    description:
      'Browse 1,900 community extensions for Kestrel: Git, containers, JSON, colours, clipboard tools and more. Install one and its commands appear in the bar.',
    path: '/extensions',
  });

  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('All');
  const [sort, setSort] = useState<Sort>('popular');
  const inputRef = useRef<HTMLInputElement>(null);

  // "/" focuses the search field, as it does in the product
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (e.key === '/' && !e.metaKey && !e.ctrlKey && !/input|textarea/i.test(el.tagName)) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const counts = useMemo(() => {
    const c: Record<string, number> = { All: EXTENSIONS.length };
    for (const e of EXTENSIONS) c[e.category] = (c[e.category] ?? 0) + 1;
    return c;
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = EXTENSIONS.filter(
      (e) =>
        (filter === 'All' || e.category === filter) &&
        (!q || `${e.name} ${e.description} ${e.author} ${e.category}`.toLowerCase().includes(q)),
    );
    if (sort === 'popular') list.sort((a, b) => b.installs - a.installs);
    else if (sort === 'recent') list.sort((a, b) => a.updated - b.updated);
    else list.sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [query, filter, sort]);

  const floaters = FLOATERS.map((id) => EXTENSIONS.find((e) => e.id === id)!);

  return (
    <>
      <section className="relative isolate overflow-hidden pb-10 pt-16 md:pt-24">
        <Aurora />
        <Container className="text-center">
          <Reveal>
            <div aria-hidden className="mb-8 flex items-center justify-center gap-3 sm:gap-4">
              {floaters.map((e, i) => (
                <span
                  key={e.id}
                  className={cn(
                    'animate-float',
                    (i === 0 || i === 7) && 'hidden opacity-40 sm:block',
                    (i === 1 || i === 6) && 'opacity-70',
                  )}
                  style={{ animationDelay: `${-i * 0.9}s`, animationDuration: '6s' }}
                >
                  <ExtensionGlyph ext={e} size={i === 3 || i === 4 ? 56 : 46} />
                </span>
              ))}
            </div>
            <p className="eyebrow mb-5">The Aviary</p>
            <h1 className="text-h1">
              An extension for <GradientText>everything you touch.</GradientText>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lead text-fg-muted">
              Built by the community, reviewed by us, installed in one keystroke. Every extension is open source and runs in a sandbox with
              only the permissions it asks for.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="mx-auto mt-10 max-w-xl">
            <label htmlFor="ext-search" className="sr-only">
              Search extensions
            </label>
            <div className="group relative">
              <Icon name="search" size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-fg-subtle" />
              <input
                id="ext-search"
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`Search ${EXTENSIONS.length} extensions...`}
                autoComplete="off"
                className="h-14 w-full rounded-xl bg-ink-800/80 pl-12 pr-14 text-base text-fg shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_0_0_1px_rgba(255,255,255,0.1),0_20px_40px_-20px_rgba(0,0,0,0.8)] backdrop-blur transition-shadow placeholder:text-fg-faint focus:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_0_0_1px_rgba(152,129,255,0.9),0_0_0_4px_rgba(124,92,255,0.22),0_20px_40px_-20px_rgba(0,0,0,0.8)] focus:outline-none [&::-webkit-search-cancel-button]:hidden"
              />
              <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2">
                <Kbd size="sm">/</Kbd>
              </span>
            </div>
          </Reveal>
        </Container>
      </section>

      <Section tight className="!pt-6">
        <Container>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="group"
              aria-label="Filter by category"
              className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:px-0"
            >
              {(['All', ...CATEGORIES] as Filter[]).map((c) => {
                const on = c === filter;
                return (
                  <button
                    key={c}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setFilter(c)}
                    className={cn(
                      'inline-flex h-9 shrink-0 items-center gap-2 rounded-full px-3.5 text-sm font-medium transition-colors duration-150',
                      on
                        ? 'bg-violet-500/20 text-violet-100 shadow-[inset_0_0_0_1px_rgba(152,129,255,0.6)]'
                        : 'bg-white/[0.04] text-fg-muted shadow-ring hover:bg-white/[0.08] hover:text-fg',
                    )}
                  >
                    {c}
                    <span className={cn('font-mono text-[11px]', on ? 'text-violet-300' : 'text-fg-subtle')}>{counts[c] ?? 0}</span>
                  </button>
                );
              })}
            </div>
            <Tabs
              label="Sort extensions"
              size="sm"
              value={sort}
              onChange={setSort}
              className="shrink-0 self-start lg:self-auto"
              items={[
                { id: 'popular', label: 'Most installed' },
                { id: 'recent', label: 'Recently updated' },
                { id: 'name', label: 'A to Z' },
              ]}
            />
          </div>

          <p role="status" aria-live="polite" className="mt-8 font-mono text-xs text-fg-subtle">
            {results.length} {results.length === 1 ? 'extension' : 'extensions'}
            {filter !== 'All' && ` in ${filter}`}
            {query.trim() && ` matching "${query.trim()}"`}
          </p>

          {results.length > 0 ? (
            <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((ext) => (
                <li key={ext.id}>
                  <ExtensionCard ext={ext} as="h2" />
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-5 rounded-xl bg-ink-800/60 px-6 py-20 text-center shadow-card">
              <span className="mx-auto grid size-12 place-items-center rounded-full bg-white/[0.05] text-fg-subtle shadow-ring">
                <Icon name="search" size={20} />
              </span>
              <h2 className="mt-5 text-h3">Nothing in the Aviary yet</h2>
              <p className="mx-auto mt-2 max-w-sm text-sm text-fg-muted">
                No extension matches that search. Clear the filters, or be the person who builds it.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Button
                  variant="secondary"
                  onClick={() => {
                    setQuery('');
                    setFilter('All');
                  }}
                >
                  Clear filters
                </Button>
                <Button to="/docs" arrow>
                  Build it yourself
                </Button>
              </div>
            </div>
          )}
        </Container>
      </Section>

      <Section>
        <Container>
          <Reveal>
            <Card gradientBorder innerClassName="grid items-center gap-10 p-7 md:p-12 lg:grid-cols-2">
              <div>
                <p className="eyebrow mb-4">Build your own</p>
                <h2 className="text-h2">
                  If it has an API, it can <GradientText>live in the bar.</GradientText>
                </h2>
                <p className="mt-5 max-w-md text-lead text-fg-muted">
                  Extensions are TypeScript and a handful of UI primitives. Scaffold one, press save, and it reloads in the bar while you
                  type.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button to="/docs" arrow>
                    Read the docs
                  </Button>
                  <Button to="/docs#api" variant="secondary">
                    API reference
                  </Button>
                </div>
              </div>
              <pre className="overflow-x-auto rounded-lg bg-ink-950/80 p-5 font-mono text-[13px] leading-[1.8] text-fg-muted shadow-ring">
                <span className="text-violet-300">import</span> {'{ List, run }'} <span className="text-violet-300">from</span>{' '}
                <span className="text-amber">"@kestrel/api"</span>;{'\n\n'}
                <span className="text-violet-300">export default function</span> <span className="text-cyan-300">Ports</span>() {'{'}
                {'\n'} <span className="text-violet-300">const</span> ports = <span className="text-cyan-300">usePorts</span>();{'\n'}{' '}
                <span className="text-violet-300">return</span> ({'\n'} &lt;<span className="text-cyan-300">List</span> filter=
                <span className="text-amber">"fuzzy"</span>&gt;
                {'\n'} {'{'}ports.map((p) =&gt; ({'\n'} &lt;<span className="text-cyan-300">List.Item</span>
                {'\n'} title={'{`:${p.port}`}'}
                {'\n'} subtitle={'{p.process}'}
                {'\n'} onRun={'{() => run("kill", p.pid)}'}
                {'\n'} /&gt;{'\n'} )){'}'}
                {'\n'} &lt;/<span className="text-cyan-300">List</span>&gt;{'\n'} );{'\n'}
                {'}'}
              </pre>
            </Card>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
