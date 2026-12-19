import type { PointerEvent, ReactNode } from 'react';
import { m, useMotionTemplate, useMotionValue } from 'framer-motion';
import { cn } from '../../lib/cn';

type Props = {
  children: ReactNode;
  className?: string;
  /** Inner wrapper classes (padding lives here). */
  innerClassName?: string;
  /** Violet-to-cyan 1px border instead of the neutral hairline. */
  gradientBorder?: boolean;
  /** Spotlight colour. */
  tone?: 'violet' | 'cyan';
  spotlight?: boolean;
  id?: string;
};

const glow = {
  violet: { fill: 'rgba(124, 92, 255, 0.17)', edge: 'rgba(179, 161, 255, 0.85)' },
  cyan: { fill: 'rgba(46, 230, 214, 0.13)', edge: 'rgba(127, 243, 232, 0.8)' },
};

/**
 * Surface with a pointer-tracked spotlight: a soft radial fill plus a brighter 1px edge
 * that both follow the cursor. Positions are Framer Motion values, so moving the pointer
 * never re-renders React.
 */
export function Card({ children, className, innerClassName, gradientBorder, tone = 'violet', spotlight = true, id }: Props) {
  const x = useMotionValue(-600);
  const y = useMotionValue(-600);
  const fill = useMotionTemplate`radial-gradient(440px circle at ${x}px ${y}px, ${glow[tone].fill}, transparent 68%)`;
  const edge = useMotionTemplate`radial-gradient(280px circle at ${x}px ${y}px, ${glow[tone].edge}, transparent 72%)`;

  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left);
    y.set(e.clientY - rect.top);
  }

  return (
    <div
      id={id}
      onPointerMove={spotlight ? onPointerMove : undefined}
      className={cn(
        'group/card relative isolate rounded-xl bg-ink-800/80 bg-surface transition-colors duration-300',
        gradientBorder ? 'gradient-border shadow-[0_24px_48px_-24px_rgba(0,0,0,0.7)]' : 'shadow-card',
        className,
      )}
    >
      {spotlight && (
        <>
          <m.div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/card:opacity-100"
            style={{ background: fill }}
          />
          <m.div
            aria-hidden
            className="mask-border pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/card:opacity-100"
            style={{ background: edge }}
          />
        </>
      )}
      <div className={cn('relative h-full', innerClassName)}>{children}</div>
    </div>
  );
}
