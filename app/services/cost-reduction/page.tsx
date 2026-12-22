import type { Metadata } from 'next';
import Link from 'next/link';
import PageHeader from '../../components/PageHeader';
import BookReviewLink from '../../components/BookReviewLink';
import CaseStudies from '../../components/CaseStudies';
import {
  CostReductionLinks,
  DataNeededSection,
  FaqSection,
  StartSection,
} from '../../components/CostReductionSections';
import JsonLd from '../../components/JsonLd';
import { costReductionSteps, spendCategories } from '../../data/services-data';
import { SITE_NAME, SITE_URL } from '../../lib/site';
import { breadcrumbList, costReductionService } from '../../lib/structured-data';
import { monoStyles } from '../../lib/typography';

const PATH = '/services/cost-reduction';

export const metadata: Metadata = {
  title: 'Cost reduction',
  description:
    'Indirect spend reduction for $10M–$100M manufacturers, hospitality groups, and 3PLs through Expense Reduction Coaching: telecom, merchant processing, payroll, insurance, utilities, and supplies. No savings, no fee.',
  alternates: {
    canonical: '/services/cost-reduction',
    types: { 'text/markdown': '/services/cost-reduction.md' },
  },
};

export default function CostReduction() {
  return (
    <main className="container mx-auto px-4 sm:px-6 py-12 max-w-4xl">
      <JsonLd
        data={costReductionService({
          name: 'Contingency cost reduction',
          description: 'Indirect spend review and negotiation for $10M–$100M companies. No savings, no fee.',
          path: PATH,
        })}
      />
      <JsonLd
        data={breadcrumbList([
          { name: SITE_NAME, url: SITE_URL },
          { name: 'Services', url: `${SITE_URL}/services` },
          { name: 'Cost reduction', url: `${SITE_URL}${PATH}` },
        ])}
      />
      <div className="mb-14">
        <PageHeader eyebrow="§ Services / Cost reduction" title={<>Most companies overpay on bills nobody reviews. <span className="text-signal">That&rsquo;s where I come in.</span></>}>
          Through Expense Reduction Coaching, I help CEOs and CFOs of $10M–$100M
          manufacturers, hospitality groups, and 3PLs cut indirect spend. No savings,
          no fee.
        </PageHeader>
        <div className="-mt-4 flex flex-wrap items-center gap-x-6 gap-y-4">
          <BookReviewLink />
          <Link href="/services" className="text-sm font-semibold text-ink border-b border-rule-hi pb-0.5 hover:border-signal hover:text-signal transition-colors">
            All services &rarr;
          </Link>
        </div>
        <nav aria-label="Cost reduction by industry" className="mt-8">
          <CostReductionLinks />
        </nav>
      </div>

      <section aria-labelledby="categories" className="mb-20">
        <PageHeader as="h2" eyebrow="§ What I review" title={<span id="categories">Six categories of indirect spend</span>} />
        <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 border-t border-l border-rule-hi">
          {spendCategories.map((c, i) => (
            <li key={c.name} className="p-6 border-b border-r border-rule-hi">
              <span className={`${monoStyles.data} text-[11px] text-muted`}>{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-3 text-lg font-bold text-ink">{c.name}</h3>
              <p className="mt-1 text-muted leading-relaxed">{c.detail}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="how-it-works" aria-labelledby="how" className="mb-20 scroll-mt-24">
        <PageHeader as="h2" eyebrow="§ How it works" title={<span id="how">Three steps, no upfront cost</span>} />
        <ol className="border-t border-rule">
          {costReductionSteps.map((step, i) => (
            <li
              key={step.title}
              className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_10rem] gap-3 md:gap-8 py-7 border-b border-rule"
            >
              <div className="flex items-baseline gap-3">
                <span className={`${monoStyles.data} text-xs text-signal`}>{String(i + 1).padStart(2, '0')}</span>
                <h3 className="text-3xl sm:text-4xl font-bold tracking-claim text-ink">{step.title}</h3>
              </div>
              <p className="text-ink leading-relaxed md:pt-2">{step.body}</p>
              <p className={`${monoStyles.label} text-signal md:pt-3`}>{step.when}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="results" className="mb-20 scroll-mt-24">
        <PageHeader as="h2" eyebrow="§ Results" title="What reviews have found">
          Published results from Expense Reduction Coaching clients in manufacturing,
          hospitality, and logistics.
        </PageHeader>
        <CaseStudies />
      </section>

      <DataNeededSection />

      <FaqSection ids={['fee', 'time', 'vendors', 'fit']} />

      <StartSection current={PATH} />
    </main>
  );
}
