import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';

export type Tone = 'neutral' | 'violet' | 'cyan' | 'lime' | 'amber' | 'rose';

const tones: Record<Tone, string> = {
  neutral: 'bg-white/[0.06] text-fg-muted ring-white/10',
  violet: 'bg-violet-500/[0.14] text-violet-200 ring-violet-400/30',
  cyan: 'bg-cyan-400/[0.12] text-cyan-300 ring-cyan-400/30',
  lime: 'bg-lime/[0.12] text-lime ring-lime/30',
  amber: 'bg-amber/[0.12] text-amber ring-amber/30',
  rose: 'bg-rose/[0.12] text-rose ring-rose/30',
};

type Props = { children: ReactNode; tone?: Tone; dot?: boolean; className?: string };

/** Small status pill. */
export function Badge({ children, tone = 'neutral', dot, className }: Props) {
  return (
    <span
      className={cn(
        'inline-flex h-6 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.08em] ring-1 ring-inset',
        tones[tone],
        className,
      )}
    >
      {dot && <span className="size-1.5 rounded-full bg-current shadow-[0_0_8px_currentColor]" />}
      {children}
    </span>
  );
}
