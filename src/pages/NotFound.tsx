import { openPalette } from '../components/CommandPalette';
import { Aurora } from '../components/sections/PageHero';
import { Button } from '../components/ui/Button';
import { Icon } from '../components/ui/Icon';
import { Kbd } from '../components/ui/Kbd';
import { Container, GradientText } from '../components/ui/Layout';
import { Reveal } from '../components/ui/Motion';
import { Window } from '../components/ui/Window';
import { modKey, useOS } from '../lib/platform';
import { useSeo } from '../lib/seo';
import { Link, useLocation } from 'react-router-dom';

const SUGGESTIONS = [
  { to: '/', label: 'Home', hint: 'Back to the start' },
  { to: '/extensions', label: 'Extensions', hint: 'Browse the Aviary' },
  { to: '/docs', label: 'Docs', hint: 'Build something' },
  { to: '/changelog', label: 'Changelog', hint: 'See what shipped' },
];

export default function NotFound() {
  const { pathname } = useLocation();
  const os = useOS();
  useSeo({ title: 'Command not found', description: 'That page does not exist. Jump somewhere that does.', noindex: true });

  return (
    <section className="relative isolate flex min-h-[calc(100vh-64px)] items-center py-20">
      <Aurora />
      <Container size="narrow" className="text-center">
        <Reveal>
          <p className="eyebrow mb-5">Error 404</p>
          <h1 className="text-display">
            Command <GradientText>not found.</GradientText>
          </h1>
          <p className="mx-auto mt-6 max-w-md text-lead text-fg-muted">
            Kestrel searched every index and came back with empty talons. The page may have moved, or the link was mistyped.
          </p>
        </Reveal>

        <Reveal delay={0.12} className="mx-auto mt-10 max-w-lg text-left">
          <Window bare className="gradient-border">
            <div className="flex items-center gap-3 border-b border-white/[0.07] px-4 py-3.5">
              <Icon name="search" size={16} className="text-fg-subtle" />
              <span className="truncate font-mono text-sm text-fg-muted">{pathname}</span>
              <span className="ml-auto shrink-0 font-mono text-[11px] text-rose">0 results</span>
            </div>
            <ul className="p-2">
              {SUGGESTIONS.map((s) => (
                <li key={s.to}>
                  <Link
                    to={s.to}
                    className="group flex items-center gap-3 rounded-md px-3 py-2.5 transition-colors hover:bg-violet-500/[0.14]"
                  >
                    <Icon name="arrowRight" size={14} className="text-fg-faint transition-colors group-hover:text-violet-300" />
                    <span className="text-sm font-medium text-fg">{s.label}</span>
                    <span className="ml-auto text-xs text-fg-subtle">{s.hint}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Window>
        </Reveal>

        <Reveal delay={0.2} className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Button to="/" icon="bolt">
            Take me home
          </Button>
          <Button variant="secondary" onClick={openPalette}>
            Search the site
            <span className="ml-1 hidden gap-0.5 sm:flex">
              <Kbd size="xs">{modKey(os)}</Kbd>
              <Kbd size="xs">K</Kbd>
            </span>
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
