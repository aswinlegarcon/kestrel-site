import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { TextLink } from '../ui/Button';
import { Icon, type IconName } from '../ui/Icon';
import { Container, Section } from '../ui/Layout';
import { Reveal } from '../ui/Motion';

export type FeatureProps = {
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

/** Copy on one side, a product mock on the other. `flip` swaps the sides on desktop. */
export function Feature({ id, eyebrow, title, body, points, mock, flip, glow, link }: FeatureProps) {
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
