import { CtaBand } from '../components/sections/CtaBand';
import { PageHero } from '../components/sections/PageHero';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Icon, type IconName } from '../components/ui/Icon';
import { Container, GradientText, Section, SectionHeading } from '../components/ui/Layout';
import { Reveal } from '../components/ui/Motion';
import { cn } from '../lib/cn';
import { useSeo } from '../lib/seo';

const NUMBERS = [
  { v: '2022', l: 'first commit' },
  { v: '19', l: 'people on the team' },
  { v: '4', l: 'time zones, no office' },
  { v: '140k', l: 'weekly active developers' },
];

const TIMELINE = [
  {
    year: '2022',
    title: 'A weekend script',
    text: 'Marta and Ravi write a launcher for themselves because the one they used took 200 ms to open. It is 600 lines long.',
  },
  {
    year: '2023',
    title: 'Public beta on macOS',
    text: 'Four thousand people join the waitlist in a week. The clipboard timeline ships and becomes the most used feature.',
  },
  {
    year: '2024',
    title: 'The Aviary opens',
    text: 'The extension API goes public alongside the Windows build. The first hundred extensions arrive in a month.',
  },
  {
    year: '2025',
    title: 'Kestrel for teams',
    text: 'Shared commands and private registries. The company becomes profitable and stays that way.',
  },
  {
    year: '2026',
    title: 'Kestrel 3 and Kestrel AI',
    text: 'One codebase for three platforms, a 28 ms bar, and an assistant that can run your commands.',
  },
];

const VALUES: { icon: IconName; title: string; text: string }[] = [
  {
    icon: 'gauge',
    title: 'Measure it',
    text: 'Opinions are welcome; benchmarks win. If we say something is fast, there is a number behind it.',
  },
  { icon: 'heart', title: 'Use it daily', text: 'Everyone here runs the nightly build. Bugs get fixed fastest by the people they annoy.' },
  { icon: 'chat', title: 'Write it down', text: 'We work across time zones, so decisions live in documents, not in meetings.' },
  { icon: 'shield', title: 'Respect the user', text: 'No dark patterns, no data we do not need, no feature that exists to move a metric.' },
];

const TEAM: { name: string; role: string; tint: string }[] = [
  { name: 'Marta Lindqvist', role: 'Co-founder, product', tint: 'from-violet-300 to-violet-600' },
  { name: 'Ravi Menon', role: 'Co-founder, engineering', tint: 'from-cyan-300 to-cyan-600' },
  { name: 'Lena Fischer', role: 'Design', tint: 'from-rose to-violet-500' },
  { name: 'Kofi Asante', role: 'Product, extensions', tint: 'from-amber to-rose' },
  { name: 'Yuki Tanaka', role: 'Core, indexing', tint: 'from-lime to-cyan-600' },
  { name: 'Dara Okonkwo', role: 'Windows shell', tint: 'from-violet-300 to-cyan-400' },
  { name: 'Emil Novak', role: 'Linux shell', tint: 'from-amber to-lime' },
  { name: 'Sofia Reyes', role: 'Developer relations', tint: 'from-rose to-amber' },
];

const ROLES = [
  { title: 'Senior engineer, on-device AI', where: 'Remote · UTC-5 to UTC+3', team: 'Engineering' },
  { title: 'Product designer', where: 'Remote · anywhere', team: 'Design' },
  { title: 'Support engineer', where: 'Remote · Asia-Pacific', team: 'Customer' },
];

export default function About() {
  useSeo({
    title: 'About',
    description:
      'Kestrel is built by a team of nineteen across four time zones. Our story, our values, the people, and how to work with us.',
    path: '/about',
  });

  return (
    <>
      <PageHero
        eyebrow="About"
        title={
          <>
            A small team with <GradientText>a long view.</GradientText>
          </>
        }
        lead="Kestrel is made by nineteen people who got tired of waiting for their computers. We are independent, profitable and in no hurry to be anything else."
      />

      <Section tight className="!pt-2">
        <Container>
          <dl className="grid grid-cols-2 gap-5 lg:grid-cols-4">
            {NUMBERS.map((n, i) => (
              <Reveal key={n.l} delay={i * 0.06}>
                <div className="rounded-xl bg-ink-800/60 p-6 text-center shadow-card">
                  <dt className="sr-only">{n.l}</dt>
                  <dd>
                    <span className="block text-4xl font-semibold tracking-tight md:text-5xl">{n.v}</span>
                    <span className="mt-2 block text-sm text-fg-subtle">{n.l}</span>
                  </dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </Container>
      </Section>

      <Section id="story" className="scroll-mt-16">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow mb-4">Our story</p>
            <h2 className="text-h2">It started as an argument about 200 milliseconds.</h2>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-fg-muted">
              <p>
                In 2022 two of us were pairing on a build system and kept losing our place every time we switched tools. One of us timed the
                launcher we were using. It took a fifth of a second to appear. We spent the weekend writing our own.
              </p>
              <p>
                That script grew into Kestrel. We never raised a large round, so the product had to pay for itself early, which turned out
                to be a good discipline: the things we build are the things people are willing to pay for.
              </p>
            </div>
            <Button to="/manifesto" variant="secondary" arrow className="mt-8">
              Read the manifesto
            </Button>
          </Reveal>

          <ol className="relative space-y-8 before:absolute before:bottom-2 before:left-[7px] before:top-2 before:w-px before:bg-gradient-to-b before:from-violet-400 before:via-white/10 before:to-transparent">
            {TIMELINE.map((t, i) => (
              <Reveal as="li" key={t.year} delay={i * 0.06} className="relative pl-10">
                <span className="absolute left-0 top-1.5 size-[15px] rounded-full bg-ink-900 shadow-[inset_0_0_0_2px_#9881ff,0_0_14px_rgba(124,92,255,0.7)]" />
                <span className="font-mono text-xs text-violet-300">{t.year}</span>
                <h3 className="mt-1 text-lg font-semibold">{t.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">{t.text}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </Section>

      <Section id="values" className="scroll-mt-16 !pt-0">
        <Container>
          <Reveal>
            <SectionHeading eyebrow="How we work" title="Four habits we try not to break" />
          </Reveal>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 0.06}>
                <Card className="h-full" tone={i % 2 ? 'cyan' : 'violet'} innerClassName="p-6">
                  <Icon name={v.icon} size={22} className="text-violet-300" />
                  <h3 className="mt-5 text-lg font-semibold">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-fg-muted">{v.text}</p>
                </Card>
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      <Section id="team" className="scroll-mt-16 !pt-0">
        <Container>
          <Reveal>
            <SectionHeading eyebrow="The team" title="Some of the people behind the bird" />
          </Reveal>
          <ul className="mt-12 grid grid-cols-2 gap-5 md:grid-cols-4">
            {TEAM.map((p, i) => (
              <Reveal as="li" key={p.name} delay={(i % 4) * 0.05}>
                <div className="rounded-xl bg-ink-800/60 p-5 text-center shadow-card">
                  <span
                    aria-hidden
                    className={cn(
                      'mx-auto grid size-16 place-items-center rounded-full bg-gradient-to-br text-lg font-semibold text-ink-950',
                      p.tint,
                    )}
                  >
                    {p.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </span>
                  <p className="mt-4 text-[15px] font-medium text-fg">{p.name}</p>
                  <p className="mt-0.5 text-[13px] text-fg-subtle">{p.role}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      <Section id="hiring" className="scroll-mt-16 !pt-0">
        <Container size="narrow">
          <Reveal>
            <SectionHeading
              eyebrow="Careers"
              title="We hire slowly, and it shows"
              lead="Three open roles. Remote, four-day focus weeks, and a hardware budget that takes keyboards seriously."
            />
          </Reveal>
          <ul className="mt-10 divide-y divide-white/[0.07] rounded-xl bg-ink-800/60 shadow-card">
            {ROLES.map((r) => (
              <li key={r.title} className="flex flex-wrap items-center gap-x-6 gap-y-3 px-6 py-5">
                <div className="min-w-0 flex-1">
                  <p className="text-base font-medium text-fg">{r.title}</p>
                  <p className="mt-0.5 text-sm text-fg-subtle">{r.where}</p>
                </div>
                <Badge>{r.team}</Badge>
                <Button to="/about#contact" size="sm" variant="secondary" arrow>
                  Apply
                </Button>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section id="community" tight className="scroll-mt-16 !pt-0">
        <Container>
          <div className="grid gap-5 md:grid-cols-2">
            <Reveal>
              <Card className="h-full" innerClassName="p-7 md:p-9">
                <Icon name="chat" size={24} className="text-violet-300" />
                <h2 className="mt-5 text-h3">Community</h2>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                  4,200 extension authors and a lot of people who just like shortcuts. Office hours with the team every Thursday.
                </p>
                <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-white/[0.06] pt-5 text-sm">
                  <div>
                    <dt className="text-fg-subtle">Members</dt>
                    <dd className="mt-1 font-mono text-fg">31,800</dd>
                  </div>
                  <div>
                    <dt className="text-fg-subtle">Median reply time</dt>
                    <dd className="mt-1 font-mono text-fg">14 minutes</dd>
                  </div>
                </dl>
              </Card>
            </Reveal>
            <Reveal delay={0.07}>
              <Card id="contact" tone="cyan" className="h-full scroll-mt-24" innerClassName="p-7 md:p-9">
                <Icon name="mail" size={24} className="text-cyan-300" />
                <h2 className="mt-5 text-h3">Contact</h2>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                  A person reads every message. These addresses use a reserved example domain, because Kestrel is fictional.
                </p>
                <dl className="mt-6 space-y-3 border-t border-white/[0.06] pt-5 text-sm">
                  {[
                    ['Sales and teams', 'flock@kestrel.example'],
                    ['Careers', 'jobs@kestrel.example'],
                    ['Security reports', 'security@kestrel.example'],
                    ['Everything else', 'hello@kestrel.example'],
                  ].map(([k, v]) => (
                    <div key={k} className="flex flex-wrap justify-between gap-x-4">
                      <dt className="text-fg-subtle">{k}</dt>
                      <dd className="font-mono text-[13px] text-fg">{v}</dd>
                    </div>
                  ))}
                </dl>
              </Card>
            </Reveal>
          </div>
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
