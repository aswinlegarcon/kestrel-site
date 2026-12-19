import type { ReactNode } from 'react';
import { modKey, useOS } from '../../lib/platform';
import { Button } from '../ui/Button';
import { Kbd } from '../ui/Kbd';
import { Container, GradientText } from '../ui/Layout';
import { Reveal } from '../ui/Motion';

type Props = {
  title?: ReactNode;
  lead?: ReactNode;
  primary?: { label: string; to: string };
  secondary?: { label: string; to: string };
};

/** Closing call to action: a glowing key chord, a headline and two buttons. */
export function CtaBand({
  title = (
    <>
      Your next command is <GradientText>one keystroke away.</GradientText>
    </>
  ),
  lead = 'Free for personal use, forever. No account needed to start.',
  primary = { label: 'Download Kestrel', to: '/download' },
  secondary = { label: 'Compare plans', to: '/pricing' },
}: Props) {
  const os = useOS();
  return (
    <section className="relative isolate overflow-hidden py-24 md:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-dots mask-radial absolute inset-0 opacity-70" />
        <div className="absolute left-1/2 top-1/2 h-[420px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/20 blur-[120px]" />
        <div className="absolute left-1/2 top-1/2 h-[260px] w-[420px] -translate-y-1/3 translate-x-[10%] rounded-full bg-cyan-400/[0.12] blur-[100px]" />
      </div>
      <Container className="text-center">
        <Reveal solid>
          <div className="mb-10 flex items-center justify-center gap-3" aria-hidden>
            <Kbd size="xl" glow className="animate-pulse-glow">
              {modKey(os)}
            </Kbd>
            <span className="font-mono text-lg text-fg-faint">+</span>
            <Kbd size="xl" glow="cyan" wide className="animate-pulse-glow [animation-delay:-1.5s]">
              space
            </Kbd>
          </div>
          <h2 className="mx-auto max-w-3xl text-h1">{title}</h2>
          <p className="mx-auto mt-5 max-w-xl text-lead text-fg-muted">{lead}</p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Button to={primary.to} size="lg" icon="download">
              {primary.label}
            </Button>
            <Button to={secondary.to} size="lg" variant="secondary" arrow>
              {secondary.label}
            </Button>
          </div>
          <p className="mt-6 font-mono text-xs text-fg-subtle">macOS 13+ · Windows 11 · Linux (x64, arm64) · 38 MB</p>
        </Reveal>
      </Container>
    </section>
  );
}
