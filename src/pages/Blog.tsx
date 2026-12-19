import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Aurora } from '../components/sections/PageHero';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { Icon } from '../components/ui/Icon';
import { Container } from '../components/ui/Layout';
import { Reveal } from '../components/ui/Motion';
import { Tabs } from '../components/ui/Tabs';
import { POSTS, type Author, type Post, type PostCategory } from '../data/posts';
import { cn } from '../lib/cn';
import { useSeo } from '../lib/seo';

type Filter = 'All' | PostCategory;
const FILTERS: Filter[] = ['All', 'Engineering', 'Product', 'Design', 'Company'];

export function Avatars({ authors, size = 28 }: { authors: Author[]; size?: number }) {
  return (
    <span className="flex -space-x-2">
      {authors.map((a) => (
        <span
          key={a.name}
          title={a.name}
          style={{ width: size, height: size }}
          className={cn(
            'grid place-items-center rounded-full bg-gradient-to-br text-[10px] font-semibold text-ink-950 ring-2 ring-ink-800',
            a.tint,
          )}
        >
          {a.name
            .split(' ')
            .map((n) => n[0])
            .join('')}
        </span>
      ))}
    </span>
  );
}

/** Abstract cover art generated from a post's two colours. */
export function Cover({ post, className }: { post: Pick<Post, 'cover' | 'category'>; className?: string }) {
  const [a, b] = post.cover;
  return (
    <div aria-hidden className={cn('relative overflow-hidden bg-ink-850', className)}>
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `radial-gradient(120% 90% at 15% 10%, ${a}66, transparent 60%), radial-gradient(90% 80% at 90% 95%, ${b}55, transparent 60%)`,
        }}
      />
      <div className="bg-grid absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_center,#000_20%,transparent_75%)]" />
      <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2">
        {['⌘', '↵'].map((k, i) => (
          <span
            key={k}
            className="grid size-14 place-items-center rounded-lg bg-gradient-to-b from-ink-600 to-ink-700 font-sans text-2xl text-white md:size-16"
            style={{
              boxShadow: `inset 0 1px 0 rgba(255,255,255,0.2), 0 0 0 1px ${i ? b : a}aa, 0 3px 0 #050508, 0 0 40px -4px ${i ? b : a}`,
            }}
          >
            {k}
          </span>
        ))}
      </div>
      <div className="bg-noise absolute inset-0" />
    </div>
  );
}

function PostCard({ post }: { post: Post }) {
  return (
    <Card className="h-full" innerClassName="flex h-full flex-col">
      <div className="h-1 rounded-t-xl" style={{ backgroundImage: `linear-gradient(90deg, ${post.cover[0]}, ${post.cover[1]})` }} />
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between">
          <Badge>{post.category}</Badge>
          <span className="font-mono text-[11px] text-fg-subtle">{post.minutes} min read</span>
        </div>
        <h3 className="mt-5 text-xl font-semibold leading-snug tracking-tight text-fg">
          <Link to={`/blog/${post.slug}`} className="rounded-sm after:absolute after:inset-0 after:rounded-xl">
            {post.title}
          </Link>
        </h3>
        <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-fg-muted">{post.excerpt}</p>
        <div className="mt-6 flex items-center gap-3 border-t border-white/[0.06] pt-4">
          <Avatars authors={post.authors} />
          <span className="truncate text-[13px] text-fg-muted">{post.authors.map((a) => a.name).join(', ')}</span>
          <time className="ml-auto shrink-0 font-mono text-[11px] text-fg-subtle">{post.date.replace(/, \d{4}$/, '')}</time>
        </div>
      </div>
    </Card>
  );
}

export default function Blog() {
  useSeo({
    title: 'Blog',
    description:
      'Engineering notes, product news and design write-ups from the team building Kestrel, the keyboard-driven command launcher.',
    path: '/blog',
  });
  const [filter, setFilter] = useState<Filter>('All');
  const featured = POSTS.find((p) => p.featured)!;
  const rest = useMemo(() => POSTS.filter((p) => !p.featured && (filter === 'All' || p.category === filter)), [filter]);

  return (
    <section className="relative isolate pb-24 pt-16 md:pt-24">
      <Aurora className="h-[520px]" />
      <Container>
        <Reveal>
          <p className="eyebrow mb-5">Blog</p>
          <h1 className="text-h1">Notes from the roost</h1>
          <p className="mt-5 max-w-xl text-lead text-fg-muted">
            How we build Kestrel, what we shipped, and the occasional strong opinion about keyboards.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-12">
          <Card gradientBorder innerClassName="grid lg:grid-cols-[1.15fr_1fr]">
            <Cover post={featured} className="min-h-[220px] rounded-t-xl lg:min-h-[360px] lg:rounded-l-xl lg:rounded-tr-none" />
            <div className="flex flex-col p-7 md:p-10">
              <div className="flex items-center gap-3">
                <Badge tone="violet" dot>
                  Featured
                </Badge>
                <span className="font-mono text-[11px] text-fg-subtle">{featured.category}</span>
              </div>
              <h2 className="mt-6 text-h2">
                <Link to={`/blog/${featured.slug}`} className="rounded-sm after:absolute after:inset-0 after:rounded-xl">
                  {featured.title}
                </Link>
              </h2>
              <p className="mt-4 flex-1 text-base leading-relaxed text-fg-muted">{featured.excerpt}</p>
              <div className="mt-8 flex items-center gap-3">
                <Avatars authors={featured.authors} size={32} />
                <span className="text-sm text-fg-muted">{featured.authors[0].name}</span>
                <span className="ml-auto flex items-center gap-2 font-mono text-xs text-fg-subtle">
                  {featured.date} <Icon name="arrowRight" size={13} className="text-violet-300" />
                </span>
              </div>
            </div>
          </Card>
        </Reveal>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4">
          <Tabs label="Filter posts" size="sm" value={filter} onChange={setFilter} items={FILTERS.map((f) => ({ id: f, label: f }))} />
          <span className="flex items-center gap-2 font-mono text-xs text-fg-subtle">
            <Icon name="rss" size={13} /> {rest.length} {rest.length === 1 ? 'post' : 'posts'}
          </span>
        </div>

        <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={(i % 3) * 0.06}>
              <PostCard post={p} />
            </Reveal>
          ))}
        </ul>
        {rest.length === 0 && (
          <p className="mt-8 rounded-xl bg-ink-800/60 px-6 py-16 text-center text-sm text-fg-muted shadow-card">
            Nothing else in this category yet. The featured post above is a good place to start.
          </p>
        )}
      </Container>
    </section>
  );
}
