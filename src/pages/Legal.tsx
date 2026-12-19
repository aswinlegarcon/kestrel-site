import { Aurora } from '../components/sections/PageHero';
import { Icon } from '../components/ui/Icon';
import { Container } from '../components/ui/Layout';
import { Reveal } from '../components/ui/Motion';
import { useSeo } from '../lib/seo';
import { Link } from 'react-router-dom';

type Section = { id: string; title: string; body: (string | string[])[] };
type Doc = { title: string; updated: string; summary: string; description: string; sections: Section[] };

const DOCS: Record<'privacy' | 'terms', Doc> = {
  privacy: {
    title: 'Privacy policy',
    updated: 'December 1, 2026',
    summary:
      'The short version: Kestrel keeps your data on your machine. We collect as little as we can, we do not sell any of it, and we never see what you type into the bar.',
    description: 'How Kestrel handles your data: what stays on your machine, the little we collect, and the choices you have.',
    sections: [
      {
        id: 'what-stays-local',
        title: 'What stays on your machine',
        body: [
          'The search index, your clipboard timeline, snippets, quicklinks, usage history and extension data are stored in a local database on your device. They are not transmitted to Kestrel Labs.',
          'Queries typed into the bar are processed locally. We do not log, transmit or analyse them.',
        ],
      },
      {
        id: 'what-we-collect',
        title: 'What we collect',
        body: [
          'When you use Kestrel without an account, we receive only what is needed to deliver updates:',
          [
            'Your app version, operating system and processor architecture, sent when checking for updates.',
            'Anonymous crash reports, if you choose to send them. Reports are reviewed for personal data before being stored.',
          ],
          'If you create an account for Pro or Team, we also store your email address, your plan, and billing records handled by our payment processor. We never store full card numbers.',
        ],
      },
      {
        id: 'sync',
        title: 'Sync',
        body: [
          'Sync is off by default. When you turn it on, the data you choose to sync is encrypted on your device with a key derived from a passphrase that we do not hold. We store only ciphertext and cannot read it.',
        ],
      },
      {
        id: 'ai',
        title: 'Kestrel AI',
        body: [
          'In private mode, requests are handled by a model running on your device and nothing is sent over the network.',
          'When you use a cloud model, the request and the context you attached are sent to our inference service, used to produce the response, and deleted within 30 days. They are not used to train any model. If you supply your own provider key, the request goes directly to that provider under their terms.',
        ],
      },
      {
        id: 'extensions',
        title: 'Extensions',
        body: [
          "Extensions are written by third parties and run in a sandbox with the permissions they declare. An extension that talks to an external service is subject to that service's privacy policy. Each extension page lists its permissions and source code.",
        ],
      },
      {
        id: 'your-choices',
        title: 'Your choices',
        body: [
          [
            'Export everything we hold about your account at any time from Settings.',
            'Delete your account, which removes synced ciphertext and account records within 30 days.',
            'Turn off update checks and crash reports entirely.',
          ],
        ],
      },
      { id: 'contact', title: 'Contact', body: ['Questions about this policy can be sent to privacy@kestrel.example.'] },
    ],
  },
  terms: {
    title: 'Terms of service',
    updated: 'December 1, 2026',
    summary: 'The short version: use Kestrel for anything lawful, do not resell it or attack it, and you own everything you make with it.',
    description: 'The terms that apply when you use Kestrel: your licence, acceptable use, subscriptions, and our responsibilities.',
    sections: [
      {
        id: 'agreement',
        title: 'The agreement',
        body: [
          'These terms are an agreement between you and Kestrel Labs. By installing or using Kestrel you accept them. If you are using Kestrel on behalf of an organisation, you confirm that you may accept them for that organisation.',
        ],
      },
      {
        id: 'licence',
        title: 'Your licence',
        body: [
          'We grant you a personal, non-exclusive, non-transferable licence to install and use Kestrel on devices you own or control. The Free plan may be used for personal and commercial work by individuals. Teams of more than five people sharing commands need a Team plan.',
        ],
      },
      {
        id: 'your-content',
        title: 'Your content',
        body: [
          'You own the commands, snippets, scripts and extensions you create. Publishing an extension to the Aviary grants us the right to distribute it under the open-source licence you chose.',
        ],
      },
      {
        id: 'acceptable-use',
        title: 'Acceptable use',
        body: [
          'You agree not to:',
          [
            'Use Kestrel to break the law or to harm other people.',
            'Reverse engineer the sync or licensing services, or attempt to disrupt them.',
            'Publish extensions that collect data their description does not disclose.',
            'Resell or sublicense Kestrel without a written agreement.',
          ],
        ],
      },
      {
        id: 'subscriptions',
        title: 'Subscriptions and refunds',
        body: [
          'Paid plans renew automatically until cancelled. You can cancel at any time and keep access until the end of the period you paid for. If you are unhappy within 30 days of a first purchase, write to us and we will refund it in full.',
        ],
      },
      {
        id: 'changes',
        title: 'Changes to the service',
        body: [
          'We may add, change or remove features. We will give at least 60 days of notice before removing a feature that a paid plan depends on, and before any change that reduces what the Free plan includes.',
        ],
      },
      {
        id: 'liability',
        title: 'Warranty and liability',
        body: [
          'Kestrel is provided as is. To the extent the law allows, our total liability for any claim is limited to the amount you paid us in the twelve months before the claim arose.',
        ],
      },
      { id: 'contact', title: 'Contact', body: ['Questions about these terms can be sent to legal@kestrel.example.'] },
    ],
  },
};

export default function Legal({ doc }: { doc: 'privacy' | 'terms' }) {
  const d = DOCS[doc];
  useSeo({ title: d.title, description: d.description, path: `/legal/${doc}` });

  return (
    <section className="relative isolate pb-24 pt-16 md:pt-24">
      <Aurora className="h-[420px]" />
      <Container className="grid gap-12 lg:grid-cols-[220px_minmax(0,720px)] lg:justify-center lg:gap-16">
        <aside className="hidden lg:block">
          <nav aria-label="On this page" className="sticky top-24">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-subtle">On this page</p>
            <ul className="mt-4 space-y-2.5 border-l border-white/[0.08]">
              {d.sections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="-ml-px block rounded-sm border-l border-transparent pl-4 text-sm text-fg-subtle transition-colors hover:border-violet-400 hover:text-fg"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-8 border-t border-white/[0.08] pt-6 text-sm">
              <Link
                to={doc === 'privacy' ? '/legal/terms' : '/legal/privacy'}
                className="inline-flex items-center gap-1.5 rounded-sm text-violet-300 transition-colors hover:text-fg"
              >
                {doc === 'privacy' ? 'Terms of service' : 'Privacy policy'} <Icon name="arrowRight" size={13} />
              </Link>
            </div>
          </nav>
        </aside>

        <Reveal>
          <p className="eyebrow mb-5">Legal</p>
          <h1 className="text-h1">{d.title}</h1>
          <p className="mt-4 font-mono text-xs text-fg-subtle">Last updated {d.updated}</p>

          <p className="mt-8 flex gap-3 rounded-lg bg-amber/[0.08] px-4 py-3.5 text-sm leading-relaxed text-amber shadow-[inset_0_0_0_1px_rgba(255,184,77,0.22)]">
            <Icon name="info" size={16} className="mt-0.5 shrink-0" />
            Kestrel is a fictional product. This page is sample text written for a design study. It is not a real legal document and creates
            no obligations.
          </p>

          <p className="mt-8 border-l-2 border-violet-500 pl-5 text-xl leading-snug text-fg">{d.summary}</p>

          <div className="prose-kestrel mt-4">
            {d.sections.map((s, n) => (
              <section key={s.id} aria-labelledby={s.id}>
                <h2 id={s.id}>
                  <span className="mr-3 font-mono text-sm font-normal text-violet-300">{String(n + 1).padStart(2, '0')}</span>
                  {s.title}
                </h2>
                {s.body.map((b, i) =>
                  Array.isArray(b) ? (
                    <ul key={i} className="mt-5">
                      {b.map((li) => (
                        <li key={li}>{li}</li>
                      ))}
                    </ul>
                  ) : (
                    <p key={i} className="mt-5">
                      {b}
                    </p>
                  ),
                )}
              </section>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
