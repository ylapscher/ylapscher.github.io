import Link from 'next/link';
import PageHeader from './PageHeader';
import BookReviewLink from './BookReviewLink';
import { dataNeeded } from '../data/services-data';
import { faqsById, type FaqId } from '../data/faq-data';
import { costReductionPages } from '../data/industries-data';

/** Sections shared by /services/cost-reduction and the pages beneath it. */

export function DataNeededSection() {
  return (
    <section id="data" className="mb-20 scroll-mt-24">
      <PageHeader as="h2" eyebrow="§ Data and systems" title="What I need from you" />
      <dl className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-rule pt-7">
        {dataNeeded.map((item) => (
          <div key={item.title}>
            <dt className="text-lg font-bold text-ink">{item.title}</dt>
            <dd className="mt-2 text-muted leading-relaxed">{item.body}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function FaqSection({ ids }: { ids: readonly FaqId[] }) {
  return (
    <section className="mb-20">
      <PageHeader as="h2" eyebrow="§ Questions" title="Common questions" />
      <dl className="border-t border-rule">
        {faqsById(ids).map((faq) => (
          <div
            key={faq.id}
            className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] gap-2 md:gap-10 py-6 border-b border-rule last:border-b-0"
          >
            <dt className="text-lg font-bold text-ink leading-snug">{faq.question}</dt>
            <dd className="text-muted leading-relaxed">{faq.answer}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** Links to the sibling pages; `current` is left out of its own list. */
export function CostReductionLinks({ current }: { current?: string }) {
  return (
    <ul className="flex flex-wrap gap-x-7 gap-y-1">
      {costReductionPages
        .filter((page) => page.path !== current)
        .map((page) => (
          <li key={page.path}>
            <Link
              href={page.path}
              className="inline-block py-2 text-sm font-semibold text-signal hover:brightness-110"
            >
              {page.name} <span aria-hidden="true">&rarr;</span>
            </Link>
          </li>
        ))}
    </ul>
  );
}

export function StartSection({ current }: { current: string }) {
  return (
    <section className="border-t border-rule pt-14">
      <PageHeader as="h2" eyebrow="§ Start" title="See what you could save">
        A 15-minute call is enough to tell whether a review is worth it. If I don&rsquo;t
        find savings, you don&rsquo;t pay.
      </PageHeader>
      <div className="-mt-4">
        <BookReviewLink />
      </div>
      <nav aria-label="More on cost reduction" className="mt-12">
        <CostReductionLinks current={current} />
      </nav>
    </section>
  );
}
