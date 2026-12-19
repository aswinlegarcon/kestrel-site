import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';

type Props = {
  children: ReactNode;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** Lit state: violet ring and glow. */
  glow?: boolean | 'cyan';
  /** Wider key such as space or enter. */
  wide?: boolean;
  className?: string;
};

const sizes = {
  xs: 'h-5 min-w-5 rounded-[5px] px-1 text-[10px]',
  sm: 'h-6 min-w-6 rounded-sm px-1.5 text-[11px]',
  md: 'h-9 min-w-9 rounded-md px-2.5 text-[13px]',
  lg: 'h-14 min-w-14 rounded-lg px-4 text-base',
  xl: 'h-20 min-w-20 rounded-xl px-5 text-xl',
};

/** A physical-feeling keycap. Presses down on hover/active. */
export function Kbd({ children, size = 'sm', glow, wide, className }: Props) {
  const flat = size === 'xs' || size === 'sm';
  // Symbol legends (command, option, arrows) are tiny in the mono face, so set them in the sans.
  const symbol = typeof children === 'string' && /^[^\w\s]$/u.test(children);
  return (
    <kbd
      className={cn(
        'inline-flex select-none items-center justify-center font-mono font-medium leading-none text-fg-muted',
        'bg-gradient-to-b from-ink-600 to-ink-700 transition-[transform,box-shadow,color] duration-150',
        flat
          ? 'shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_0_0_1px_rgba(0,0,0,0.7),0_1px_0_1px_rgba(0,0,0,0.6)]'
          : 'shadow-key hover:translate-y-0.5 hover:shadow-key-pressed',
        glow === true &&
          'text-white ring-1 ring-violet-400/70 [box-shadow:inset_0_1px_0_rgba(255,255,255,0.2),0_0_0_1px_rgba(124,92,255,0.6),0_3px_0_#050508,0_0_28px_-2px_rgba(124,92,255,0.75)]',
        glow === 'cyan' &&
          'text-white ring-1 ring-cyan-400/70 [box-shadow:inset_0_1px_0_rgba(255,255,255,0.2),0_0_0_1px_rgba(46,230,214,0.5),0_3px_0_#050508,0_0_28px_-2px_rgba(46,230,214,0.6)]',
        sizes[size],
        symbol && (flat ? 'font-sans' : 'font-sans text-[1.25em]'),
        wide && 'px-6',
        className,
      )}
    >
      {children}
    </kbd>
  );
}

/** A chord such as Ctrl + Space rendered as keycaps. */
export function KeyChord({ keys, size = 'sm', className }: { keys: string[]; size?: Props['size']; className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-1', className)}>
      {keys.map((k) => (
        <Kbd key={k} size={size}>
          {k}
        </Kbd>
      ))}
    </span>
  );
}
