import {
  allCaseStudiesUrl,
  caseStudiesFor,
  caseStudiesNote,
  type IndustrySlug,
} from '../data/case-studies-data';
import { monoStyles } from '../lib/typography';

/** ERC case studies, optionally narrowed to one industry. */
export default function CaseStudies({ industry }: { industry?: IndustrySlug }) {
  const cases = caseStudiesFor(industry);
  return (
    <>
      <ul className="border-t border-rule">
        {cases.map((c) => (
          <li
            key={c.slug}
            className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] gap-5 md:gap-10 py-8 border-b border-rule"
          >
            <div>
              <h3 className="text-lg font-bold text-ink">{c.client}</h3>
              <p className="mt-1 text-sm text-muted">
                {c.industryLabel} &middot; {c.profile}
              </p>
              <p className="mt-4 text-2xl sm:text-3xl font-bold tracking-claim text-ink">{c.result}</p>
              {c.status && <p className={`${monoStyles.label} mt-2 text-signal`}>{c.status}</p>}
            </div>
            <div className="leading-relaxed">
              <p className="text-ink">{c.resultDetail}</p>
              <p className="mt-3 text-muted">
                <span className="font-semibold text-ink">Reviewed:</span> {c.reviewed}.
              </p>
              <ul className="mt-3 list-disc pl-5 space-y-1 text-muted">
                {c.changes.map((change) => (
                  <li key={change}>{change}</li>
                ))}
              </ul>
              <a
                href={c.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Full case study: ${c.client}`}
                className="mt-4 inline-block py-1 text-sm font-semibold text-signal hover:brightness-110"
              >
                Full case study <span aria-hidden="true">&#8599;</span>
              </a>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-5 max-w-[64ch] text-sm text-muted leading-relaxed">
        {caseStudiesNote}{' '}
        <a
          href={allCaseStudiesUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-signal underline underline-offset-4"
        >
          See all published results
        </a>
        .
      </p>
    </>
  );
}
