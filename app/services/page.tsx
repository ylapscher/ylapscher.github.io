import type { Metadata } from 'next';
import Link from 'next/link';
import Calendar from '../components/Calendar';
import ServiceGlyph from '../components/ServiceGlyph';
import { services } from '../data/services-data';
import { BOOKING_URL } from '../lib/site';
import PageHeader from '../components/PageHeader';
import { monoStyles } from '../lib/typography';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Operational cost reduction for $10M–$100M companies (no savings, no fee), fractional product leadership, freelance websites, and PM mentoring. Book 15 minutes with Joe Lapscher.',
  alternates: {
    canonical: '/services',
    types: { 'text/markdown': '/services.md' },
  },
};

export default function Services() {
  return (
    <main className="container mx-auto px-4 sm:px-6 py-12 max-w-4xl">
      <PageHeader eyebrow="§ Services" title="Four ways to work together">
        Partner at Expense Reduction Coaching by day. I also take a small number of
        product, web, and mentoring engagements.
      </PageHeader>

      <section>
        <h2 className="sr-only">Offerings</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-rule-hi mb-16">
          {services.map((service, i) => (
            <div
              key={service.slug}
              className="p-6 sm:p-7 border-b border-r border-rule-hi flex flex-col transition-colors hover:bg-ink/[0.025]"
            >
              <div className="flex items-center justify-between mb-5">
                <ServiceGlyph icon={service.icon} />
                <span className={`${monoStyles.data} text-[11px] text-muted`}>
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold mb-2 text-ink leading-snug">{service.title}</h3>
                <p className="text-ink leading-relaxed">{service.description}</p>
                <dl className="mt-4 space-y-2 text-sm leading-relaxed">
                  <div>
                    <dt className={`${monoStyles.eyebrow} mb-0.5`}>For</dt>
                    <dd className="text-muted">{service.audience}</dd>
                  </div>
                  <div>
                    <dt className={`${monoStyles.eyebrow} mb-0.5`}>Format</dt>
                    <dd className="text-muted">{service.format}</dd>
                  </div>
                </dl>
              </div>
              <Link
                href={service.link.href}
                className="mt-6 self-start text-sm font-semibold text-signal border-b border-signal/40 pb-0.5 hover:brightness-110 transition"
              >
                {service.link.label} &rarr;
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section id="book" className="scroll-mt-20 border-t border-rule pt-14">
        <PageHeader as="h2" eyebrow="§ Book" title="Book a 15-minute intro">
          Pick a time below, or{' '}
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-signal underline underline-offset-4 hover:brightness-110"
          >
            open the booking page &#8599;
          </a>{' '}
          if the calendar doesn&rsquo;t load.
        </PageHeader>
        <Calendar />
      </section>
    </main>
  );
}
