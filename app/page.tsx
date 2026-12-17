import Image from 'next/image';
import Link from 'next/link';
import ExperienceTimeline from './components/ExperienceTimeline';
import FieldNotes from './components/FieldNotes';
import JsonLd from './components/JsonLd';
import LifeOutsideWork from './components/LifeOutsideWork';
import NowBlock from './components/NowBlock';
import PageHeader from './components/PageHeader';
import SelectedWork from './components/SelectedWork';
import WorkWithMe from './components/WorkWithMe';
import { career, experiences, initiatives, skills } from './data/home-data';
import { BOOKING_URL, RESUME_URL } from './lib/site';
import { personSchema } from './lib/structured-data';
import { monoStyles } from './lib/typography';

export default function Home() {
  return (
    <>
      <JsonLd data={personSchema} />
      {/* Hero Section */}
      <header className="relative notebook-grid border-b border-rule">
        <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
          <div className="relative grid grid-cols-1 md:grid-cols-[1.42fr_1fr] gap-8 md:gap-12 items-center py-12 sm:py-16 md:py-20">
            {/* Left column: the claim */}
            <div>
              {/* Mobile: a small headshot byline instead of a full-screen portrait. */}
              <div className="md:hidden mb-6 flex items-center gap-3 motion-safe:animate-rise">
                <span className="relative block h-12 w-12 shrink-0 overflow-hidden rounded-full ring-1 ring-rule-hi">
                  <Image
                    src="/images/profile-portrait.jpg"
                    alt=""
                    fill
                    priority
                    sizes="48px"
                    className="object-cover object-top"
                  />
                </span>
                <span className="leading-tight">
                  <span className="block font-semibold text-ink">Joe Lapscher</span>
                  <span className={`${monoStyles.eyebrow} block mt-1`}>Engineer · Product · Cost reduction</span>
                </span>
              </div>

              <h1
                className="font-bold text-ink tracking-claim text-balance
                           text-[2.4rem] leading-[1.03] sm:text-[3.25rem] md:text-[4.25rem] md:leading-[1]
                           motion-safe:animate-rise"
              >
                Ten years finding money that&rsquo;s{' '}
                <span className="text-signal">stuck</span>.
              </h1>

              <p className="mt-6 max-w-[48ch] text-muted text-[1.0625rem] sm:text-lg leading-relaxed motion-safe:animate-rise [animation-delay:70ms]">
                Engineer turned product leader. I&rsquo;ve built payments, lending, and
                working-capital products, and now I help operators find savings. I also
                build websites and mentor new PMs.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4 motion-safe:animate-rise [animation-delay:140ms]">
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-signal text-signal-ink font-semibold text-sm py-3 px-5
                             hover:brightness-110 focus-visible:outline focus-visible:outline-2
                             focus-visible:outline-offset-2 focus-visible:outline-signal transition"
                >
                  Get in touch
                </a>
                <Link
                  href="/portfolio"
                  className="text-sm font-semibold text-ink border-b border-rule-hi pb-0.5
                             hover:border-signal hover:text-signal focus-visible:outline
                             focus-visible:outline-2 focus-visible:outline-offset-2
                             focus-visible:outline-signal transition-colors"
                >
                  See what I&rsquo;ve built &rarr;
                </Link>
                <a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${monoStyles.eyebrow} hover:text-signal focus-visible:outline
                             focus-visible:outline-2 focus-visible:outline-offset-2
                             focus-visible:outline-signal transition-colors`}
                >
                  R&eacute;sum&eacute; &#8599;
                </a>
              </div>
            </div>

            {/* Right column: portrait, hard-edged rather than a circle */}
            <div className="hidden md:block w-full max-w-[336px] md:ml-auto motion-safe:animate-rise [animation-delay:110ms]">
              <div className="relative aspect-[4/5] ring-1 ring-rule-hi">
                <Image
                  src="/images/profile-portrait.jpg"
                  alt="Portrait of Joe Lapscher"
                  fill
                  priority
                  sizes="(max-width: 768px) 336px, 336px"
                  className="object-cover"
                />
              </div>
              <p className={`${monoStyles.eyebrow} mt-3 leading-loose`}>
                <span className="text-ink">Joe Lapscher</span>
                <br />
                Cost Reduction Specialist | Engineer | Amateur Barber
              </p>
            </div>
          </div>
        </div>

        {/* Measurement rail: the ornament is the actual chronology. */}
        <div className="border-t border-rule">
          <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
            <ol className="flex flex-wrap md:flex-nowrap">
              {career.map((stop, i) => (
                <li
                  key={stop.year}
                  className="relative basis-1/3 sm:basis-1/4 md:basis-0 md:flex-1 min-w-0 pt-4 pb-4 pr-2
                             motion-safe:animate-rise"
                  style={{ animationDelay: `${230 + i * 60}ms` }}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute top-0 left-0 ${
                      stop.current ? 'w-0.5 h-3.5 bg-signal' : 'w-px h-2 bg-tick'
                    }`}
                  />
                  <span className={`${monoStyles.data} block text-[10.5px] text-muted mb-0.5`}>
                    {stop.year}
                  </span>
                  <span
                    className={`${monoStyles.label} block truncate ${
                      stop.current ? 'text-signal' : 'text-ink'
                    }`}
                  >
                    {stop.company}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 sm:px-6 max-w-4xl space-y-20 sm:space-y-28 pt-14 sm:pt-20 pb-16 sm:pb-20">
        <NowBlock />

        <WorkWithMe />

        {/* Work Experience Section */}
        <section id="experience" className="scroll-mt-24">
          <div className="flex flex-wrap items-end justify-between gap-x-6">
            <PageHeader as="h2" eyebrow="§ 2013 — present" title="Experience" />
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mb-10 sm:mb-12 text-sm font-semibold text-signal hover:brightness-110"
            >
              Full résumé <span aria-hidden="true">&#8599;</span>
            </a>
          </div>
          <ExperienceTimeline experiences={experiences} />
        </section>

        <SelectedWork />

        <section id="education-skills" className="scroll-mt-24">
          <FieldNotes skills={skills} initiatives={initiatives} />
        </section>

        <LifeOutsideWork />
      </main>
    </>
  );
}
