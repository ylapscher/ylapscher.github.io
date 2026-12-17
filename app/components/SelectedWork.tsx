import Link from 'next/link';
import BrowserFrame from './BrowserFrame';
import PageHeader from './PageHeader';
import { projects } from '../data/projects-data';
import { monoStyles } from '../lib/typography';

/** A short row of portfolio cards so shipped work shows on the homepage. */
export default function SelectedWork({ count = 2 }: { count?: number }) {
  return (
    <section id="selected-work" className="scroll-mt-24">
      <div className="flex flex-wrap items-end justify-between gap-x-6">
        <PageHeader as="h2" eyebrow="§ Selected work" title="Things I&rsquo;ve shipped" />
        <Link
          href="/portfolio"
          className="mb-10 sm:mb-12 text-sm font-semibold text-signal hover:brightness-110"
        >
          All projects <span aria-hidden="true">&rarr;</span>
        </Link>
      </div>
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.slice(0, count).map((project) => (
          <li key={project.slug}>
            <Link
              href={`/portfolio/${project.slug}`}
              className="group block h-full ring-1 ring-rule-hi bg-paper overflow-hidden transition-all duration-300
                         hover:-translate-y-1 hover:ring-signal"
            >
              <BrowserFrame
                src={project.thumbnail}
                alt={`${project.title} preview`}
                url={project.url}
                color={project.color}
                icon={project.icon}
              />
              <div className="p-6">
                {project.category && <span className={monoStyles.eyebrow}>{project.category}</span>}
                <h3 className="mt-2 text-xl font-bold text-ink group-hover:text-signal transition-colors">
                  {project.title}
                </h3>
                <p className="mt-2 text-muted leading-relaxed line-clamp-2">{project.description}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
