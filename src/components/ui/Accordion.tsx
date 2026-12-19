import { useId, useState, type ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { Icon } from './Icon';

export type AccordionItem = { q: string; a: ReactNode };

/** Single-open disclosure list. Height animates with the grid-rows 0fr to 1fr technique. */
export function Accordion({ items, className }: { items: AccordionItem[]; className?: string }) {
  const [open, setOpen] = useState<number | null>(0);
  const uid = useId();
  return (
    <div className={cn('divide-y divide-white/[0.07] rounded-xl bg-ink-800/60 shadow-card', className)}>
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q}>
            <h3>
              <button
                type="button"
                id={`${uid}-b-${i}`}
                aria-expanded={isOpen}
                aria-controls={`${uid}-p-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-6 rounded-xl px-5 py-5 text-left text-[15px] font-medium text-fg transition-colors hover:text-violet-200 md:px-6 md:text-base"
              >
                {item.q}
                <span
                  className={cn(
                    'grid size-7 shrink-0 place-items-center rounded-full bg-white/[0.06] text-fg-muted transition-transform duration-300 ease-expo',
                    isOpen && 'rotate-45 bg-violet-500/20 text-violet-200',
                  )}
                >
                  <Icon name="plus" size={14} />
                </span>
              </button>
            </h3>
            <div
              id={`${uid}-p-${i}`}
              role="region"
              aria-labelledby={`${uid}-b-${i}`}
              className={cn('grid transition-[grid-template-rows] duration-300 ease-expo', isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}
            >
              <div className="overflow-hidden" inert={!isOpen}>
                <div className="px-5 pb-6 pr-12 text-[15px] leading-relaxed text-fg-muted md:px-6 md:pr-16">{item.a}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
