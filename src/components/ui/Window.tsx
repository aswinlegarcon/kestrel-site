import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';

type Props = {
  children: ReactNode;
  title?: ReactNode;
  /** Right side of the title bar. */
  actions?: ReactNode;
  className?: string;
  bodyClassName?: string;
  /** Hide the title bar entirely (the launcher bar has none). */
  bare?: boolean;
};

/** Mock application window used by every product illustration. */
export function Window({ children, title, actions, className, bodyClassName, bare }: Props) {
  return (
    <div className={cn('relative overflow-hidden rounded-xl bg-ink-850/95 shadow-window backdrop-blur-xl', className)}>
      {!bare && (
        <div className="flex h-10 items-center gap-3 border-b border-white/[0.06] bg-white/[0.02] px-4">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-white/[0.14]" />
            <span className="size-2.5 rounded-full bg-white/[0.14]" />
            <span className="size-2.5 rounded-full bg-white/[0.14]" />
          </span>
          {title && <span className="truncate font-mono text-[11px] text-fg-subtle">{title}</span>}
          {actions && <span className="ml-auto flex items-center gap-2">{actions}</span>}
        </div>
      )}
      <div className={bodyClassName}>{children}</div>
    </div>
  );
}
