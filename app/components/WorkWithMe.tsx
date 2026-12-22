import Link from 'next/link';
import PageHeader from './PageHeader';
import { CostReductionLinks } from './CostReductionSections';
import ServiceGlyph from './ServiceGlyph';
import { services } from '../data/services-data';
import { monoStyles } from '../lib/typography';

/** Four equal ways to work together, linking out to each detail page. */
export default function WorkWithMe() {
  return (
    <section id="work-with-me" className="scroll-mt-24">
      <PageHeader as="h2" eyebrow="§ Ways to work with me" title="Four ways I can help">
        Cost reduction is my day job. I also take a small number of product, web,
        and mentoring engagements.
      </PageHeader>
      <ul className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-rule-hi">
        {services.map((service, i) => (
          <li key={service.slug} className="border-b border-r border-rule-hi">
            <Link
              href={service.link.href}
              className="group flex h-full flex-col p-6 sm:p-7 transition-colors hover:bg-ink/[0.025]
                         focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-signal"
            >
              <div className="flex items-center justify-between mb-5">
                <ServiceGlyph icon={service.icon} />
                <span className={`${monoStyles.data} text-[11px] text-muted`}>
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="text-xl font-bold text-ink leading-snug group-hover:text-signal transition-colors">
                {service.title}
              </h3>
              <p className="mt-2 text-muted leading-relaxed">{service.audience}</p>
              <p className="mt-2 flex-1 text-ink leading-relaxed">{service.outcome}</p>
              <span className="mt-5 text-sm font-semibold text-signal">
                {service.link.label} <span aria-hidden="true">&rarr;</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <nav aria-label="Cost reduction by industry" className="mt-8">
        <p className={`${monoStyles.eyebrow} mb-1`}>Cost reduction for</p>
        <CostReductionLinks />
      </nav>
    </section>
  );
}
