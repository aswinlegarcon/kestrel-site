import { useState, type ReactNode } from 'react';
import { m } from 'framer-motion';
import { AiChatMock } from '../components/mock/FeatureMocks';
import { CtaBand } from '../components/sections/CtaBand';
import { Aurora } from '../components/sections/PageHero';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Icon, type IconName } from '../components/ui/Icon';
import { Kbd } from '../components/ui/Kbd';
import { Container, GradientText, Section, SectionHeading } from '../components/ui/Layout';
import { EASE, Reveal } from '../components/ui/Motion';
import { Tabs } from '../components/ui/Tabs';
import { cn } from '../lib/cn';
import { useSeo } from '../lib/seo';

type Mode = 'ask' | 'act' | 'automate';

const MODES: Record<Mode, { title: string; text: string; points: string[]; mock: ReactNode }> = {
  ask: {
    title: 'Ask: answers with receipts',
    text: 'Point Kestrel AI at a file, a folder, a log or the page in front of you. It answers from what is actually there and shows which lines it used.',
    points: ['Reads the current selection, file or window', 'Cites every source it used', 'Works offline in private mode'],
    mock: (
      <div className="space-y-3 p-5">
        <p className="ml-auto w-fit max-w-[85%] rounded-lg rounded-br-sm bg-violet-500/20 px-4 py-2.5 text-sm text-fg shadow-[inset_0_0_0_1px_rgba(124,92,255,0.3)]">
          Where do we set the retry limit for webhooks?
        </p>
        <div className="rounded-lg rounded-tl-sm bg-white/[0.04] px-4 py-3 text-sm leading-relaxed text-fg-muted shadow-ring">
          In <span className="text-fg">config/webhooks.ts</span>, as{' '}
          <code className="rounded-sm bg-white/[0.07] px-1 font-mono text-[12px] text-cyan-300">MAX_ATTEMPTS = 5</code>. The worker
          overrides it to 8 for the billing queue.
        </div>
        <div className="flex flex-wrap gap-2">
          {['config/webhooks.ts:14', 'workers/billing.ts:62', 'docs/webhooks.md'].map((s) => (
            <span
              key={s}
              className="inline-flex items-center gap-1.5 rounded-md bg-white/[0.05] px-2.5 py-1 font-mono text-[11px] text-fg-subtle shadow-ring"
            >
              <Icon name="file" size={11} /> {s}
            </span>
          ))}
        </div>
      </div>
    ),
  },
  act: {
    title: 'Act: it asks, then it does',
    text: 'Kestrel AI can run any command you can, from any extension. It always shows the exact command and arguments first, and nothing runs until you press enter.',
    points: [
      'Uses every installed extension as a tool',
      'Shows the full command before running',
      'Destructive actions need a second confirm',
    ],
    mock: (
      <div className="p-5">
        <div className="rounded-lg bg-ink-950/70 p-4 shadow-[inset_0_0_0_1px_rgba(124,92,255,0.35)]">
          <p className="flex items-center gap-2 text-xs text-violet-200">
            <Icon name="bolt" size={14} /> Kestrel AI wants to run a command
          </p>
          <p className="mt-3 text-[15px] font-medium text-fg">Restart container api-gateway</p>
          <dl className="mt-3 space-y-1.5 font-mono text-[12px]">
            {[
              ['extension', 'Container Deck'],
              ['target', 'api-gateway (staging)'],
              ['effect', 'about 4 s of downtime'],
            ].map(([k, v]) => (
              <div key={k} className="flex gap-3">
                <dt className="w-20 text-fg-subtle">{k}</dt>
                <dd className="text-fg-muted">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="inline-flex h-8 items-center gap-2 rounded-md bg-violet-600 px-3 text-[13px] font-medium text-white">
              Run <Kbd size="xs">↵</Kbd>
            </span>
            <span className="inline-flex h-8 items-center rounded-md bg-white/[0.06] px-3 text-[13px] text-fg-muted shadow-ring">Edit</span>
            <span className="inline-flex h-8 items-center rounded-md px-3 text-[13px] text-fg-subtle">Cancel</span>
          </div>
        </div>
      </div>
    ),
  },
  automate: {
    title: 'Automate: keep the good ones',
    text: 'When an answer is worth repeating, save it as a command. Run it on a schedule, on a trigger, or from a hotkey, with the same confirmations.',
    points: ['Schedules, file triggers and webhooks', 'Runs appear in the audit log', 'Share an automation with your Flock'],
    mock: (
      <div className="p-5">
        <ol className="relative space-y-3 before:absolute before:bottom-4 before:left-[15px] before:top-4 before:w-px before:bg-white/10">
          {[
            { icon: 'clock' as const, t: 'Every weekday at 09:15', s: 'Trigger' },
            { icon: 'git' as const, t: 'Collect my commits and reviews since yesterday', s: 'Branch Hopper, Review Queue' },
            { icon: 'sparkles' as const, t: 'Draft a three-line standup', s: 'Kestrel AI · on-device' },
            { icon: 'chat' as const, t: 'Post to #eng-standup after I approve', s: 'Standup Scribe' },
          ].map((s) => (
            <li key={s.t} className="relative flex items-center gap-3">
              <span className="relative z-10 grid size-8 shrink-0 place-items-center rounded-full bg-ink-700 text-cyan-300 shadow-ring">
                <Icon name={s.icon} size={14} />
              </span>
              <span className="min-w-0 flex-1 rounded-md bg-white/[0.04] px-3 py-2 shadow-ring">
                <span className="block truncate text-sm text-fg">{s.t}</span>
                <span className="block truncate font-mono text-[11px] text-fg-subtle">{s.s}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    ),
  },
};

const MODELS: {
  name: string;
  where: string;
  speed: number;
  depth: number;
  context: string;
  note: string;
  tone: 'cyan' | 'violet' | 'neutral';
}[] = [
  { name: 'Kite Mini', where: 'On your machine', speed: 5, depth: 2, context: '32k', note: 'Private mode default', tone: 'cyan' },
  { name: 'Kite', where: 'On your machine', speed: 4, depth: 3, context: '64k', note: 'Needs 16 GB memory', tone: 'cyan' },
  { name: 'Peregrine', where: 'Kestrel cloud', speed: 4, depth: 4, context: '200k', note: 'Default on Pro', tone: 'violet' },
  { name: 'Peregrine Deep', where: 'Kestrel cloud', speed: 2, depth: 5, context: '400k', note: 'For long investigations', tone: 'violet' },
  { name: 'Your own key', where: 'Your provider', speed: 3, depth: 4, context: 'varies', note: 'Any compatible endpoint', tone: 'neutral' },
];

function Meter({ value, tone }: { value: number; tone: 'cyan' | 'violet' | 'neutral' }) {
  return (
    <span className="flex gap-1" role="img" aria-label={`${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span
          key={n}
          className={cn(
            'h-1.5 w-5 rounded-full',
            n <= value ? (tone === 'cyan' ? 'bg-cyan-400' : tone === 'violet' ? 'bg-violet-400' : 'bg-fg-muted') : 'bg-white/[0.08]',
          )}
        />
      ))}
    </span>
  );
}

const PRIVACY: { icon: IconName; title: string; text: string }[] = [
  {
    icon: 'cpu',
    title: 'Private mode runs on your machine',
    text: 'Flip one switch and every request is answered by a model on your own hardware. The network is never touched.',
  },
  {
    icon: 'lock',
    title: 'Your data never trains a model',
    text: "Not ours, not anyone else's. Cloud requests are processed, answered and discarded within 30 days.",
  },
  {
    icon: 'eye',
    title: 'Everything it did is on record',
    text: 'Each file it read and each command it ran is written to a local log you can search, export or wipe.',
  },
];

const PROMPTS: { icon: IconName; text: string; keys: string }[] = [
  { icon: 'bug', text: 'Explain this stack trace and point at the line', keys: 'fix' },
  { icon: 'git', text: 'Write a commit message for my staged changes', keys: 'cm' },
  { icon: 'file', text: 'Summarise this document in five bullets', keys: 'tldr' },
  { icon: 'hash', text: 'Turn this sentence into a regular expression', keys: 'rx' },
  { icon: 'database', text: 'Write the SQL for what I just described', keys: 'sql' },
  { icon: 'chat', text: 'Make this message shorter and kinder', keys: 'soft' },
];

export default function AI() {
  useSeo({
    title: 'Kestrel AI',
    description:
      'Kestrel AI answers from your own files, runs extension commands after showing you what it will do, and can run entirely on your machine in private mode.',
    path: '/ai',
  });
  const [mode, setMode] = useState<Mode>('ask');
  const current = MODES[mode];

  return (
    <>
      <section className="relative isolate overflow-hidden pb-16 pt-16 md:pb-24 md:pt-24">
        <Aurora className="h-[900px]" />
        <Container>
          <Reveal className="mx-auto max-w-3xl text-center">
            <Badge tone="cyan" dot className="mb-6">
              New in 3.2
            </Badge>
            <h1 className="text-display">
              An assistant <GradientText>with hands.</GradientText>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-lead text-fg-muted">
              Kestrel AI reads what you point it at and runs the commands you already trust. It shows its work, asks before it acts, and can
              stay entirely on your machine.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Button to="/download" size="lg" icon="sparkles">
                Try Kestrel AI free
              </Button>
              <Button to="/pricing" size="lg" variant="secondary" arrow>
                See what Pro adds
              </Button>
            </div>
            <p className="mt-5 font-mono text-xs text-fg-subtle">20 free actions every month · no card</p>
          </Reveal>
          <Reveal delay={0.15} y={28} className="relative mx-auto mt-14 max-w-3xl">
            <div aria-hidden className="absolute -inset-10 -z-10 rounded-[40px] bg-violet-500/20 blur-[70px]" />
            <AiChatMock className="gradient-border" />
          </Reveal>
        </Container>
      </section>

      <Section id="modes" className="scroll-mt-16">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Three modes"
              title={
                <>
                  Ask it. Let it act. <GradientText>Then keep it.</GradientText>
                </>
              }
            />
          </Reveal>
          <Reveal delay={0.08} className="mt-10 flex justify-center">
            <Tabs
              label="Kestrel AI modes"
              value={mode}
              onChange={setMode}
              items={[
                { id: 'ask', label: 'Ask' },
                { id: 'act', label: 'Act' },
                { id: 'automate', label: 'Automate' },
              ]}
            />
          </Reveal>
          <Reveal delay={0.12} className="mt-8">
            <Card gradientBorder innerClassName="grid items-center gap-8 p-6 md:p-10 lg:grid-cols-2 lg:gap-14">
              <m.div
                key={`${mode}-copy`}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, ease: EASE }}
              >
                <h3 className="text-h3 md:text-[28px]">{current.title}</h3>
                <p className="mt-4 text-base leading-relaxed text-fg-muted">{current.text}</p>
                <ul className="mt-6 space-y-3 text-sm text-fg-muted">
                  {current.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <Icon name="check" size={16} className="mt-0.5 shrink-0 text-cyan-300" />
                      {p}
                    </li>
                  ))}
                </ul>
              </m.div>
              <m.div
                key={`${mode}-mock`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: EASE, delay: 0.05 }}
                className="min-h-[280px] rounded-xl bg-ink-850/90 shadow-window"
              >
                {current.mock}
              </m.div>
            </Card>
          </Reveal>
        </Container>
      </Section>

      <Section id="models" className="scroll-mt-16 !pt-0">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Models"
              title={
                <>
                  Fast when it can be. <GradientText>Deep when it must be.</GradientText>
                </>
              }
              lead="Kestrel picks a model for each request, or you pin one. Two of them never leave your laptop."
            />
          </Reveal>
          <Reveal delay={0.1} className="mt-12">
            <p className="mb-3 flex items-center gap-2 font-mono text-[11px] text-fg-subtle md:hidden">
              <Icon name="swap" size={12} /> Swipe sideways to see every column
            </p>
            <div className="-mx-5 overflow-x-auto px-5 md:mx-0 md:px-0">
              <table className="w-full min-w-[680px] border-separate border-spacing-0 overflow-hidden rounded-xl bg-ink-800/60 text-sm shadow-card">
                <caption className="sr-only">Models available in Kestrel AI</caption>
                <thead>
                  <tr className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-subtle">
                    {['Model', 'Runs', 'Speed', 'Depth', 'Context', ''].map((h, i) => (
                      <th key={i} scope="col" className="border-b border-white/[0.07] px-5 py-4 text-left font-medium">
                        {h || <span className="sr-only">Notes</span>}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {MODELS.map((mo) => (
                    <tr key={mo.name} className="transition-colors hover:bg-white/[0.03]">
                      <th scope="row" className="border-b border-white/[0.05] px-5 py-4 text-left font-medium text-fg">
                        {mo.name}
                      </th>
                      <td className="border-b border-white/[0.05] px-5 py-4">
                        <Badge tone={mo.tone}>{mo.where}</Badge>
                      </td>
                      <td className="border-b border-white/[0.05] px-5 py-4">
                        <Meter value={mo.speed} tone={mo.tone} />
                      </td>
                      <td className="border-b border-white/[0.05] px-5 py-4">
                        <Meter value={mo.depth} tone={mo.tone} />
                      </td>
                      <td className="border-b border-white/[0.05] px-5 py-4 font-mono text-xs text-fg-muted">{mo.context}</td>
                      <td className="border-b border-white/[0.05] px-5 py-4 text-[13px] text-fg-subtle">{mo.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </Container>
      </Section>

      <Section id="privacy" className="scroll-mt-16 !pt-0">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Privacy"
              title={
                <>
                  Your code is <GradientText>not our business.</GradientText>
                </>
              }
            />
          </Reveal>
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {PRIVACY.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 0.07}>
                <Card tone="cyan" className="h-full" innerClassName="p-7">
                  <span className="grid size-11 place-items-center rounded-lg bg-cyan-400/10 text-cyan-300 shadow-[inset_0_0_0_1px_rgba(46,230,214,0.25)]">
                    <Icon name={p.icon} size={20} />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-fg-muted">{p.text}</p>
                </Card>
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      <Section id="prompts" className="scroll-mt-16 !pt-0">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Saved prompts"
              title="Six to start with. Write the rest yourself."
              lead="A saved prompt is a command with a keyword. Select some text, type the keyword, press enter."
            />
          </Reveal>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PROMPTS.map((p, i) => (
              <Reveal as="li" key={p.text} delay={(i % 3) * 0.06}>
                <Card className="h-full" innerClassName="flex items-center gap-4 p-5">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-white/[0.05] text-violet-300 shadow-ring">
                    <Icon name={p.icon} size={17} />
                  </span>
                  <span className="flex-1 text-sm leading-snug text-fg">{p.text}</span>
                  <Kbd size="sm">{p.keys}</Kbd>
                </Card>
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      <CtaBand
        title={
          <>
            Give your launcher <GradientText>a brain.</GradientText>
          </>
        }
        lead="Kestrel AI is included in every plan. Free gets 20 actions a month; Pro gets 2,000 and private mode."
        secondary={{ label: 'Compare plans', to: '/pricing' }}
      />
    </>
  );
}
