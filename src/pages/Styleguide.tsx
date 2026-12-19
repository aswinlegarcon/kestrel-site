import { useState, type ReactNode } from 'react';
import { KeyCluster } from '../components/mock/KeyCluster';
import { PaletteDemo } from '../components/mock/PaletteDemo';
import { ExtensionCard } from '../components/sections/ExtensionCard';
import { PageHero } from '../components/sections/PageHero';
import { PlanCard } from '../components/sections/PlanCard';
import { Accordion } from '../components/ui/Accordion';
import { Badge } from '../components/ui/Badge';
import { Button, TextLink } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Icon, ICON_NAMES } from '../components/ui/Icon';
import { Kbd, KeyChord } from '../components/ui/Kbd';
import { Container, GradientText, SectionHeading } from '../components/ui/Layout';
import { Logo, LogoMark } from '../components/ui/Logo';
import { Marquee, Reveal } from '../components/ui/Motion';
import { Tabs } from '../components/ui/Tabs';
import { Window } from '../components/ui/Window';
import { EXTENSIONS } from '../data/extensions';
import { PLANS } from '../data/pricing';
import { useSeo } from '../lib/seo';

const COLORS: { group: string; swatches: { name: string; value: string }[] }[] = [
  {
    group: 'Ink',
    swatches: [
      { name: 'ink-950', value: '#07070B' },
      { name: 'ink-900', value: '#0B0B10' },
      { name: 'ink-850', value: '#101017' },
      { name: 'ink-800', value: '#14141C' },
      { name: 'ink-700', value: '#1B1B26' },
      { name: 'ink-600', value: '#262635' },
      { name: 'ink-500', value: '#35354A' },
    ],
  },
  {
    group: 'Text',
    swatches: [
      { name: 'fg', value: '#F4F3FA' },
      { name: 'fg-muted', value: '#A9A7BD' },
      { name: 'fg-subtle', value: '#8785A0' },
      { name: 'fg-faint', value: '#55536A' },
    ],
  },
  {
    group: 'Violet',
    swatches: [
      { name: 'violet-300', value: '#B3A1FF' },
      { name: 'violet-400', value: '#9881FF' },
      { name: 'violet-500', value: '#7C5CFF' },
      { name: 'violet-600', value: '#6B4BF6' },
      { name: 'violet-700', value: '#4F31C4' },
    ],
  },
  {
    group: 'Cyan and signals',
    swatches: [
      { name: 'cyan-300', value: '#7FF3E8' },
      { name: 'cyan-400', value: '#2EE6D6' },
      { name: 'cyan-600', value: '#14B8AA' },
      { name: 'lime', value: '#9BE564' },
      { name: 'amber', value: '#FFB84D' },
      { name: 'rose', value: '#FF6B8B' },
    ],
  },
];

const TYPE = [
  { name: 'display', cls: 'text-display', sample: 'Hover, then dive.' },
  { name: 'h1', cls: 'text-h1', sample: 'Every command, one keystroke away.' },
  { name: 'h2', cls: 'text-h2', sample: 'A launcher that keeps up with you.' },
  { name: 'h3', cls: 'text-h3', sample: 'Clipboard timeline' },
  { name: 'lead', cls: 'text-lead text-fg-muted', sample: 'Open apps, run scripts and drive your tools from one bar.' },
  { name: 'body', cls: 'text-base text-fg-muted', sample: 'Kestrel indexes locally and answers in under 30 milliseconds.' },
  { name: 'small', cls: 'text-sm text-fg-subtle', sample: 'Works offline. No account needed.' },
  { name: 'eyebrow', cls: 'eyebrow', sample: 'Section label' },
];

function Block({ id, title, note, children }: { id: string; title: string; note?: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-white/[0.07] py-14">
      <div className="mb-8 flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="text-h3">{title}</h2>
        {note && <p className="font-mono text-xs text-fg-subtle">{note}</p>}
      </div>
      {children}
    </section>
  );
}

export default function Styleguide() {
  useSeo({
    title: 'Styleguide',
    description: 'Every design token and component used on the Kestrel site, rendered live.',
    path: '/styleguide',
  });
  const [tab, setTab] = useState<'all' | 'dev' | 'design' | 'ops'>('all');

  return (
    <>
      <PageHero
        eyebrow="Design system"
        title={
          <>
            The Kestrel <GradientText>styleguide</GradientText>
          </>
        }
        lead="Every token and component on this site, rendered live. The reasoning lives in DESIGN_SYSTEM.md."
      />
      <Container className="pb-24">
        <Block id="logo" title="Logo" note="Logo, LogoMark">
          <div className="flex flex-wrap items-center gap-10">
            <Logo />
            <LogoMark size={56} />
            <LogoMark size={96} />
          </div>
        </Block>

        <Block id="color" title="Colour" note="tailwind.config.ts › colors">
          <div className="space-y-8">
            {COLORS.map((g) => (
              <div key={g.group}>
                <p className="eyebrow mb-3 text-fg-subtle">{g.group}</p>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
                  {g.swatches.map((s) => (
                    <div key={s.name} className="rounded-lg bg-ink-800 p-2 shadow-ring">
                      <div className="h-16 rounded-md shadow-ring" style={{ background: s.value }} />
                      <p className="mt-2 text-xs font-medium text-fg">{s.name}</p>
                      <p className="font-mono text-[11px] text-fg-subtle">{s.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <div>
              <p className="eyebrow mb-3 text-fg-subtle">Gradients</p>
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="h-20 rounded-lg bg-brand" />
                <div className="grid h-20 place-items-center rounded-lg bg-ink-800 shadow-ring">
                  <GradientText className="text-2xl font-semibold">brand-text</GradientText>
                </div>
                <div className="gradient-border grid h-20 place-items-center rounded-lg bg-ink-800 font-mono text-xs text-fg-subtle">
                  gradient-border
                </div>
              </div>
            </div>
          </div>
        </Block>

        <Block id="type" title="Typography" note="Inter Variable · JetBrains Mono Variable">
          <div className="divide-y divide-white/[0.06]">
            {TYPE.map((t) => (
              <div key={t.name} className="grid gap-2 py-5 md:grid-cols-[120px_1fr] md:items-baseline">
                <p className="font-mono text-xs text-fg-subtle">{t.name}</p>
                <p className={t.cls}>{t.sample}</p>
              </div>
            ))}
          </div>
        </Block>

        <Block id="buttons" title="Buttons" note="Button, TextLink">
          <div className="space-y-5">
            {(['lg', 'md', 'sm'] as const).map((size) => (
              <div key={size} className="flex flex-wrap items-center gap-3">
                <Button size={size} icon="download">
                  Primary
                </Button>
                <Button size={size} variant="secondary" arrow>
                  Secondary
                </Button>
                <Button size={size} variant="ghost">
                  Ghost
                </Button>
                <Button size={size} disabled>
                  Disabled
                </Button>
              </div>
            ))}
            <TextLink to="/styleguide">Text link with arrow</TextLink>
          </div>
        </Block>

        <Block id="badges" title="Badges" note="Badge">
          <div className="flex flex-wrap gap-2">
            <Badge>Neutral</Badge>
            <Badge tone="violet" dot>
              Violet
            </Badge>
            <Badge tone="cyan" dot>
              Cyan
            </Badge>
            <Badge tone="lime">New</Badge>
            <Badge tone="amber">Improved</Badge>
            <Badge tone="rose">Fixed</Badge>
          </div>
        </Block>

        <Block id="keys" title="Keycaps" note="Kbd, KeyChord">
          <div className="flex flex-wrap items-end gap-5">
            <Kbd size="xs">K</Kbd>
            <Kbd size="sm">esc</Kbd>
            <Kbd size="md">tab</Kbd>
            <Kbd size="lg">⌥</Kbd>
            <Kbd size="xl" glow>
              ⌘
            </Kbd>
            <Kbd size="xl" glow="cyan" wide>
              space
            </Kbd>
            <KeyChord keys={['Ctrl', 'Shift', 'P']} size="md" />
          </div>
        </Block>

        <Block id="cards" title="Cards" note="Card: move the pointer across them">
          <div className="grid gap-5 md:grid-cols-3">
            <Card innerClassName="p-6">
              <Icon name="bolt" size={22} className="text-violet-300" />
              <h3 className="mt-4 text-lg font-semibold">Violet spotlight</h3>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">A soft fill and a bright edge follow the cursor.</p>
            </Card>
            <Card tone="cyan" innerClassName="p-6">
              <Icon name="sparkles" size={22} className="text-cyan-300" />
              <h3 className="mt-4 text-lg font-semibold">Cyan spotlight</h3>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">The same surface with the secondary accent.</p>
            </Card>
            <Card gradientBorder innerClassName="p-6">
              <Icon name="layers" size={22} className="text-fg" />
              <h3 className="mt-4 text-lg font-semibold">Gradient border</h3>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">For the one card in a group that should lead.</p>
            </Card>
          </div>
        </Block>

        <Block id="tabs" title="Tabs" note="Tabs: arrow keys move the selection">
          <Tabs
            label="Example categories"
            value={tab}
            onChange={setTab}
            items={[
              { id: 'all', label: 'All' },
              { id: 'dev', label: 'Developer tools' },
              { id: 'design', label: 'Design' },
              { id: 'ops', label: 'Operations' },
            ]}
          />
          <p className="mt-4 font-mono text-sm text-fg-subtle">selected: {tab}</p>
        </Block>

        <Block id="accordion" title="Accordion" note="Accordion">
          <Accordion
            className="max-w-2xl"
            items={[
              {
                q: 'Does the panel animate its height?',
                a: 'Yes, using a grid row that grows from 0fr to 1fr, so no height is measured in script.',
              },
              { q: 'Is it keyboard accessible?', a: 'Each header is a button with aria-expanded, and closed panels are inert.' },
              { q: 'Can more than one be open?', a: 'No. Opening one closes the other, which keeps long FAQ lists scannable.' },
            ]}
          />
        </Block>

        <Block id="marquee" title="Marquee" note="Marquee: pauses on hover">
          <Marquee duration={28}>
            {['launch', 'clipboard', 'snippets', 'tiling', 'scripts', 'quicklinks', 'ai', 'extensions'].map((w) => (
              <span key={w} className="mx-6 font-mono text-sm uppercase tracking-[0.14em] text-fg-subtle">
                {w}
              </span>
            ))}
          </Marquee>
        </Block>

        <Block id="window" title="Window" note="Window: chrome for product mocks">
          <div className="grid gap-5 md:grid-cols-2">
            <Window title="kestrel — clipboard" bodyClassName="p-5">
              <p className="text-sm text-fg-muted">Titled window with neutral controls.</p>
            </Window>
            <Window bare bodyClassName="p-5" className="gradient-border">
              <p className="text-sm text-fg-muted">Bare window with a gradient border, used for the launcher bar.</p>
            </Window>
          </div>
        </Block>

        <Block id="reveal" title="Reveal on scroll" note="Reveal: fade, rise 18px, unblur; once">
          <div className="grid gap-4 sm:grid-cols-4">
            {[0, 1, 2, 3].map((i) => (
              <Reveal key={i} delay={i * 0.07}>
                <div className="grid h-24 place-items-center rounded-lg bg-ink-800 font-mono text-xs text-fg-subtle shadow-ring">
                  delay {i * 70}ms
                </div>
              </Reveal>
            ))}
          </div>
        </Block>

        <Block id="textures" title="Textures and glows" note="bg-grid · bg-dots · bg-noise · glow-*">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { name: 'bg-grid', cls: 'bg-grid' },
              { name: 'bg-dots', cls: 'bg-dots' },
            ].map((t) => (
              <div key={t.name} className="relative h-36 overflow-hidden rounded-lg bg-ink-850 shadow-ring">
                <div className={`absolute inset-0 ${t.cls}`} />
                <p className="absolute bottom-3 left-3 font-mono text-xs text-fg-subtle">{t.name}</p>
              </div>
            ))}
            <div className="relative h-36 overflow-hidden rounded-lg bg-brand shadow-ring">
              <div className="bg-noise absolute inset-0 !opacity-60" />
              <p className="absolute bottom-3 left-3 font-mono text-xs text-white">bg-noise</p>
            </div>
            <div className="relative h-36 overflow-hidden rounded-lg bg-ink-850 shadow-ring">
              <div className="glow-violet absolute -left-6 top-2 size-36" />
              <div className="glow-cyan absolute -right-6 bottom-0 size-36" />
              <p className="absolute bottom-3 left-3 font-mono text-xs text-fg-subtle">glow-violet · glow-cyan</p>
            </div>
          </div>
        </Block>

        <Block id="icons" title="Icons" note={`Icon: ${ICON_NAMES.length} originals, 24px grid, 1.7 stroke`}>
          <ul className="grid grid-cols-4 gap-2 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10">
            {ICON_NAMES.map((n) => (
              <li key={n} className="flex flex-col items-center gap-2 rounded-md bg-ink-800 px-1 py-3 shadow-ring">
                <Icon name={n} size={20} className="text-fg-muted" />
                <span className="max-w-full truncate font-mono text-[10px] text-fg-subtle">{n}</span>
              </li>
            ))}
          </ul>
        </Block>

        <Block id="extension-card" title="Extension card" note="ExtensionCard: full and compact">
          <div className="grid gap-5 md:grid-cols-3">
            <ExtensionCard ext={EXTENSIONS[0]} />
            <ExtensionCard ext={EXTENSIONS[21]} />
            <ExtensionCard ext={EXTENSIONS[2]} compact />
          </div>
        </Block>

        <Block id="plan-card" title="Plan card" note="PlanCard: the featured plan takes the gradient border">
          <div className="grid items-stretch gap-5 lg:grid-cols-3">
            {PLANS.map((p) => (
              <PlanCard key={p.id} plan={p} compact />
            ))}
          </div>
        </Block>

        <Block id="launcher" title="Launcher demo" note="PaletteDemo: a scripted loop, still under reduced motion">
          <div className="mx-auto max-w-[720px]">
            <PaletteDemo />
          </div>
        </Block>

        <Block id="key-cluster" title="Key cluster" note="KeyCluster: hover or focus a shortcut">
          <KeyCluster />
        </Block>

        <Block id="heading" title="Section heading" note="SectionHeading">
          <SectionHeading
            eyebrow="Eyebrow"
            title={
              <>
                A large title with one <GradientText>gradient phrase</GradientText>
              </>
            }
            lead="An optional lead paragraph sits underneath in the muted text colour."
          />
        </Block>
      </Container>
    </>
  );
}
