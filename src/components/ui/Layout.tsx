import type { ElementType, HTMLAttributes, ReactNode } from 'react';
import { cn } from '../../lib/cn';

type ContainerProps = HTMLAttributes<HTMLElement> & {
  size?: 'narrow' | 'default' | 'wide';
  as?: ElementType;
};

const widths = { narrow: 'max-w-narrow', default: 'max-w-content', wide: 'max-w-wide' };

/** Centres content and applies the page gutters. */
export function Container({ size = 'default', as: Tag = 'div', className, ...rest }: ContainerProps) {
  return <Tag className={cn('mx-auto w-full px-5 md:px-8', widths[size], className)} {...rest} />;
}

type SectionProps = HTMLAttributes<HTMLElement> & { tight?: boolean };

/** Vertical rhythm for a page band. */
export function Section({ tight, className, ...rest }: SectionProps) {
  return (
    <section
      className={cn('relative overflow-x-clip', tight ? 'py-14 md:py-20' : 'py-20 md:py-28 lg:py-36', className)}
      {...rest}
    />
  );
}

type HeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: 'left' | 'center';
  as?: 'h1' | 'h2';
  className?: string;
};

/** Mono eyebrow, large title, optional lead paragraph. */
export function SectionHeading({ eyebrow, title, lead, align = 'center', as: Tag = 'h2', className }: HeadingProps) {
  return (
    <div className={cn('max-w-2xl', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
      <Tag className={Tag === 'h1' ? 'text-h1' : 'text-h2'}>{title}</Tag>
      {lead && <p className="mt-5 text-lead text-fg-muted">{lead}</p>}
    </div>
  );
}

/** A phrase painted with the brand gradient. */
export function GradientText({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn('text-gradient', className)}>{children}</span>;
}
