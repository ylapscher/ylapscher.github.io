import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import BookReviewLink from '../../../components/BookReviewLink';
import CaseStudies from '../../../components/CaseStudies';
import {
  DataNeededSection,
  FaqSection,
  StartSection,
} from '../../../components/CostReductionSections';
import JsonLd from '../../../components/JsonLd';
import PageHeader from '../../../components/PageHeader';
import { getIndustry, industries } from '../../../data/industries-data';
import { SITE_NAME, SITE_URL } from '../../../lib/site';
import { breadcrumbList, costReductionService } from '../../../lib/structured-data';

type Props = { params: Promise<{ industry: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return industries.map(({ slug }) => ({ industry: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const industry = getIndustry((await params).industry);
  if (!industry) return {};
  const path = `/services/cost-reduction/${industry.slug}`;
  return {
    title: industry.metaTitle,
    description: industry.metaDescription,
    alternates: { canonical: path, types: { 'text/markdown': `${path}.md` } },
  };
}

export default async function IndustryPage({ params }: Props) {
  const industry = getIndustry((await params).industry);
  if (!industry) notFound();
  const path = `/services/cost-reduction/${industry.slug}`;

  return (
    <main className="container mx-auto px-4 sm:px-6 py-12 max-w-4xl">
      <JsonLd
        data={costReductionService({
          name: industry.title,
          description: industry.metaDescription,
          path,
          audience: `CEOs and CFOs of $10M–$100M ${industry.slug === '3pl' ? '3PLs' : industry.name.toLowerCase()}`,
        })}
      />
      <JsonLd
        data={breadcrumbList([
          { name: SITE_NAME, url: SITE_URL },
          { name: 'Services', url: `${SITE_URL}/services` },
          { name: 'Cost reduction', url: `${SITE_URL}/services/cost-reduction` },
          { name: industry.name, url: `${SITE_URL}${path}` },
        ])}
      />

      <div className="mb-20">
        <PageHeader eyebrow={`§ Cost reduction / ${industry.name}`} title={industry.title}>
          {industry.lead}
        </PageHeader>
        <div className="-mt-4">
          <BookReviewLink />
        </div>
      </div>

      <section className="mb-20">
        <PageHeader as="h2" eyebrow="§ Who it’s for" title={industry.whoTitle}>
          {industry.who}
        </PageHeader>
      </section>

      <section className="mb-20">
        <PageHeader as="h2" eyebrow="§ What I review" title="Where I look first" />
        <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-10 border-t border-rule">
          {industry.review.map((item) => (
            <div key={item.name} className="py-5 border-b border-rule">
              <dt className="text-lg font-bold text-ink">{item.name}</dt>
              <dd className="mt-1 text-muted leading-relaxed">{item.detail}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="results" className="mb-20 scroll-mt-24">
        <PageHeader as="h2" eyebrow="§ Results" title="What reviews have found" />
        <CaseStudies industry={industry.slug} />
      </section>

      <DataNeededSection />
      <FaqSection ids={industry.faqIds} />
      <StartSection current={path} />
    </main>
  );
}
