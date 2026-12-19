import { Link, useParams } from 'react-router-dom';
import { CtaBand } from '../components/sections/CtaBand';
import { Aurora } from '../components/sections/PageHero';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { Icon } from '../components/ui/Icon';
import { Container } from '../components/ui/Layout';
import { Reveal } from '../components/ui/Motion';
import { getPost, POSTS, type Block } from '../data/posts';
import { useSeo } from '../lib/seo';
import { Avatars, Cover } from './Blog';
import NotFound from './NotFound';

function Body({ blocks }: { blocks: Block[] }) {
  return (
    <div className="prose-kestrel">
      {blocks.map((b, i) => {
        switch (b.type) {
          case 'h2':
            return <h2 key={i}>{b.text}</h2>;
          case 'ul':
            return (
              <ul key={i}>
                {b.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            );
          case 'code':
            return (
              <pre key={i} tabIndex={0}>
                <code>{b.code}</code>
              </pre>
            );
          case 'quote':
            return <blockquote key={i}>{b.text}</blockquote>;
          default:
            return <p key={i}>{b.text}</p>;
        }
      })}
    </div>
  );
}

export default function BlogPost() {
  const { slug } = useParams();
  const post = getPost(slug);
  useSeo({
    title: post ? post.title : 'Post not found',
    description: post ? post.excerpt : 'That post does not exist.',
    path: `/blog/${slug ?? ''}`,
    noindex: !post,
  });
  if (!post) return <NotFound />;

  const more = POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <>
      <article className="relative isolate pb-20 pt-12 md:pt-20">
        <Aurora className="h-[520px]" />
        <Container size="narrow">
          <Reveal>
            <Link
              to="/blog"
              className="group inline-flex items-center gap-2 rounded-sm text-sm text-fg-subtle transition-colors hover:text-fg"
            >
              <Icon name="arrowRight" size={14} className="rotate-180 transition-transform group-hover:-translate-x-0.5" />
              All posts
            </Link>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Badge tone="violet">{post.category}</Badge>
              <span className="font-mono text-xs text-fg-subtle">
                <time>{post.date}</time> · {post.minutes} min read
              </span>
            </div>
            <h1 className="mt-5 text-h1">{post.title}</h1>
            <p className="mt-5 text-lead text-fg-muted">{post.excerpt}</p>
            <div className="mt-8 flex items-center gap-3">
              <Avatars authors={post.authors} size={36} />
              <div className="text-sm">
                <p className="font-medium text-fg">{post.authors.map((a) => a.name).join(' and ')}</p>
                <p className="text-fg-subtle">{post.authors.map((a) => a.role).join(' · ')}</p>
              </div>
            </div>
          </Reveal>
        </Container>

        <Container className="mt-12 max-w-[940px]">
          <Reveal delay={0.1}>
            <Cover post={post} className="h-52 rounded-2xl shadow-card md:h-80" />
          </Reveal>
        </Container>

        <Container size="narrow" className="mt-12">
          <Reveal delay={0.15}>
            <Body blocks={post.body} />
          </Reveal>

          <div className="mt-16 border-t border-white/[0.07] pt-10">
            <h2 className="eyebrow mb-6 text-fg-subtle">Keep reading</h2>
            <ul className="grid gap-5 sm:grid-cols-2">
              {more.map((p) => (
                <li key={p.slug}>
                  <Card className="h-full" innerClassName="p-6">
                    <span className="font-mono text-[11px] text-fg-subtle">{p.category}</span>
                    <h3 className="mt-3 text-lg font-semibold leading-snug">
                      <Link to={`/blog/${p.slug}`} className="rounded-sm after:absolute after:inset-0 after:rounded-xl">
                        {p.title}
                      </Link>
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm text-fg-muted">{p.excerpt}</p>
                  </Card>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </article>
      <CtaBand />
    </>
  );
}
