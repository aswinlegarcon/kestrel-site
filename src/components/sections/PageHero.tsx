import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { Container } from '../ui/Layout';
import { Reveal } from '../ui/Motion';

type Props = {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
  align?: 'center' | 'left';
  size?: 'narrow' | 'default' | 'wide';
  className?: string;
};

/** Soft violet/cyan light and a masked grid behind a page's first band. */
export function Aurora({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn('pointer-events-none absolute inset-x-0 top-0 -z-10 h-[640px] overflow-hidden', className)}>
      <div className="bg-grid mask-radial absolute inset-0" />
      <div className="absolute -top-56 left-1/2 h-[520px] w-[900px] -translate-x-[62%] animate-drift rounded-full bg-violet-500/25 blur-[110px]" />
      <div className="absolute -top-40 left-1/2 h-[380px] w-[620px] translate-x-[8%] animate-drift rounded-full bg-cyan-400/[0.13] blur-[110px] [animation-delay:-9s]" />
    </div>
  );
}

/** Shared first band for inner pages: eyebrow, h1, lead and optional actions. */
export function PageHero({ eyebrow, title, lead, children, align = 'center', size = 'default', className }: Props) {
  return (
    <section className={cn('relative isolate pb-12 pt-16 md:pb-16 md:pt-24', className)}>
      <Aurora />
      <Container size={size}>
        <Reveal className={cn('max-w-3xl', align === 'center' && 'mx-auto text-center')}>
          {eyebrow && <p className="eyebrow mb-5">{eyebrow}</p>}
          <h1 className="text-h1">{title}</h1>
          {lead && <p className={cn('mt-6 max-w-2xl text-lead text-fg-muted', align === 'center' && 'mx-auto')}>{lead}</p>}
          {children && (
            <div className={cn('mt-9 flex flex-wrap items-center gap-3', align === 'center' && 'justify-center')}>{children}</div>
          )}
        </Reveal>
      </Container>
    </section>
  );
}
