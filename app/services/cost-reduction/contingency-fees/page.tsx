import type { Metadata } from 'next';
import { FaqSection, StartSection } from '../../../components/CostReductionSections';
import JsonLd from '../../../components/JsonLd';
import PageHeader from '../../../components/PageHeader';
import { contingencyFees } from '../../../data/industries-data';
import { SITE_NAME, SITE_URL } from '../../../lib/site';
import { breadcrumbList } from '../../../lib/structured-data';
import { monoStyles } from '../../../lib/typography';

export const metadata: Metadata = {
  title: contingencyFees.metaTitle,
  description: contingencyFees.metaDescription,
  alternates: {
    canonical: contingencyFees.path,
    types: { 'text/markdown': `${contingencyFees.path}.md` },
  },
};

export default function ContingencyFees() {
  return (
    <main className="container mx-auto px-4 sm:px-6 py-12 max-w-4xl">
      <JsonLd
        data={breadcrumbList([
          { name: SITE_NAME, url: SITE_URL },
          { name: 'Services', url: `${SITE_URL}/services` },
          { name: 'Cost reduction', url: `${SITE_URL}/services/cost-reduction` },
          { name: contingencyFees.name, url: `${SITE_URL}${contingencyFees.path}` },
        ])}
      />

      <PageHeader eyebrow="§ Cost reduction / Fees" title={contingencyFees.title}>
        {contingencyFees.lead}
      </PageHeader>

      <section className="mb-20">
        <h2 className="sr-only">How the fee works</h2>
        <ol className="border-t border-rule">
          {contingencyFees.steps.map((step, i) => (
            <li
              key={step.title}
              className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] gap-2 md:gap-10 py-6 border-b border-rule"
            >
              <div className="flex items-baseline gap-3">
                <span className={`${monoStyles.data} text-xs text-signal`}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="text-xl font-bold text-ink">{step.title}</h3>
              </div>
              <p className="text-muted leading-relaxed">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mb-20">
        <PageHeader as="h2" eyebrow="§ The share" title={contingencyFees.shareTitle}>
          {contingencyFees.share}
        </PageHeader>
        <h3 className="text-xl font-bold text-ink">What to ask any contingency consultant</h3>
        <ul className="mt-4 list-disc pl-5 space-y-2 text-muted leading-relaxed">
          {contingencyFees.questions.map((question) => (
            <li key={question}>{question}</li>
          ))}
        </ul>
      </section>

      <FaqSection ids={contingencyFees.faqIds} />
      <StartSection current={contingencyFees.path} />
    </main>
  );
}
