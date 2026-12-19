import { useState } from 'react';
import { Aurora } from '../components/sections/PageHero';
import { Badge } from '../components/ui/Badge';
import { Button, TextLink } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Icon, type IconName } from '../components/ui/Icon';
import { Kbd } from '../components/ui/Kbd';
import { Container, GradientText, Section, SectionHeading } from '../components/ui/Layout';
import { Reveal } from '../components/ui/Motion';
import { cn } from '../lib/cn';
import { useOS, type OS } from '../lib/platform';
import { SITE } from '../lib/site';
import { useSeo } from '../lib/seo';

type Build = {
  id: 'mac' | 'windows' | 'linux';
  name: string;
  icon: IconName;
  requires: string;
  size: string;
  formats: string[];
  hotkey: string[];
};

const BUILDS: Build[] = [
  {
    id: 'mac',
    name: 'macOS',
    icon: 'laptop',
    requires: 'macOS 13 or later · Apple silicon and Intel',
    size: '38 MB',
    formats: ['.dmg', 'Universal'],
    hotkey: ['⌘', 'Space'],
  },
  {
    id: 'windows',
    name: 'Windows',
    icon: 'window',
    requires: 'Windows 11, or Windows 10 22H2 · x64 and arm64',
    size: '41 MB',
    formats: ['.exe', '.msi'],
    hotkey: ['Alt', 'Space'],
  },
  {
    id: 'linux',
    name: 'Linux',
    icon: 'terminal',
    requires: 'glibc 2.31 or later · X11 and Wayland · x64 and arm64',
    size: '36 MB',
    formats: ['.deb', '.rpm', 'AppImage'],
    hotkey: ['Super', 'Space'],
  },
];

const INSTALL_CMD = 'curl -fsSL https://get.kestrel.example/install.sh | sh';

const STEPS: { icon: IconName; title: string; text: string }[] = [
  { icon: 'download', title: 'Install', text: 'Open the installer. There is no account to create and nothing to configure first.' },
  {
    icon: 'keyboard',
    title: 'Press the dive key',
    text: 'Kestrel sets a global hotkey and walks you through the six shortcuts worth knowing.',
  },
  {
    icon: 'grid',
    title: 'Add one extension',
    text: 'Pick the tool you use most. Its commands are in the bar before the page finishes loading.',
  },
];

function osToBuild(os: OS): Build['id'] | null {
  return os === 'mac' || os === 'windows' || os === 'linux' ? os : null;
}

export default function Download() {
  useSeo({
    title: 'Download',
    description: 'Download Kestrel for macOS, Windows or Linux. Free for personal use, about 38 MB, no account required.',
    path: '/download',
  });
  const os = useOS();
  const detected = osToBuild(os);
  const [picked, setPicked] = useState<Build['id'] | null>(null);
  const [clicked, setClicked] = useState(false);
  const [copied, setCopied] = useState(false);

  const activeId = picked ?? detected ?? 'mac';
  const build = BUILDS.find((b) => b.id === activeId)!;

  async function copy() {
    try {
      await navigator.clipboard.writeText(INSTALL_CMD);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <>
      <section className="relative isolate overflow-hidden pb-16 pt-16 md:pt-24">
        <Aurora />
        <Container className="text-center">
          <Reveal>
            <Badge tone="violet" dot className="mb-6">
              v{SITE.version} · released December 15, 2026
            </Badge>
            <h1 className="text-h1">
              Get Kestrel for <GradientText>{build.name}</GradientText>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-lead text-fg-muted">Free for personal use, forever, with no account.</p>
            <p className="mt-3 h-5 font-mono text-xs text-fg-subtle" aria-live="polite">
              {os === 'mobile'
                ? 'Kestrel is a desktop app. Pick a platform to see what you will get.'
                : detected && !picked
                  ? `Detected ${build.name} from your browser`
                  : picked
                    ? `Showing the ${build.name} build`
                    : '\u00a0'}
            </p>
          </Reveal>

          <Reveal delay={0.1} className="mx-auto mt-10 max-w-2xl">
            <Card gradientBorder innerClassName="p-7 text-left md:p-9">
              <div className="flex flex-wrap items-center gap-5">
                <span className="grid size-14 shrink-0 place-items-center rounded-xl bg-brand text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_10px_30px_-10px_rgba(124,92,255,0.9)]">
                  <Icon name={build.icon} size={26} />
                </span>
                <div className="min-w-0 flex-1">
                  <h2 className="text-xl font-semibold">Kestrel for {build.name}</h2>
                  <p className="mt-1 text-sm text-fg-muted">{build.requires}</p>
                </div>
                <Button size="lg" icon="download" onClick={() => setClicked(true)} className="w-full sm:w-auto">
                  Download · {build.size}
                </Button>
              </div>

              <div aria-live="polite">
                {clicked && (
                  <p className="mt-5 flex gap-3 rounded-md bg-amber/10 px-4 py-3 text-sm text-amber shadow-[inset_0_0_0_1px_rgba(255,184,77,0.25)]">
                    <Icon name="info" size={16} className="mt-0.5 shrink-0" />
                    Kestrel is a fictional product made for a design study, so there is no installer behind this button. Thank you for
                    clicking it, though.
                  </p>
                )}
              </div>

              <dl className="mt-6 grid gap-4 border-t border-white/[0.07] pt-6 text-sm sm:grid-cols-3">
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-subtle">Formats</dt>
                  <dd className="mt-1.5 text-fg-muted">{build.formats.join(' · ')}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-subtle">Default hotkey</dt>
                  <dd className="mt-1.5 flex gap-1">
                    {build.hotkey.map((k) => (
                      <Kbd key={k} size="sm">
                        {k}
                      </Kbd>
                    ))}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-subtle">Checksum</dt>
                  <dd className="mt-1.5 truncate font-mono text-xs text-fg-muted">sha256 · 9f2c…e41b</dd>
                </div>
              </dl>
            </Card>
          </Reveal>

          <Reveal delay={0.16} className="mx-auto mt-5 max-w-2xl">
            <div role="group" aria-label="Choose a platform" className="grid gap-3 sm:grid-cols-3">
              {BUILDS.map((b) => {
                const on = b.id === activeId;
                return (
                  <button
                    key={b.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => {
                      setPicked(b.id);
                      setClicked(false);
                    }}
                    className={cn(
                      'flex items-center gap-3 rounded-lg px-4 py-3.5 text-left transition-colors duration-150',
                      on
                        ? 'bg-violet-500/[0.14] shadow-[inset_0_0_0_1px_rgba(152,129,255,0.6)]'
                        : 'bg-white/[0.04] shadow-ring hover:bg-white/[0.08]',
                    )}
                  >
                    <Icon name={b.icon} size={18} className={on ? 'text-violet-200' : 'text-fg-subtle'} />
                    <span className="flex-1 text-sm font-medium text-fg">{b.name}</span>
                    {b.id === detected && <span className="font-mono text-[10px] uppercase tracking-wider text-cyan-300">yours</span>}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </Container>
      </section>

      <Section tight>
        <Container size="narrow">
          <Reveal>
            <h2 className="text-center text-h3">Prefer the terminal?</h2>
            <p className="mt-2 text-center text-sm text-fg-muted">
              One line installs Kestrel and keeps it updated with your package manager.
            </p>
            <div className="mt-6 flex items-center gap-3 rounded-xl bg-ink-950/80 p-2 pl-5 shadow-card">
              <span className="font-mono text-sm text-cyan-300">$</span>
              <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap py-2 font-mono text-[13px] text-fg-muted">
                {INSTALL_CMD}
              </code>
              <Button variant="secondary" size="sm" icon={copied ? 'check' : 'copy'} onClick={copy} aria-label="Copy install command">
                {copied ? 'Copied' : 'Copy'}
              </Button>
            </div>
            <p className="mt-3 text-center font-mono text-[11px] text-fg-subtle">
              The address above uses a reserved example domain and does not resolve.
            </p>
          </Reveal>
        </Container>
      </Section>

      <Section>
        <Container>
          <Reveal>
            <SectionHeading eyebrow="What happens next" title="Useful in about ninety seconds" />
          </Reveal>
          <ol className="mt-14 grid gap-5 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 0.07}>
                <Card className="h-full" innerClassName="p-7">
                  <div className="flex items-center justify-between">
                    <span className="grid size-11 place-items-center rounded-lg bg-white/[0.05] text-violet-300 shadow-ring">
                      <Icon name={s.icon} size={20} />
                    </span>
                    <span className="font-mono text-sm text-fg-faint">0{i + 1}</span>
                  </div>
                  <h3 className="mt-6 text-lg font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-fg-muted">{s.text}</p>
                </Card>
              </Reveal>
            ))}
          </ol>
          <Reveal className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3">
            <TextLink to="/changelog">Release notes</TextLink>
            <TextLink to="/docs">Read the docs</TextLink>
            <TextLink to="/pricing">Compare plans</TextLink>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
