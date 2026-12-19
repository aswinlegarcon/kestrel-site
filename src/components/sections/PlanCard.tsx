import type { Plan } from '../../data/pricing';
import { cn } from '../../lib/cn';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Icon } from '../ui/Icon';

type Props = { plan: Plan; yearly?: boolean; compact?: boolean; /** Heading level, so the card fits the page outline. */ as?: 'h2' | 'h3' };

/** Plan card shared by the home page teaser and /pricing. */
export function PlanCard({ plan, yearly = true, compact, as: Heading = 'h3' }: Props) {
  const price = yearly ? plan.yearly : plan.monthly;
  const paid = plan.monthly > 0;
  const items = compact ? plan.highlights.slice(0, 4) : plan.highlights;
  return (
    <Card
      gradientBorder={plan.featured}
      tone={plan.featured ? 'violet' : 'cyan'}
      className={cn('h-full', plan.featured && 'bg-ink-700/90 lg:-my-3')}
      innerClassName={cn('flex h-full flex-col p-7', plan.featured && 'lg:py-10')}
    >
      {plan.featured && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-violet-300 to-transparent"
        />
      )}
      <div className="flex items-center justify-between">
        <Heading className="text-lg font-semibold text-fg">{plan.name}</Heading>
        {plan.featured && (
          <Badge tone="violet" dot>
            Most popular
          </Badge>
        )}
      </div>
      <p className="mt-2 text-sm text-fg-muted">{plan.blurb}</p>

      <p className="mt-7 flex items-baseline gap-2">
        <span className="text-5xl font-semibold tracking-tight text-fg tabular-nums">${price}</span>
        <span className="font-mono text-xs text-fg-subtle">{plan.unit}</span>
      </p>
      <p className="mt-2 h-5 font-mono text-xs text-fg-subtle">
        {paid
          ? yearly
            ? `billed yearly · $${plan.yearly * 12}${plan.id === 'team' ? ' per seat' : ''}`
            : 'billed monthly · cancel any time'
          : 'no card, no account'}
      </p>

      <Button to={plan.cta.to} variant={plan.featured ? 'primary' : 'secondary'} className="mt-7 w-full" size="lg">
        {plan.cta.label}
      </Button>

      <ul className="mt-8 space-y-3 text-sm text-fg-muted">
        {items.map((h) => (
          <li key={h} className="flex gap-3">
            <span
              className={cn(
                'mt-0.5 grid size-4 shrink-0 place-items-center rounded-full',
                plan.featured ? 'bg-violet-500/25 text-violet-200' : 'bg-white/[0.08] text-fg-muted',
              )}
            >
              <Icon name="check" size={10} strokeWidth={2.6} />
            </span>
            {h}
          </li>
        ))}
      </ul>
    </Card>
  );
}
