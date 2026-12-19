import { useMemo, useState } from 'react';
import { Aurora } from '../components/sections/PageHero';
import { Button, TextLink } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Icon, type IconName } from '../components/ui/Icon';
import { Kbd } from '../components/ui/Kbd';
import { Container, GradientText, Section, SectionHeading } from '../components/ui/Layout';
import { Reveal } from '../components/ui/Motion';
import { Tabs } from '../components/ui/Tabs';
import { Window } from '../components/ui/Window';
import { useSeo } from '../lib/seo';

type Step = 'scaffold' | 'command' | 'publish';

const CODE: Record<Step, { file: string; code: string }> = {
  scaffold: {
    file: 'terminal',
    code: `$ npx create-kestrel-extension port-reaper
  ✔ Template        list + actions
  ✔ Language        TypeScript
  ✔ Permissions     process:read, process:kill

$ cd port-reaper && npm run dev
  ready   reloading into Kestrel on save
  open    the bar and type "ports"`,
  },
  command: {
    file: 'src/ports.tsx',
    code: `import { Action, List, run, useFetch } from "@kestrel/api";

export default function Ports() {
  const { data, isLoading } = useFetch(listPorts, { keep: "1m" });

  return (
    <List isLoading={isLoading} filter="fuzzy">
      {data?.map((p) => (
        <List.Item
          key={p.pid}
          title={\`:\${p.port}\`}
          subtitle={p.process}
          actions={
            <Action title="End process" onRun={() => run("kill", p.pid)} />
          }
        />
      ))}
    </List>
  );
}`,
  },
  publish: {
    file: 'terminal',
    code: `$ npm run check
  ✔ types   ✔ lint   ✔ permissions match usage

$ kestrel publish
  ✔ Signed with your key
  ✔ Opened review #2291 in the Aviary
  →  Median review time this week: 19 hours

$ kestrel publish --flock halcyon
  ✔ Live for 62 members`,
  },
};

const TOPICS: { icon: IconName; title: string; text: string; items: string[] }[] = [
  {
    icon: 'bolt',
    title: 'Getting started',
    text: 'From zero to a command in the bar.',
    items: ['Install the tools', 'Your first command', 'Debugging and hot reload'],
  },
  {
    icon: 'terminal',
    title: 'Commands',
    text: 'The unit everything is built from.',
    items: ['Modes: view, silent, paste', 'Typed arguments', 'Hotkeys and aliases'],
  },
  {
    icon: 'layers',
    title: 'Interface primitives',
    text: 'Four components cover nearly every case.',
    items: ['List and Grid', 'Detail', 'Form'],
  },
  {
    icon: 'database',
    title: 'Data and storage',
    text: 'Fetch, cache and remember.',
    items: ['useFetch and caching', 'Local storage', 'Preferences and secrets'],
  },
  {
    icon: 'sparkles',
    title: 'AI tools',
    text: 'Let Kestrel AI use your commands.',
    items: ['Describe a tool', 'Confirmation rules', 'Testing tool calls'],
  },
  {
    icon: 'code',
    title: 'Script commands',
    text: 'Any language, four comment lines.',
    items: ['The header format', 'Output modes', 'Passing arguments'],
  },
  {
    icon: 'shield',
    title: 'Permissions',
    text: 'Ask for exactly what you need.',
    items: ['The permission list', 'Sandbox limits', 'Review checklist'],
  },
  {
    icon: 'box',
    title: 'Publishing',
    text: 'To the Aviary or to your Flock.',
    items: ['Signing releases', 'The review process', 'Private registries'],
  },
];

const API: { name: string; kind: string; text: string }[] = [
  { name: '<List>', kind: 'component', text: 'A searchable list of rows with icons, accessories and actions.' },
  { name: '<Grid>', kind: 'component', text: 'The same, for things that are better seen than read.' },
  { name: '<Detail>', kind: 'component', text: 'Rendered text with a metadata sidebar.' },
  { name: '<Form>', kind: 'component', text: 'Typed fields with validation, for commands that need more than arguments.' },
  { name: '<Action>', kind: 'component', text: 'Something a result can do. Shown in the action panel with its shortcut.' },
  { name: 'useFetch()', kind: 'hook', text: 'Fetch with caching, stale-while-revalidate and loading state.' },
  { name: 'useStorage()', kind: 'hook', text: 'Per-extension key-value storage, encrypted at rest.' },
  { name: 'run()', kind: 'function', text: 'Execute a process inside the sandbox with the permissions you declared.' },
  { name: 'clipboard', kind: 'module', text: 'Read, write and paste, including rich text and images.' },
  { name: 'toast()', kind: 'function', text: 'A quiet confirmation that something happened.' },
];

export default function Docs() {
  useSeo({
    title: 'Documentation',
    description:
      'Build extensions and script commands for Kestrel. Quick start, interface primitives, the API reference and how to publish to the Aviary.',
    path: '/docs',
  });
  const [step, setStep] = useState<Step>('scaffold');
  const [query, setQuery] = useState('');
  const topics = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? TOPICS.filter((t) => `${t.title} ${t.text} ${t.items.join(' ')}`.toLowerCase().includes(q)) : TOPICS;
  }, [query]);

  return (
    <>
      <section className="relative isolate overflow-hidden pb-14 pt-16 md:pt-24">
        <Aurora />
        <Container className="text-center">
          <Reveal>
            <p className="eyebrow mb-5">Developers</p>
            <h1 className="text-h1">
              Build for <GradientText>the bar.</GradientText>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-lead text-fg-muted">
              Extensions are TypeScript and four interface primitives. If you can write a function that returns a list, you can ship
              something people use every day.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Button to="/docs#quickstart" size="lg" icon="bolt">
                Quick start
              </Button>
              <Button to="/docs#api" size="lg" variant="secondary" arrow>
                API reference
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>

      <Section id="quickstart" tight className="scroll-mt-16">
        <Container className="grid items-start gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-14">
          <Reveal>
            <p className="eyebrow mb-4">Quick start</p>
            <h2 className="text-h2">Three steps. About five minutes.</h2>
            <ol className="mt-8 space-y-2">
              {(
                [
                  ['scaffold', 'Scaffold', 'One command creates a typed project with hot reload wired up.'],
                  ['command', 'Write a command', 'Return a list. Kestrel handles search, keyboard navigation and theming.'],
                  ['publish', 'Publish', 'Ship it to the Aviary for everyone, or to your Flock for your team.'],
                ] as [Step, string, string][]
              ).map(([id, title, text], i) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => setStep(id)}
                    aria-pressed={step === id}
                    className={`flex w-full gap-4 rounded-lg px-4 py-4 text-left transition-colors duration-200 ${step === id ? 'bg-white/[0.06] shadow-ring' : 'hover:bg-white/[0.03]'}`}
                  >
                    <span
                      className={`grid size-8 shrink-0 place-items-center rounded-full font-mono text-xs ${step === id ? 'bg-violet-500/30 text-violet-100 ring-1 ring-inset ring-violet-400/50' : 'bg-white/[0.06] text-fg-subtle'}`}
                    >
                      {i + 1}
                    </span>
                    <span>
                      <span className="block text-base font-medium text-fg">{title}</span>
                      <span className="mt-0.5 block text-sm leading-relaxed text-fg-muted">{text}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={0.1} className="relative">
            <div aria-hidden className="glow-violet absolute -inset-8 -z-10 opacity-60" />
            <Window
              title={CODE[step].file}
              actions={
                <Tabs
                  label="Quick start step"
                  size="sm"
                  value={step}
                  onChange={setStep}
                  className="!bg-transparent !p-0 !shadow-none"
                  items={[
                    { id: 'scaffold', label: '1' },
                    { id: 'command', label: '2' },
                    { id: 'publish', label: '3' },
                  ]}
                />
              }
            >
              <pre tabIndex={0} className="min-h-[380px] overflow-x-auto p-5 font-mono text-[12.5px] leading-[1.75] text-fg-muted">
                <code>{CODE[step].code}</code>
              </pre>
            </Window>
          </Reveal>
        </Container>
      </Section>

      <Section id="guides" className="scroll-mt-16">
        <Container>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <Reveal>
              <SectionHeading align="left" eyebrow="Guides" title="Everything you can build with" />
            </Reveal>
            <Reveal delay={0.08} className="w-full md:w-80">
              <label htmlFor="docs-search" className="sr-only">
                Filter guides
              </label>
              <div className="relative">
                <Icon name="search" size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-fg-subtle" />
                <input
                  id="docs-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter guides..."
                  className="h-11 w-full rounded-md bg-white/[0.04] pl-10 pr-3 text-sm text-fg shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)] placeholder:text-fg-faint focus:shadow-[inset_0_0_0_1px_rgba(152,129,255,0.9),0_0_0_3px_rgba(124,92,255,0.25)] focus:outline-none [&::-webkit-search-cancel-button]:hidden"
                />
              </div>
            </Reveal>
          </div>

          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {topics.map((t, i) => (
              <Reveal as="li" key={t.title} delay={(i % 4) * 0.05}>
                <Card className="h-full" tone={i % 2 ? 'cyan' : 'violet'} innerClassName="p-6">
                  <span className="grid size-10 place-items-center rounded-lg bg-white/[0.05] text-violet-300 shadow-ring">
                    <Icon name={t.icon} size={18} />
                  </span>
                  <h3 className="mt-5 text-base font-semibold">{t.title}</h3>
                  <p className="mt-1 text-sm text-fg-muted">{t.text}</p>
                  <ul className="mt-5 space-y-2 border-t border-white/[0.06] pt-4 text-[13px] text-fg-subtle">
                    {t.items.map((it) => (
                      <li key={it} className="flex items-center gap-2">
                        <Icon name="file" size={12} className="shrink-0 text-fg-faint" />
                        {it}
                      </li>
                    ))}
                  </ul>
                </Card>
              </Reveal>
            ))}
          </ul>
          {topics.length === 0 && <p className="mt-10 text-center text-sm text-fg-muted">No guide matches "{query}".</p>}
        </Container>
      </Section>

      <Section id="api" className="scroll-mt-16 !pt-0">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow mb-4">API reference</p>
            <h2 className="text-h2">Ten things to learn. Then you know the API.</h2>
            <p className="mt-5 text-lead text-fg-muted">
              The surface is small on purpose. It is the same package our own extensions use, and it follows semantic versioning.
            </p>
            <p className="mt-7 flex items-center gap-3 rounded-md bg-ink-950/70 px-4 py-3 font-mono text-[13px] text-fg-muted shadow-ring">
              <span className="text-cyan-300">$</span> npm install @kestrel/api
            </p>
            <TextLink to="/extensions" className="mt-7">
              See what people built with it
            </TextLink>
          </Reveal>
          <Reveal delay={0.1}>
            <dl className="divide-y divide-white/[0.06] rounded-xl bg-ink-800/60 shadow-card">
              {API.map((a) => (
                <div key={a.name} className="grid gap-1 px-5 py-4 sm:grid-cols-[170px_1fr] sm:gap-6">
                  <dt className="flex items-center gap-2.5">
                    <code className="font-mono text-[13px] text-violet-200">{a.name}</code>
                    <span className="rounded-sm bg-white/[0.05] px-1.5 py-0.5 font-mono text-[10px] text-fg-subtle">{a.kind}</span>
                  </dt>
                  <dd className="text-sm leading-relaxed text-fg-muted">{a.text}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </Container>
      </Section>

      <Section tight className="!pt-0">
        <Container>
          <Reveal>
            <Card
              gradientBorder
              innerClassName="flex flex-col items-start gap-6 p-7 md:flex-row md:items-center md:justify-between md:p-10"
            >
              <div>
                <h2 className="text-h3">Stuck? Ask in the workshop.</h2>
                <p className="mt-2 max-w-lg text-sm leading-relaxed text-fg-muted">
                  4,200 extension authors hang out in the community chat. The team answers there every weekday, and so do the people who hit
                  your problem last month.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Button to="/about#community" variant="secondary" icon="chat">
                  Join the community
                </Button>
                <span className="hidden items-center gap-1.5 text-xs text-fg-subtle sm:flex">
                  or press <Kbd size="xs">?</Kbd> in the bar
                </span>
              </div>
            </Card>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
