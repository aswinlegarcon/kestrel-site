import { formatInstalls, type Extension } from '../../data/extensions';
import { cn } from '../../lib/cn';
import { Card } from '../ui/Card';
import { Icon } from '../ui/Icon';

/** Gradient glyph tile that stands in for an extension's logo. */
export function ExtensionGlyph({ ext, size = 44 }: { ext: Pick<Extension, 'icon' | 'tint'>; size?: number }) {
  return (
    <span
      className="grid shrink-0 place-items-center rounded-[28%] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),inset_0_-1px_0_rgba(0,0,0,0.25),0_6px_16px_-6px_rgba(0,0,0,0.8)]"
      style={{ width: size, height: size, backgroundImage: `linear-gradient(145deg, ${ext.tint[0]}, ${ext.tint[1]})` }}
    >
      <Icon name={ext.icon} size={Math.round(size * 0.5)} strokeWidth={1.9} />
    </span>
  );
}

type CardProps = {
  ext: Extension;
  compact?: boolean;
  className?: string;
  /** Heading level, so the card fits the page outline. */ as?: 'h2' | 'h3';
};

export function ExtensionCard({ ext, compact, className, as: Heading = 'h3' }: CardProps) {
  return (
    <Card className={cn('h-full', className)} innerClassName="flex h-full flex-col p-5">
      <div className="flex items-center gap-3.5">
        <ExtensionGlyph ext={ext} />
        <div className="min-w-0 flex-1">
          <Heading className="flex items-center gap-1.5 text-[15px] font-semibold text-fg">
            <span className="truncate">{ext.name}</span>
            {ext.official && (
              <span title="Built by Kestrel" className="grid size-4 shrink-0 place-items-center rounded-full bg-violet-500 text-white">
                <Icon name="check" size={10} strokeWidth={3} />
                <span className="sr-only">Official</span>
              </span>
            )}
          </Heading>
          <p className="truncate font-mono text-[11px] text-fg-subtle">by {ext.author}</p>
        </div>
        {!compact && (
          <span className="shrink-0 rounded-full bg-white/[0.05] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-fg-subtle">
            {ext.category}
          </span>
        )}
      </div>
      <div className="mt-4 flex-1">
        <p className={cn('text-sm leading-relaxed text-fg-muted', compact && 'line-clamp-2')}>{ext.description}</p>
      </div>
      <div className="mt-4 flex items-center gap-4 border-t border-white/[0.06] pt-3.5 font-mono text-[11px] text-fg-subtle">
        <span className="flex items-center gap-1.5 whitespace-nowrap">
          <Icon name="download" size={12} />
          {formatInstalls(ext.installs)}
        </span>
        <span className="flex items-center gap-1.5 whitespace-nowrap">
          <Icon name="terminal" size={12} />
          {ext.commands} commands
        </span>
        <span className="ml-auto rounded-md bg-white/[0.06] px-2.5 py-1 font-sans text-xs font-medium text-fg-muted shadow-ring transition-colors group-hover/card:bg-violet-500/25 group-hover/card:text-violet-100">
          Install
        </span>
      </div>
    </Card>
  );
}
