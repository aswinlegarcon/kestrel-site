import { Fragment, useState } from 'react';
import { CtaBand } from '../components/sections/CtaBand';
import { PageHero } from '../components/sections/PageHero';
import { PlanCard } from '../components/sections/PlanCard';
import { Accordion } from '../components/ui/Accordion';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Icon } from '../components/ui/Icon';
import { Container, GradientText, Section, SectionHeading } from '../components/ui/Layout';
import { Reveal } from '../components/ui/Motion';
import { Tabs } from '../components/ui/Tabs';
import { COMPARE, PLANS, PRICING_FAQ, type Cell } from '../data/pricing';
import { cn } from '../lib/cn';
import { useSeo } from '../lib/seo';

type Billing = 'monthly' | 'yearly';

const ENTERPRISE = [
  'Self-hosted sync and extension registry',
  'Custom data residency',
  'SCIM provisioning and device posture checks',
  'Security review and procurement paperwork',
  'A named engineer for rollout',
  'Volume pricing from 200 seats',
];

function CellValue({ value, featured }: { value: Cell; featured?: boolean }) {
  if (value === true)
    return (
      <span
        className={cn(
          'mx-auto grid size-5 place-items-center rounded-full',
          featured ? 'bg-violet-500/30 text-violet-200' : 'bg-white/[0.08] text-fg',
        )}
      >
        <Icon name="check" size={12} strokeWidth={2.6} />
        <span className="sr-only">Included</span>
      </span>
    );
  if (value === false)
    return (
      <span className="text-fg-faint">
        <Icon name="minus" size={14} className="mx-auto" />
        <span className="sr-only">Not included</span>
      </span>
    );
  return <span className="text-[13px] text-fg">{value}</span>;
}

export default function Pricing() {
  useSeo({
    title: 'Pricing',
    description:
      'Kestrel is free for personal use, forever. Pro adds AI, sync and an unlimited clipboard for $8 a month. Team adds shared commands, SSO and admin controls.',
    path: '/pricing',
  });
  const [billing, setBilling] = useState<Billing>('yearly');
  const yearly = billing === 'yearly';

  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title={
          <>
            Free to fly. <GradientText>Fair when you grow.</GradientText>
          </>
        }
        lead="The whole launcher is free for personal use, with no time limit and no account. Pay only for AI, sync and team features."
      >
        <Tabs
          label="Billing period"
          value={billing}
          onChange={setBilling}
          items={[
            { id: 'monthly', label: 'Monthly' },
            {
              id: 'yearly',
              label: (
                <>
                  Yearly
                  <span className="rounded-full bg-cyan-400/15 px-1.5 py-0.5 font-mono text-[10px] text-cyan-300 ring-1 ring-inset ring-cyan-400/30">
                    -20%
                  </span>
                </>
              ),
            },
          ]}
        />
      </PageHero>

      <Section tight className="!pt-4">
        <Container>
          <div className="grid items-stretch gap-5 lg:grid-cols-3">
            {PLANS.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.07}>
                <PlanCard plan={p} yearly={yearly} as="h2" />
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-8">
            <Card tone="cyan" innerClassName="grid gap-8 p-7 md:p-10 lg:grid-cols-[1fr_1.4fr_auto] lg:items-center">
              <div>
                <p className="eyebrow mb-3 text-cyan-300">Enterprise</p>
                <h2 className="text-h3">For organisations with their own rules</h2>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                  Everything in Team, deployed the way your security team wants it.
                </p>
              </div>
              <ul className="grid gap-x-8 gap-y-2.5 text-sm text-fg-muted sm:grid-cols-2">
                {ENTERPRISE.map((e) => (
                  <li key={e} className="flex gap-2.5">
                    <Icon name="check" size={15} className="mt-0.5 shrink-0 text-cyan-300" />
                    {e}
                  </li>
                ))}
              </ul>
              <Button to="/about#contact" variant="secondary" size="lg" icon="mail">
                Talk to us
              </Button>
            </Card>
          </Reveal>
        </Container>
      </Section>

      <Section id="compare" className="scroll-mt-16">
        <Container>
          <Reveal>
            <SectionHeading eyebrow="Compare" title="Every feature, side by side" />
          </Reveal>
          <Reveal delay={0.1} className="mt-12">
            <p className="mb-3 flex items-center gap-2 font-mono text-[11px] text-fg-subtle md:hidden">
              <Icon name="swap" size={12} /> Swipe sideways to see every column
            </p>
            <div className="-mx-5 overflow-x-auto px-5 md:mx-0 md:px-0">
              <table className="w-full min-w-[640px] border-separate border-spacing-0 text-sm">
                <caption className="sr-only">Feature comparison across the Free, Pro and Team plans</caption>
                <thead>
                  <tr>
                    <th
                      scope="col"
                      className="w-[40%] pb-5 text-left font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-fg-subtle"
                    >
                      Feature
                    </th>
                    {PLANS.map((p) => (
                      <th
                        key={p.id}
                        scope="col"
                        className={cn(
                          'w-[20%] rounded-t-xl px-3 pb-5 pt-5 text-center',
                          p.featured && 'bg-violet-500/[0.07] shadow-[inset_0_1px_0_rgba(152,129,255,0.5)]',
                        )}
                      >
                        <span className="block text-base font-semibold text-fg">{p.name}</span>
                        <span className="mt-1 block font-mono text-xs font-normal text-fg-subtle">
                          ${yearly ? p.yearly : p.monthly}
                          {p.monthly > 0 && ' /mo'}
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {COMPARE.map((group) => (
                    <Fragment key={group.title}>
                      <tr>
                        <th scope="colgroup" colSpan={4} className="border-t border-white/[0.12] pb-3 pt-8 text-left">
                          <span className="eyebrow">{group.title}</span>
                        </th>
                      </tr>
                      {group.rows.map((row) => (
                        <tr key={row.label} className="group transition-colors hover:bg-white/[0.025]">
                          <th
                            scope="row"
                            className="border-t border-white/[0.06] py-3.5 pr-4 text-left font-normal text-fg-muted group-hover:text-fg"
                          >
                            {row.label}
                          </th>
                          {row.values.map((v, i) => (
                            <td
                              key={i}
                              className={cn(
                                'border-t border-white/[0.06] px-3 py-3.5 text-center',
                                PLANS[i].featured && 'bg-violet-500/[0.07]',
                              )}
                            >
                              <CellValue value={v} featured={PLANS[i].featured} />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </Fragment>
                  ))}
                  <tr>
                    <td className="border-t border-white/[0.12] pt-6" />
                    {PLANS.map((p) => (
                      <td
                        key={p.id}
                        className={cn(
                          'rounded-b-xl border-t border-white/[0.12] px-3 pb-6 pt-6 text-center',
                          p.featured && 'bg-violet-500/[0.07]',
                        )}
                      >
                        <Button to={p.cta.to} size="sm" variant={p.featured ? 'primary' : 'secondary'}>
                          {p.id === 'free' ? 'Download' : `Choose ${p.name}`}
                        </Button>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </Reveal>
        </Container>
      </Section>

      <Section id="faq" className="scroll-mt-16 !pt-0">
        <Container size="narrow">
          <Reveal>
            <SectionHeading eyebrow="FAQ" title="Questions people ask before paying" />
          </Reveal>
          <Reveal delay={0.1} className="mt-12">
            <Accordion items={PRICING_FAQ} />
          </Reveal>
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
