import { useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { cn } from '../../lib/cn';

export type TabItem<T extends string = string> = { id: T; label: ReactNode };

type Props<T extends string> = {
  items: TabItem<T>[];
  value: T;
  onChange: (id: T) => void;
  label: string;
  size?: 'sm' | 'md';
  className?: string;
};

/**
 * Segmented control with a pill that slides under the active item. The pill position is
 * measured from the DOM, so it works with labels of any width and wraps cleanly.
 */
export function Tabs<T extends string>({ items, value, onChange, label, size = 'md', className }: Props<T>) {
  const listRef = useRef<HTMLDivElement>(null);
  const [pill, setPill] = useState({ left: 0, top: 0, width: 0, height: 0, ready: false });

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () => {
      const el = list.querySelector<HTMLElement>('[aria-selected="true"]');
      if (el) setPill({ left: el.offsetLeft, top: el.offsetTop, width: el.offsetWidth, height: el.offsetHeight, ready: true });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(list);
    return () => ro.disconnect();
  }, [value, items.length]);

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const i = items.findIndex((t) => t.id === value);
    if (e.key === 'ArrowRight') onChange(items[(i + 1) % items.length].id);
    else if (e.key === 'ArrowLeft') onChange(items[(i - 1 + items.length) % items.length].id);
    else return;
    e.preventDefault();
    requestAnimationFrame(() => listRef.current?.querySelector<HTMLElement>('[aria-selected="true"]')?.focus());
  }

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-label={label}
      onKeyDown={onKeyDown}
      className={cn(
        'relative inline-flex max-w-full flex-wrap gap-1 rounded-lg bg-white/[0.04] p-1 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.07)]',
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          'absolute rounded-md bg-white/[0.1] shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_1px_2px_rgba(0,0,0,0.4)]',
          pill.ready ? 'transition-all duration-300 ease-expo' : 'opacity-0',
        )}
        style={{ left: pill.left, top: pill.top, width: pill.width, height: pill.height }}
      />
      {items.map((t) => {
        const active = t.id === value;
        return (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={active}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(t.id)}
            className={cn(
              'relative z-10 inline-flex items-center gap-2 whitespace-nowrap rounded-md font-medium transition-colors duration-150',
              size === 'sm' ? 'h-7 px-2.5 text-[13px]' : 'h-9 px-3.5 text-sm',
              active ? 'text-fg' : 'text-fg-subtle hover:text-fg-muted',
            )}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );
}
