import type { CSSProperties } from 'react';
import { CtaBand } from '../components/sections/CtaBand';
import { Feature } from '../components/sections/FeatureRow';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Icon, type IconName } from '../components/ui/Icon';
import { Kbd } from '../components/ui/Kbd';
import { Container, GradientText, Section, SectionHeading } from '../components/ui/Layout';
import { LogoMark } from '../components/ui/Logo';
import { Reveal } from '../components/ui/Motion';
import { Window } from '../components/ui/Window';
import { cn } from '../lib/cn';
import { useSeo } from '../lib/seo';

/* ----- hero orbit -------------------------------------------------- */

const RINGS: { size: number; duration: number; people: { initials: string; tint: string; angle: number }[] }[] = [
  {
    size: 860,
    duration: 70,
    people: [
      { initials: 'IO', tint: 'from-violet-300 to-violet-600', angle: 20 },
      { initials: 'BT', tint: 'from-amber to-rose', angle: 150 },
      { initials: 'MC', tint: 'from-cyan-300 to-cyan-600', angle: 265 },
    ],
  },
  {
    size: 1180,
    duration: 110,
    people: [
      { initials: 'TR', tint: 'from-lime to-cyan-600', angle: 60 },
      { initials: 'OA', tint: 'from-rose to-violet-500', angle: 130 },
      { initials: 'SH', tint: 'from-violet-300 to-cyan-400', angle: 215 },
      { initials: 'ZK', tint: 'from-amber to-lime', angle: 300 },
    ],
  },
];

function Orbit() {
  return (
    <div aria-hidden className="pointer-events-none absolute left-1/2 top-[46%] -z-10 hidden -translate-x-1/2 -translate-y-1/2 lg:block">
      <div className="absolute left-1/2 top-1/2 size-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/25 blur-[90px]" />
      {RINGS.map((ring) => (
        <div
          key={ring.size}
          className="absolute left-1/2 top-1/2 rounded-full border border-white/[0.07]"
          style={{ width: ring.size, height: ring.size, marginLeft: -ring.size / 2, marginTop: -ring.size / 2 }}
        >
          <div className="absolute inset-0 animate-orbit" style={{ '--orbit-duration': `${ring.duration}s` } as CSSProperties}>
            {ring.people.map((p) => (
              <div key={p.initials} className="absolute inset-0" style={{ transform: `rotate(${p.angle}deg)` }}>
                <div className="absolute left-1/2 top-0 -ml-5 -mt-5" style={{ transform: `rotate(${-p.angle}deg)` }}>
                  <div
                    className={cn(
                      'grid size-10 animate-orbit-reverse place-items-center rounded-full bg-gradient-to-br text-xs font-semibold text-ink-950 shadow-[0_0_0_3px_#0B0B10,0_0_0_4px_rgba(255,255,255,0.12)]',
                      p.tint,
                    )}
                    style={{ '--orbit-duration': `${ring.duration}s` } as CSSProperties}
                  >
                    {p.initials}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ----- mocks ------------------------------------------------------- */

const SHARED: { icon: IconName; title: string; by: string; runs: string }[] = [
  { icon: 'gauge', title: 'Deploy to staging', by: 'Platform', runs: '412 runs this week' },
  { icon: 'database', title: 'Open a read replica shell', by: 'Data', runs: '96 runs' },
  { icon: 'bug', title: 'Start an incident', by: 'On-call', runs: '7 runs' },
  { icon: 'users', title: 'Who owns this service?', by: 'Platform', runs: '188 runs' },
  { icon: 'key', title: 'Rotate my staging token', by: 'Security', runs: '54 runs' },
];

function SharedMock() {
  return (
    <Window title="Flock · Halcyon Engineering" actions={<Badge tone="cyan">62 members</Badge>}>
      <ul className="p-2">
        {SHARED.map((c, i) => (
          <li
            key={c.title}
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
              <Icon name={c.icon} size={16} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium text-fg">{c.title}</span>
              <span className="block truncate text-xs text-fg-subtle">{c.runs}</span>
            </span>
            <span className="shrink-0 rounded-full bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-fg-subtle">
              {c.by}
            </span>
          </li>
        ))}
      </ul>
      <div className="flex items-center justify-between border-t border-white/[0.07] bg-white/[0.02] px-4 py-2.5 text-xs text-fg-subtle">
        <span className="flex items-center gap-2">
          <LogoMark size={14} /> Synced 4 seconds ago
        </span>
        <span className="flex items-center gap-1.5">
          Share <Kbd size="xs">⌘</Kbd>
          <Kbd size="xs">S</Kbd>
        </span>
      </div>
    </Window>
  );
}

const REGISTRY = [
  { name: 'halcyon-deploys', ver: '2.4.1', note: 'Signed · 61 installs', state: 'Required' },
  { name: 'service-catalog', ver: '1.9.0', note: 'Signed · 58 installs', state: 'Required' },
  { name: 'feature-flags', ver: '0.8.3', note: 'Signed · 33 installs', state: 'Optional' },
  { name: 'oncall-roster', ver: '1.2.0', note: 'Review pending', state: 'In review' },
];

function RegistryMock() {
  return (
    <Window title="Private registry">
      <ul className="divide-y divide-white/[0.06]">
        {REGISTRY.map((r) => (
          <li key={r.name} className="flex items-center gap-3 px-4 py-3.5">
            <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-white/[0.05] text-cyan-300 shadow-ring">
              <Icon name="box" size={17} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate font-mono text-[13px] text-fg">
                {r.name} <span className="text-fg-subtle">@{r.ver}</span>
              </span>
              <span className="block text-xs text-fg-subtle">{r.note}</span>
            </span>
            <Badge tone={r.state === 'Required' ? 'violet' : r.state === 'In review' ? 'amber' : 'neutral'}>{r.state}</Badge>
          </li>
        ))}
      </ul>
      <div className="border-t border-white/[0.07] bg-ink-950/60 px-4 py-3 font-mono text-[12px] text-fg-muted">
        <span className="text-cyan-300">$</span> kestrel publish --flock halcyon
        <span className="ml-1 inline-block h-3.5 w-[2px] translate-y-0.5 animate-blink bg-violet-400" />
      </div>
    </Window>
  );
}

const BUNDLE = [
  { done: true, text: 'Install the 6 required extensions' },
  { done: true, text: 'Add staging and production quicklinks' },
  { done: true, text: 'Import the team snippet library (48)' },
  { done: true, text: 'Set the tiling layout for a 14-inch display' },
  { done: false, text: 'Run "Deploy to staging" once, with a guide' },
];

function BundleMock() {
  return (
    <Window title="Onboarding bundle · Day one">
      <div className="p-5">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium text-fg">Welcome, Zara</span>
          <span className="font-mono text-xs text-cyan-300">4 of 5</span>
        </div>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
          <div className="h-full w-4/5 rounded-full bg-brand" />
        </div>
        <ul className="mt-5 space-y-2.5">
          {BUNDLE.map((b) => (
            <li key={b.text} className="flex items-center gap-3 text-sm">
              <span
                className={cn(
                  'grid size-5 shrink-0 place-items-center rounded-full',
                  b.done ? 'bg-cyan-400/20 text-cyan-300' : 'shadow-[inset_0_0_0_1.5px_rgba(255,255,255,0.2)]',
                )}
              >
                {b.done && <Icon name="check" size={11} strokeWidth={2.6} />}
              </span>
              <span className={b.done ? 'text-fg-subtle line-through decoration-white/20' : 'text-fg'}>{b.text}</span>
            </li>
          ))}
        </ul>
        <p className="mt-5 rounded-md bg-violet-500/10 px-3 py-2.5 text-[13px] text-violet-200 shadow-[inset_0_0_0_1px_rgba(124,92,255,0.25)]">
          Set up in 3 minutes 40 seconds. Nothing was copied from a wiki.
        </p>
      </div>
    </Window>
  );
}

/* ----- admin grid -------------------------------------------------- */

const ADMIN: { icon: IconName; title: string; text: string }[] = [
  { icon: 'key', title: 'Single sign-on', text: 'SAML and OIDC with every major identity provider. Enforce it for the whole Flock.' },
  {
    icon: 'users',
    title: 'Directory sync',
    text: 'Groups in your directory become groups in Kestrel. Offboarding removes access in minutes.',
  },
  {
    icon: 'shield',
    title: 'Extension allow-list',
    text: 'Decide which extensions can be installed, and pin the versions you have reviewed.',
  },
  { icon: 'eye', title: 'Audit log', text: 'Who ran which shared command, when, and with which arguments. Exportable, kept for a year.' },
  { icon: 'sparkles', title: 'AI policy', text: 'Choose the models people may use, require private mode, or turn AI off for a group.' },
  { icon: 'globe', title: 'Data residency', text: 'Keep synced data in the region you choose, or host the sync service yourself.' },
];

export default function Teams() {
  useSeo({
    title: 'Kestrel for teams',
    description:
      'Give your whole engineering team one shared toolbox: shared commands, a private extension registry, onboarding bundles, SSO and an audit log.',
    path: '/teams',
  });

  return (
    <>
      <section className="relative isolate overflow-hidden pb-24 pt-20 md:pb-40 md:pt-36">
        <div aria-hidden className="bg-grid mask-radial pointer-events-none absolute inset-0 -z-20" />
        <Orbit />
        <Container className="text-center">
          <Reveal>
            <p className="eyebrow mb-5">Kestrel for teams</p>
            <h1 className="mx-auto max-w-3xl text-display">
              One toolbox for <GradientText>the whole Flock.</GradientText>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-lead text-fg-muted">
              The commands your best engineer wrote for themselves, in everyone's bar by this afternoon. Shared, versioned and governed.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Button to="/pricing" size="lg" icon="users">
                Create a Flock
              </Button>
              <Button to="/about#contact" size="lg" variant="secondary" arrow>
                Talk to us
              </Button>
            </div>
            <p className="mt-5 font-mono text-xs text-fg-subtle">Free for 14 days · up to 500 seats self-serve</p>
          </Reveal>
        </Container>
      </section>

      <Section tight className="border-y border-white/[0.06] bg-ink-950/50">
        <Container>
          <dl className="grid gap-8 text-center sm:grid-cols-3">
            {[
              { v: '2,400', l: 'Flocks, from 3 people to 3,000' },
              { v: '11 min', l: 'saved per engineer, per day (median)' },
              { v: '3 min 40 s', l: 'to set up a new hire, start to finish' },
            ].map((s, i) => (
              <Reveal key={s.l} delay={i * 0.07}>
                <dt className="sr-only">{s.l}</dt>
                <dd>
                  <span className="block text-4xl font-semibold tracking-tight md:text-5xl">{s.v}</span>
                  <span className="mt-2 block text-sm text-fg-subtle">{s.l}</span>
                </dd>
              </Reveal>
            ))}
          </dl>
        </Container>
      </Section>

      <Feature
        id="shared"
        eyebrow="Shared commands"
        glow="violet"
        title={
          <>
            Tribal knowledge, <GradientText>turned into a command.</GradientText>
          </>
        }
        body="Share any command, snippet or quicklink with a group. It appears in their bar instantly, stays up to date, and shows who maintains it."
        points={[
          {
            icon: 'swap',
            title: 'Versioned and reviewable',
            text: 'Changes to a shared command go through review, like code. Roll back in one step.',
          },
          {
            icon: 'users',
            title: 'Scoped to groups',
            text: 'Platform sees platform commands. Data sees data commands. Nobody scrolls past noise.',
          },
          { icon: 'gauge', title: 'Usage you can see', text: 'Know which commands the team relies on, and which ones can be retired.' },
        ]}
        mock={<SharedMock />}
      />

      <Feature
        id="registry"
        eyebrow="Private registry"
        glow="cyan"
        flip
        title={
          <>
            Internal tools that feel <GradientText>like first-party ones.</GradientText>
          </>
        }
        body="Publish extensions to a registry only your Flock can see. Sign them, require them, and ship updates without anyone lifting a finger."
        points={[
          { icon: 'lock', title: 'Signed releases', text: 'Every version is signed by your organisation key and verified before it runs.' },
          {
            icon: 'layers',
            title: 'Required and optional',
            text: 'Mark an extension as required and it installs itself on every member machine.',
          },
          {
            icon: 'terminal',
            title: 'One command to publish',
            text: 'Publishing from continuous integration is a single line in your pipeline.',
          },
        ]}
        mock={<RegistryMock />}
        link={{ to: '/docs', label: 'How publishing works' }}
      />

      <Feature
        id="onboarding"
        eyebrow="Onboarding bundles"
        glow="violet"
        title={
          <>
            Day one, <GradientText>done in four minutes.</GradientText>
          </>
        }
        body="Bundle the extensions, links, snippets and layouts a role needs. New hires accept one invite and their machine is ready to work."
        points={[
          {
            icon: 'box',
            title: 'A bundle per role',
            text: 'Backend, mobile, data, design: each gets the tools that matter and nothing else.',
          },
          {
            icon: 'flag',
            title: 'Guided first runs',
            text: 'Attach a short walkthrough to any command so the first deploy is not a leap of faith.',
          },
          { icon: 'clock', title: 'Always current', text: 'Update the bundle and everyone on that role gets the change the same day.' },
        ]}
        mock={<BundleMock />}
      />

      <Section id="admin" className="scroll-mt-16">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Admin and security"
              title={
                <>
                  Controls your security team <GradientText>will actually sign off.</GradientText>
                </>
              }
              lead="Kestrel is local-first, so there is less to govern. What does leave the machine is encrypted, logged and yours to configure."
            />
          </Reveal>
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ADMIN.map((a, i) => (
              <Reveal as="li" key={a.title} delay={(i % 3) * 0.07}>
                <Card tone={i % 2 ? 'cyan' : 'violet'} className="h-full" innerClassName="p-6 md:p-7">
                  <span className="grid size-10 place-items-center rounded-lg bg-white/[0.05] text-violet-300 shadow-ring">
                    <Icon name={a.icon} size={18} />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold">{a.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-fg-muted">{a.text}</p>
                </Card>
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      <Section tight>
        <Container size="narrow">
          <Reveal>
            <figure className="text-center">
              <blockquote className="text-2xl font-medium leading-snug tracking-tight text-fg md:text-[32px] md:leading-[1.25]">
                “We stopped writing runbooks nobody reads and started shipping commands <GradientText>everybody runs.</GradientText>”
              </blockquote>
              <figcaption className="mt-8 flex items-center justify-center gap-3">
                <span
                  aria-hidden
                  className="grid size-10 place-items-center rounded-full bg-gradient-to-br from-cyan-300 to-cyan-600 text-xs font-semibold text-ink-950"
                >
                  TR
                </span>
                <span className="text-left">
                  <span className="block text-sm font-medium text-fg">Tomasz Reyes</span>
                  <span className="block text-[13px] text-fg-subtle">Engineering manager, Brightloop</span>
                </span>
              </figcaption>
            </figure>
          </Reveal>
        </Container>
      </Section>

      <CtaBand
        title={
          <>
            Bring the Flock <GradientText>together.</GradientText>
          </>
        }
        lead="Start a 14-day Team trial with your whole group. No card until you decide to stay."
        primary={{ label: 'Create a Flock', to: '/pricing' }}
        secondary={{ label: 'Read the docs', to: '/docs' }}
      />
    </>
  );
}
