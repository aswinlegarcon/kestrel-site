import type { CSSProperties, ReactNode } from 'react';
import { m, useReducedMotion } from 'framer-motion';
import { cn } from '../../lib/cn';

export const EASE = [0.16, 1, 0.3, 1] as const;

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Seconds. Use index * 0.07 to stagger siblings. */
  delay?: number;
  /** Distance to rise, in px. */
  y?: number;
  as?: 'div' | 'li' | 'span';
  /** Keep the content fully opaque and only rise and sharpen. Use where text must stay legible mid-animation. */
  solid?: boolean;
};

/** Fades and rises its children into place the first time they scroll into view. */
export function Reveal({ children, className, delay = 0, y = 18, as = 'div', solid }: RevealProps) {
  const reduce = useReducedMotion();
  const Tag = m[as];
  return (
    <Tag
      className={className}
      initial={reduce ? { opacity: solid ? 1 : 0 } : { opacity: solid ? 1 : 0, y, filter: 'blur(6px)' }}
      whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: reduce ? 0.3 : 0.7, ease: EASE, delay, opacity: { duration: 0.4, ease: 'easeOut', delay } }}
    >
      {children}
    </Tag>
  );
}

type MarqueeProps = {
  children: ReactNode;
  /** Seconds for one full loop. */
  duration?: number;
  reverse?: boolean;
  className?: string;
};

/** Infinite horizontal ticker. Content is rendered twice; the copy is hidden from assistive tech. */
export function Marquee({ children, duration = 40, reverse, className }: MarqueeProps) {
  const style = { '--marquee-duration': `${duration}s`, animationDirection: reverse ? 'reverse' : undefined } as CSSProperties;
  return (
    <div className={cn('pause-on-hover mask-fade-x flex overflow-hidden', className)}>
      <div className="flex w-max shrink-0 animate-marquee" style={style}>
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
