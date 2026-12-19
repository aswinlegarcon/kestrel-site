import { useMemo, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { AiChatMock, ClipboardMock, RankMock, SnippetMock, TilingMock } from '../components/mock/FeatureMocks';
import { HeroBackdrop } from '../components/mock/HeroBackdrop';
import { KeyCluster } from '../components/mock/KeyCluster';
import { PaletteDemo } from '../components/mock/PaletteDemo';
import { CtaBand } from '../components/sections/CtaBand';
import { ExtensionCard } from '../components/sections/ExtensionCard';
import { PlanCard } from '../components/sections/PlanCard';
import { Badge } from '../components/ui/Badge';
import { Button, TextLink } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Icon, type IconName } from '../components/ui/Icon';
import { Kbd } from '../components/ui/Kbd';
import { Container, GradientText, Section, SectionHeading } from '../components/ui/Layout';
import { Marquee, Reveal } from '../components/ui/Motion';
import { Tabs } from '../components/ui/Tabs';
import { EXTENSIONS, type Category } from '../data/extensions';
import { PLANS } from '../data/pricing';
import { cn } from '../lib/cn';
import { useOS, type OS } from '../lib/platform';
import { useSeo } from '../lib/seo';

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

const OS_LABEL: Record<OS, string> = {
  mac: 'Download for macOS',
  windows: 'Download for Windows',
  linux: 'Download for Linux',
  mobile: 'Get the desktop app',
  unknown: 'Download Kestrel',
};

function Hero() {
  const os = useOS();
  return (
    <section className="relative isolate overflow-hidden pb-20 pt-14 md:pb-28 md:pt-20">
      <HeroBackdrop />
      <Container className="text-center">
        <Reveal>
          <Link
            to="/changelog"
            className="group inline-flex items-center gap-2.5 rounded-full bg-white/[0.05] py-1 pl-1 pr-3.5 text-[13px] text-fg-muted shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)] backdrop-blur transition-colors hover:bg-white/[0.09] hover:text-fg"
          >
            <span className="rounded-full bg-violet-500/25 px-2 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wider text-violet-200">3.2</span>
            Kestrel AI can now run commands for you
            <Icon name="arrowRight" size={13} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </Reveal>

        <Reveal delay={0.06}>
          <h1 className="mx-auto mt-7 max-w-4xl text-display">
            Think it. Type it. <GradientText>Done.</GradientText>
          </h1>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mx-auto mt-6 max-w-[620px] text-lead text-fg-muted">
            Kestrel is a keyboard-driven command launcher for developers. Open apps, run scripts, search your clipboard and
            drive your tools from one bar that answers in under 30 milliseconds.
          </p>
        </Reveal>
        <Reveal delay={0.18} className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Button to="/download" size="lg" icon="download">
            {OS_LABEL[os]}
          </Button>
          <Button to="/extensions" size="lg" variant="secondary" arrow>
            Browse extensions
          </Button>
        </Reveal>
        <Reveal delay={0.22}>
          <p className="mt-5 font-mono text-xs text-fg-subtle">Free forever for personal use · macOS, Windows, Linux</p>
        </Reveal>

        <Reveal delay={0.3} y={32} className="relative mx-auto mt-14 max-w-[720px] md:mt-20">
          <div aria-hidden className="absolute -inset-x-16 -inset-y-10 -z-10 rounded-[40px] bg-violet-500/20 blur-[70px]" />
          <PaletteDemo />
          <p className="mt-5 flex items-center justify-center gap-2 text-[13px] text-fg-subtle">
            This bar is live. Try the real thing: press
            <span className="flex gap-0.5">
              <Kbd size="xs">{os === 'mac' ? '⌘' : 'Ctrl'}</Kbd>
              <Kbd size="xs">K</Kbd>
            </span>
          </p>
        </Reveal>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Social proof                                                        */
/* ------------------------------------------------------------------ */

const WORDMARKS: { name: string; mark: ReactNode; cls: string }[] = [
  { name: 'Halcyon', mark: <circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" strokeWidth="2.4" />, cls: 'font-semibold tracking-tight' },
  { name: 'BRIGHTLOOP', mark: <path d="M2 8a6 6 0 1 1 6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />, cls: 'text-[15px] font-bold tracking-[0.14em]' },
  { name: 'tesselate', mark: <path d="M2 2h5v5H2zM9 9h5v5H9z" fill="currentColor" />, cls: 'font-medium lowercase tracking-tight' },
  { name: 'Monoforge', mark: <path d="M2 14 8 2l6 12" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />, cls: 'font-mono text-[15px] font-medium' },
  { name: 'Quillstack', mark: <path d="M2 4h12M2 8h8M2 12h12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />, cls: 'font-semibold italic' },
  { name: 'ARCWELL', mark: <path d="M2 13A6 6 0 0 1 14 13" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />, cls: 'text-[15px] font-light tracking-[0.22em]' },
  { name: 'driftline', mark: <path d="M1 10c3-6 5 4 7-2s4 2 7-3" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />, cls: 'font-bold lowercase tracking-tight' },
  { name: 'Emberly', mark: <path d="M8 1.500c3 3.500 4.500 5.800 4.500 8a4.500 4.500 0 0 1-9 0c0-2.200 1.500-4.500 4.500-8Z" fill="currentColor" />, cls: 'font-semibold' },
  { name: 'Corvid Labs', mark: <path d="M2 2h12v12H2z" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />, cls: 'font-medium tracking-tight' },
  { name: 'NIMBUS YARD', mark: <path d="M3 8h10M8 3v10" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />, cls: 'text-sm font-semibold tracking-[0.18em]' },
];

const STATS = [
  { value: '28 ms', label: 'median time from keystroke to result' },
  { value: '1,900+', label: 'extensions in the Aviary' },
  { value: '140k', label: 'developers launch Kestrel every week' },
  { value: '0', label: 'keystrokes sent to our servers' },
];

function SocialProof() {
  return (
    <Section tight className="border-y border-white/[0.06] bg-ink-950/50">
      <Container>
        <p className="text-center font-mono text-xs uppercase tracking-[0.14em] text-fg-subtle">The daily driver for engineers at</p>
      </Container>
      <Marquee duration={46} className="mt-8">
        {WORDMARKS.map((w) => (
          <span key={w.name} className={cn('mx-8 inline-flex items-center gap-2.5 text-lg text-fg-subtle transition-colors hover:text-fg', w.cls)}>
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              {w.mark}
            </svg>
            {w.name}
          </span>
        ))}
      </Marquee>
      <Container>
        <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.07} className="text-center lg:border-l lg:border-white/[0.07] lg:first:border-l-0">
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <span className="block text-4xl font-semibold tracking-tight text-fg md:text-5xl">{s.value}</span>
                <span className="mx-auto mt-2 block max-w-[180px] text-sm text-fg-subtle">{s.label}</span>
              </dd>
            </Reveal>
          ))}
        </dl>
      </Container>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Alternating feature rows                                            */
/* ------------------------------------------------------------------ */

type FeatureProps = {
  id: string;
  eyebrow: string;
  title: ReactNode;
  body: string;
  points: { icon: IconName; title: string; text: string }[];
  mock: ReactNode;
  flip?: boolean;
  glow: 'violet' | 'cyan';
  link?: { to: string; label: string };
};

function Feature({ id, eyebrow, title, body, points, mock, flip, glow, link }: FeatureProps) {
  return (
    <Section id={id} className="scroll-mt-16">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal className={cn(flip && 'lg:order-2')}>
          <p className="eyebrow mb-4">{eyebrow}</p>
          <h2 className="text-h2">{title}</h2>
          <p className="mt-5 max-w-lg text-lead text-fg-muted">{body}</p>
          <ul className="mt-9 space-y-6">
            {points.map((p) => (
              <li key={p.title} className="flex gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-white/[0.05] text-violet-300 shadow-ring">
                  <Icon name={p.icon} size={18} />
                </span>
                <span>
                  <span className="block text-[15px] font-medium text-fg">{p.title}</span>
                  <span className="mt-0.5 block text-sm leading-relaxed text-fg-muted">{p.text}</span>
                </span>
              </li>
            ))}
          </ul>
          {link && (
            <TextLink to={link.to} className="mt-9">
              {link.label}
            </TextLink>
          )}
        </Reveal>
        <Reveal delay={0.1} className={cn('relative', flip && 'lg:order-1')}>
          <div aria-hidden className={cn('absolute -inset-8 -z-10 opacity-70', glow === 'violet' ? 'glow-violet' : 'glow-cyan')} />
          {mock}
        </Reveal>
      </Container>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Automate bento                                                      */
/* ------------------------------------------------------------------ */

const QUICKLINKS = [
  { key: 'pr', label: 'Pull requests for {repo}', arg: 'api' },
  { key: 'tk', label: 'Open ticket KES-{id}', arg: '2291' },
  { key: 'dash', label: 'Dashboard for {service}', arg: 'checkout' },
];

const PLACEHOLDERS = [
  { token: '{date:iso}', text: 'Now, in any format' },
  { token: '{clipboard}', text: 'Whatever you copied last' },
  { token: '{cursor}', text: 'Where typing resumes' },
  { token: '{ask:"Ticket"}', text: 'Prompts you, then fills in' },
];

function Automate() {
  return (
    <Section id="automate" className="scroll-mt-16">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Automate"
            title={
              <>
                Do it once. <GradientText>Never again.</GradientText>
              </>
            }
            lead="Anything you repeat becomes a keyword, a chord or a command. Kestrel remembers so your hands do not have to."
          />
        </Reveal>

        <div className="mt-14 grid gap-5 lg:grid-cols-6">
          <Reveal className="lg:col-span-3">
            <Card className="h-full" innerClassName="flex h-full flex-col p-6 md:p-8">
              <Icon name="braces" size={22} className="text-violet-300" />
              <h3 className="mt-4 text-h3">Snippets that expand anywhere</h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-fg-muted">
                Type a keyword in any app and it becomes the text you meant, with the date, your clipboard or a prompt filled in.
              </p>
              <div className="mt-7 flex flex-1 flex-col gap-4">
                <SnippetMock />
                <dl className="grid flex-1 grid-cols-2 content-start gap-2">
                  {PLACEHOLDERS.map((p) => (
                    <div key={p.token} className="rounded-md bg-white/[0.03] px-3 py-2.5 shadow-ring">
                      <dt className="font-mono text-[12px] text-cyan-300">{p.token}</dt>
                      <dd className="mt-0.5 text-[12px] leading-snug text-fg-subtle">{p.text}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Card>
          </Reveal>

          <Reveal delay={0.07} className="lg:col-span-3">
            <Card tone="cyan" className="h-full" innerClassName="flex h-full flex-col p-6 md:p-8">
              <Icon name="window" size={22} className="text-cyan-300" />
              <h3 className="mt-4 text-h3">Windows that land where you want</h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-fg-muted">
                Halves, thirds, a focus layout or your own grid. One chord arranges the whole desk, on every display.
              </p>
              <div className="mt-7 flex-1">
                <TilingMock />
              </div>
            </Card>
          </Reveal>

          <Reveal delay={0.05} className="lg:col-span-2">
            <Card className="h-full" innerClassName="flex h-full flex-col p-6 md:p-8">
              <Icon name="link" size={22} className="text-violet-300" />
              <h3 className="mt-4 text-h3">Quicklinks with arguments</h3>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">A URL with blanks. Type the keyword, fill the blank, land on the page.</p>
              <ul className="mt-6 space-y-2">
                {QUICKLINKS.map((q) => (
                  <li key={q.key} className="flex items-center gap-3 rounded-md bg-ink-950/60 px-3 py-2.5 shadow-ring">
                    <Kbd size="sm">{q.key}</Kbd>
                    <span className="min-w-0 truncate font-mono text-[12px] text-fg-muted">
                      {q.label.split(/(\{[a-z]+\})/).map((part, i) =>
                        part.startsWith('{') ? (
                          <span key={i} className="rounded-sm bg-cyan-400/15 px-1 text-cyan-300">
                            {q.arg}
                          </span>
                        ) : (
                          part
                        ),
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-4">
            <Card tone="cyan" className="h-full" innerClassName="grid h-full gap-6 p-6 md:grid-cols-[1fr_1.2fr] md:p-8">
              <div>
                <Icon name="terminal" size={22} className="text-cyan-300" />
                <h3 className="mt-4 text-h3">Any script is a command</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                  Add four comment lines to a script in any language and it shows up in the bar, with arguments, an icon and its
                  own hotkey.
                </p>
                <TextLink to="/docs" className="mt-6">
                  Read the script reference
                </TextLink>
              </div>
              <pre className="overflow-x-auto rounded-lg bg-ink-950/70 p-4 font-mono text-[12px] leading-[1.8] text-fg-muted shadow-ring">
                <span className="text-fg-faint">#!/usr/bin/env bash</span>
                {'\n'}
                <span className="text-fg-faint"># </span>
                <span className="text-violet-300">@kestrel.title</span>  Flush DNS cache{'\n'}
                <span className="text-fg-faint"># </span>
                <span className="text-violet-300">@kestrel.icon</span>   bolt{'\n'}
                <span className="text-fg-faint"># </span>
                <span className="text-violet-300">@kestrel.mode</span>   silent{'\n'}
                <span className="text-fg-faint"># </span>
                <span className="text-violet-300">@kestrel.hotkey</span> ctrl+alt+d{'\n'}
                {'\n'}
                <span className="text-cyan-300">sudo</span> resolvectl flush-caches{'\n'}
                <span className="text-cyan-300">echo</span> <span className="text-amber">"DNS cache flushed"</span>
              </pre>
            </Card>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Extensions                                                          */
/* ------------------------------------------------------------------ */

type ExtTab = 'Featured' | Category;
const EXT_TABS: ExtTab[] = ['Featured', 'Developer', 'Ops', 'Design', 'Productivity'];

function ExtensionsShowcase() {
  const [tab, setTab] = useState<ExtTab>('Featured');
  const list = useMemo(() => {
    const pool = tab === 'Featured' ? EXTENSIONS.filter((e) => e.featured) : EXTENSIONS.filter((e) => e.category === tab);
    return [...pool].sort((a, b) => b.installs - a.installs).slice(0, 8);
  }, [tab]);

  return (
    <Section id="extensions" className="scroll-mt-16">
      <div aria-hidden className="bg-dots mask-fade-y pointer-events-none absolute inset-0 -z-10 opacity-50" />
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              align="left"
              eyebrow="The Aviary"
              title={
                <>
                  Your tools, <GradientText>already wired in.</GradientText>
                </>
              }
              lead="1,900 extensions built by the community and reviewed by us. Install one and its commands are in the bar before you can blink."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <Tabs label="Extension categories" className="lg:shrink-0 lg:flex-nowrap" value={tab} onChange={setTab} items={EXT_TABS.map((t) => ({ id: t, label: t }))} />
          </Reveal>
        </div>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((ext, i) => (
            <Reveal as="li" key={ext.id} delay={(i % 4) * 0.06}>
              <ExtensionCard ext={ext} compact />
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-10 flex justify-center">
          <Button to="/extensions" variant="secondary" arrow>
            Browse all 1,900 extensions
          </Button>
        </Reveal>
      </Container>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* AI                                                                  */
/* ------------------------------------------------------------------ */

const AI_MODES: { icon: IconName; title: string; text: string }[] = [
  { icon: 'search', title: 'Ask', text: 'Answers grounded in your files, logs and docs, with the sources shown.' },
  { icon: 'bolt', title: 'Act', text: 'Runs any extension command for you, after showing exactly what it will do.' },
  { icon: 'timer', title: 'Automate', text: 'Turn a good answer into a scheduled or triggered command in one step.' },
];

function AiSection() {
  return (
    <Section id="ai" className="scroll-mt-16 overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-24 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-violet-500/[0.14] blur-[130px]" />
      </div>
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Kestrel AI"
            title={
              <>
                An assistant that <GradientText>uses your tools,</GradientText> not just your words.
              </>
            }
            lead="Kestrel AI can read what you point it at and run the same commands you can. It shows its work, asks before it acts, and can run entirely on your machine."
          />
        </Reveal>

        <div className="mt-14 grid items-start gap-6 lg:grid-cols-[1.35fr_1fr]">
          <Reveal>
            <AiChatMock className="gradient-border" />
          </Reveal>
          <div className="grid gap-5">
            {AI_MODES.map((mode, i) => (
              <Reveal key={mode.title} delay={0.08 * (i + 1)}>
                <Card innerClassName="flex gap-4 p-6">
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-violet-500/15 text-violet-300 shadow-[inset_0_0_0_1px_rgba(124,92,255,0.3)]">
                    <Icon name={mode.icon} size={18} />
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-fg">{mode.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-fg-muted">{mode.text}</p>
                  </div>
                </Card>
              </Reveal>
            ))}
            <Reveal delay={0.32}>
              <TextLink to="/ai" className="ml-1">
                See everything Kestrel AI can do
              </TextLink>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Testimonials                                                        */
/* ------------------------------------------------------------------ */

const QUOTES: { quote: string; name: string; role: string; tint: string }[] = [
  {
    quote: 'I removed four menu bar apps the week I installed Kestrel. The clipboard timeline alone would have been worth it.',
    name: 'Ines Okafor',
    role: 'Staff engineer, Halcyon',
    tint: 'from-violet-400 to-violet-700',
  },
  {
    quote: 'Our onboarding doc was forty steps. Now it is "install Kestrel, join the Flock". New hires run their first deploy before lunch.',
    name: 'Tomasz Reyes',
    role: 'Engineering manager, Brightloop',
    tint: 'from-cyan-300 to-cyan-600',
  },
  {
    quote: 'I wrote a twelve-line script on Monday. By Friday the whole platform team was running it from the bar with a hotkey.',
    name: 'Bao Tran',
    role: 'Platform engineer, Monoforge',
    tint: 'from-amber to-rose',
  },
  {
    quote: 'It is the first launcher that feels like it was built by people who measure latency. Nothing waits. Nothing spins.',
    name: 'Mira Castellanos',
    role: 'Founder, Quillstack',
    tint: 'from-rose to-violet-500',
  },
  {
    quote: 'Private mode sold our security team. The model runs on the laptop, the audit log shows every command, and nothing leaves.',
    name: 'Olu Adeyemi',
    role: 'Head of infrastructure, Arcwell',
    tint: 'from-lime to-cyan-600',
  },
  {
    quote: 'I stopped noticing it after a week, which is the highest praise I have for a tool. My hands just know where things are.',
    name: 'Sven Halvorsen',
    role: 'Design engineer, Driftline',
    tint: 'from-violet-300 to-cyan-400',
  },
];

function Testimonials() {
  return (
    <Section>
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Field notes"
            title={
              <>
                Loved by people who <GradientText>count keystrokes.</GradientText>
              </>
            }
          />
        </Reveal>
        <ul className="mt-14 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {QUOTES.map((q, i) => (
            <Reveal as="li" key={q.name} delay={(i % 3) * 0.07} className="mb-5 break-inside-avoid">
              <Card innerClassName="p-6 md:p-7">
                <figure>
                  <blockquote className="text-[17px] leading-relaxed text-fg">“{q.quote}”</blockquote>
                  <figcaption className="mt-6 flex items-center gap-3">
                    <span aria-hidden className={cn('grid size-9 place-items-center rounded-full bg-gradient-to-br text-xs font-semibold text-ink-950', q.tint)}>
                      {q.name.split(' ').map((n) => n[0]).join('')}
                    </span>
                    <span>
                      <span className="block text-sm font-medium text-fg">{q.name}</span>
                      <span className="block text-[13px] text-fg-subtle">{q.role}</span>
                    </span>
                  </figcaption>
                </figure>
              </Card>
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function Home() {
  useSeo({
    title: 'Kestrel: the keyboard-driven command launcher for developers',
    description:
      'Kestrel is a keyboard-driven command launcher for developers. Open apps, run scripts, search your clipboard and drive your tools from one bar, in under 30 milliseconds.',
    path: '/',
  });

  return (
    <>
      <Hero />
      <SocialProof />

      <Feature
        id="launch"
        eyebrow="Launch"
        glow="violet"
        title={
          <>
            Three letters is <GradientText>usually enough.</GradientText>
          </>
        }
        body="Kestrel ranks every app, file, command and link on your machine by how you actually use them, and it learns which three letters mean what to you."
        points={[
          { icon: 'gauge', title: 'A 30 ms budget, enforced', text: 'Indexing, ranking and painting each have a time limit. A release that breaks it does not ship.' },
          { icon: 'star', title: 'Frecency that learns', text: 'What you pick for a query moves up for that query. Your "gco" is not everyone else\'s.' },
          { icon: 'lock', title: 'Local by default', text: 'The index lives on your disk. What you type into the bar is never sent anywhere.' },
        ]}
        mock={<RankMock />}
      />

      <Feature
        id="clipboard"
        eyebrow="Clipboard timeline"
        glow="cyan"
        flip
        title={
          <>
            Everything you copied, <GradientText>exactly when you need it.</GradientText>
          </>
        }
        body="Text, code, colours, links and images, kept in order and searchable by content. Copy five things, then paste them in any order."
        points={[
          { icon: 'filter', title: 'Search by what it was', text: 'Filter by type, by the app it came from, or by a word you remember being in it.' },
          { icon: 'shield', title: 'Secrets stay secret', text: 'Anything from a password field is masked, expires in 90 seconds and never syncs.' },
          { icon: 'layers', title: 'Paste stacks', text: 'Queue several clips and paste them one after another without going back and forth.' },
        ]}
        mock={<ClipboardMock />}
      />

      <Automate />
      <ExtensionsShowcase />
      <AiSection />

      <Section id="keyboard" className="scroll-mt-16">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Shortcuts"
              title={
                <>
                  Six chords run <GradientText>the whole thing.</GradientText>
                </>
              }
              lead="Learn these and you know Kestrel. Everything else is typing what you want. Hover a shortcut to see it on the keys."
            />
          </Reveal>
          <Reveal delay={0.1} className="mt-14">
            <KeyCluster />
          </Reveal>
        </Container>
      </Section>

      <Testimonials />

      <Section id="pricing" className="scroll-mt-16">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Pricing"
              title={
                <>
                  Free to fly. <GradientText>Fair when you grow.</GradientText>
                </>
              }
              lead="The launcher is free for personal use with no time limit. Pay when you want AI, sync or a shared toolbox for your team."
            />
          </Reveal>
          <div className="mt-14 grid items-stretch gap-5 lg:grid-cols-3">
            {PLANS.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.07}>
                <PlanCard plan={p} compact />
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Badge tone="cyan">Yearly billing saves 20%</Badge>
            <TextLink to="/pricing">Compare every feature</TextLink>
          </Reveal>
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
