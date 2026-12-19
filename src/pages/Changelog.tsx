import { useMemo, useState } from 'react';
import { Aurora } from '../components/sections/PageHero';
import { Badge, type Tone } from '../components/ui/Badge';
import { TextLink } from '../components/ui/Button';
import { Icon } from '../components/ui/Icon';
import { Container } from '../components/ui/Layout';
import { Reveal } from '../components/ui/Motion';
import { Tabs } from '../components/ui/Tabs';
import { RELEASES, type Change, type Platform, type Release } from '../data/changelog';
import { useSeo } from '../lib/seo';

type Filter = 'All' | Platform;

const GROUPS: { key: 'added' | 'improved' | 'fixed'; label: string; tone: Tone }[] = [
  { key: 'added', label: 'New', tone: 'lime' },
  { key: 'improved', label: 'Improved', tone: 'amber' },
  { key: 'fixed', label: 'Fixed', tone: 'rose' },
];

function ChangeList({ label, tone, items }: { label: string; tone: Tone; items: Change[] }) {
  return (
    <div className="mt-9">
      <h3 className="flex items-center gap-3">
        <Badge tone={tone}>{label}</Badge>
        <span className="h-px flex-1 bg-white/[0.07]" />
      </h3>
      <ul className="mt-4 space-y-3">
        {items.map((c) => (
          <li key={c.text} className="grid grid-cols-[92px_1fr] gap-3 text-[15px] leading-relaxed sm:grid-cols-[110px_1fr]">
            <span className="pt-0.5 font-mono text-xs text-fg-subtle">{c.area}</span>
            <span className="text-fg-muted">{c.text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ReleaseEntry({ r }: { r: Release }) {
  return (
    <article id={`v${r.version}`} className="grid scroll-mt-24 gap-6 border-t border-white/[0.07] py-14 lg:grid-cols-[200px_1fr] lg:gap-12">
      <header className="lg:sticky lg:top-24 lg:self-start">
        <a href={`#v${r.version}`} className="inline-flex rounded-md">
          <span className="inline-flex h-7 items-center rounded-md bg-violet-500/15 px-2.5 font-mono text-sm font-medium text-violet-200 ring-1 ring-inset ring-violet-400/30 transition-colors hover:bg-violet-500/25">
            v{r.version}
          </span>
        </a>
        <p className="mt-3 text-sm text-fg-muted">
          <time>{r.date}</time>
        </p>
        <p className="mt-2 flex flex-wrap gap-1.5">
          {r.platforms.map((p) => (
            <span
              key={p}
              className="rounded-sm bg-white/[0.05] px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-fg-subtle"
            >
              {p}
            </span>
          ))}
        </p>
      </header>

      <div className="min-w-0">
        {r.banner ? (
          <div
            className="relative overflow-hidden rounded-xl p-7 shadow-card md:p-10"
            style={{ backgroundImage: `linear-gradient(125deg, ${r.banner[0]}33, ${r.banner[1]}22 60%, transparent)` }}
          >
            <div aria-hidden className="bg-grid absolute inset-0 opacity-60 [mask-image:linear-gradient(120deg,#000,transparent_70%)]" />
            <div
              aria-hidden
              className="absolute -right-10 -top-16 size-56 rounded-full blur-[70px]"
              style={{ background: r.banner[1], opacity: 0.35 }}
            />
            <p className="relative font-mono text-xs text-fg-muted">Kestrel {r.version}</p>
            <h2 className="relative mt-3 max-w-xl text-h2">{r.title}</h2>
          </div>
        ) : (
          <h2 className="text-h3">{r.title}</h2>
        )}
        {r.intro && <p className="mt-7 max-w-2xl text-[17px] leading-[1.75] text-fg-muted">{r.intro}</p>}
        {GROUPS.map((g) => (r[g.key]?.length ? <ChangeList key={g.key} label={g.label} tone={g.tone} items={r[g.key]!} /> : null))}
      </div>
    </article>
  );
}

export default function Changelog() {
  useSeo({
    title: 'Changelog',
    description: 'Every Kestrel release: what is new, what improved and what was fixed, on macOS, Windows and Linux.',
    path: '/changelog',
  });
  const [filter, setFilter] = useState<Filter>('All');
  const releases = useMemo(() => (filter === 'All' ? RELEASES : RELEASES.filter((r) => r.platforms.includes(filter))), [filter]);

  return (
    <section className="relative isolate pb-24 pt-16 md:pt-24">
      <Aurora className="h-[480px]" />
      <Container>
        <Reveal className="flex flex-col gap-8 pb-14 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow mb-5">Changelog</p>
            <h1 className="text-h1">What shipped, and when</h1>
            <p className="mt-5 max-w-xl text-lead text-fg-muted">
              A release roughly every two weeks. Updates install themselves in the background and take effect the next time you open the
              bar.
            </p>
          </div>
          <div className="flex flex-col items-start gap-3 md:items-end">
            <Tabs
              label="Filter by platform"
              size="sm"
              value={filter}
              onChange={setFilter}
              items={(['All', 'macOS', 'Windows', 'Linux'] as Filter[]).map((p) => ({ id: p, label: p }))}
            />
            <span className="flex items-center gap-2 font-mono text-xs text-fg-subtle">
              <Icon name="rss" size={13} /> {releases.length} releases shown
            </span>
          </div>
        </Reveal>

        {releases.map((r) => (
          <ReleaseEntry key={r.version} r={r} />
        ))}

        <div className="flex flex-col items-center gap-4 border-t border-white/[0.07] pt-14 text-center">
          <p className="text-sm text-fg-subtle">Older releases live in the archive inside the app.</p>
          <TextLink to="/download">Get the latest version</TextLink>
        </div>
      </Container>
    </section>
  );
}
