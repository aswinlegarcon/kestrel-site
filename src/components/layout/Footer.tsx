import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { FOOTER_COLUMNS, SITE } from '../../lib/site';
import { Button } from '../ui/Button';
import { Icon, type IconName } from '../ui/Icon';
import { Logo } from '../ui/Logo';

const SOCIAL: { label: string; icon: IconName; to: string }[] = [
  { label: 'Community chat', icon: 'chat', to: '/about#community' },
  { label: 'Source and issues', icon: 'git', to: '/docs' },
  { label: 'Video walkthroughs', icon: 'play', to: '/blog' },
  { label: 'Release feed', icon: 'rss', to: '/changelog' },
];

function Newsletter() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);
  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (email.trim()) setDone(true);
  }
  return (
    <form onSubmit={onSubmit} className="w-full max-w-md" aria-label="Newsletter">
      <label htmlFor="newsletter-email" className="text-sm font-medium text-fg">
        The Dispatch
      </label>
      <p className="mt-1 text-sm text-fg-subtle">One email a month: what shipped, and one shortcut worth learning.</p>
      {done ? (
        <p
          role="status"
          className="mt-4 flex h-11 items-center gap-2 rounded-md bg-cyan-400/10 px-4 text-sm text-cyan-300 ring-1 ring-inset ring-cyan-400/25"
        >
          <Icon name="check" size={16} /> You are on the list. First issue lands next month.
        </p>
      ) : (
        <div className="mt-4 flex gap-2">
          <input
            id="newsletter-email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="ada@lovelace.dev"
            className="h-11 min-w-0 flex-1 rounded-md bg-white/[0.04] px-3.5 text-sm text-fg shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)] transition-shadow placeholder:text-fg-faint focus:shadow-[inset_0_0_0_1px_rgba(152,129,255,0.9),0_0_0_3px_rgba(124,92,255,0.25)] focus:outline-none"
          />
          <Button type="submit" variant="secondary" className="h-11">
            Subscribe
          </Button>
        </div>
      )}
    </form>
  );
}

export function Footer() {
  return (
    <footer className="relative mt-10 overflow-hidden border-t border-white/[0.07] bg-ink-950">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-hairline" />
      <div aria-hidden className="glow-violet pointer-events-none absolute -top-40 left-1/2 h-72 w-[720px] -translate-x-1/2 opacity-40" />

      <div className="relative mx-auto max-w-wide px-5 pb-10 pt-16 md:px-8 md:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.25fr_3fr]">
          <div>
            <Link to="/" aria-label="Kestrel home" className="inline-block rounded-md">
              <Logo />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-fg-subtle">{SITE.tagline}. Hover, then dive.</p>
            <ul className="mt-6 flex gap-2">
              {SOCIAL.map((s) => (
                <li key={s.label}>
                  <Link
                    to={s.to}
                    aria-label={s.label}
                    title={s.label}
                    className="grid size-9 place-items-center rounded-md bg-white/[0.04] text-fg-subtle shadow-ring transition-colors hover:bg-white/[0.09] hover:text-fg"
                  >
                    <Icon name={s.icon} size={16} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 md:grid-cols-5">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-fg-subtle">{col.title}</h2>
                <ul className="mt-4 space-y-3">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link to={l.to} className="rounded-sm text-sm text-fg-muted transition-colors hover:text-fg">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-16 flex flex-col gap-10 border-t border-white/[0.07] pt-10 lg:flex-row lg:items-end lg:justify-between">
          <Newsletter />
          <div className="text-[13px] leading-relaxed text-fg-subtle lg:max-w-md lg:text-right">
            <p>
              &copy; {new Date().getFullYear()} Kestrel Labs. v{SITE.version}
            </p>
            <p className="mt-2">
              Kestrel is a fictional product. This site is an original design study, and every company, person, quote and number on it is
              invented.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
