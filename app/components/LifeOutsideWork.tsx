import Image from 'next/image';
import Link from 'next/link';
import { GlobeAmericasIcon } from '@heroicons/react/24/outline';
import PageHeader from './PageHeader';
import { monoStyles } from '../lib/typography';

const teasers = [
  {
    href: '/hobbies',
    eyebrow: 'Hobbies',
    title: 'Climbing, piano, improv, and haircuts',
    body: 'What I do off the clock, including a before-and-after barber portfolio.',
    image: { src: '/images/barber/before-after-1.jpg', alt: 'Before and after of a haircut' },
  },
  {
    href: '/travel',
    eyebrow: 'Travel',
    title: 'Where I’ve lived and been',
    body: 'An interactive map of the countries and US states I’ve visited.',
    image: null,
  },
];

/** Teasers for the personal side of the site. */
export default function LifeOutsideWork() {
  return (
    <section id="outside-work" className="scroll-mt-24">
      <PageHeader as="h2" eyebrow="§ Outside work" title="Life outside work" />
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {teasers.map((t) => (
          <li key={t.href}>
            <Link
              href={t.href}
              className="group flex h-full flex-col ring-1 ring-rule-hi bg-paper overflow-hidden transition-all
                         hover:ring-signal hover:-translate-y-0.5"
            >
              <div className="relative aspect-[16/9] border-b border-rule notebook-grid">
                {t.image ? (
                  <Image src={t.image.src} alt={t.image.alt} fill sizes="(max-width: 640px) 100vw, 420px" className="object-cover" />
                ) : (
                  <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
                    <GlobeAmericasIcon className="w-16 h-16 text-muted opacity-60 group-hover:opacity-100 group-hover:text-signal transition-colors" />
                  </span>
                )}
              </div>
              <div className="p-5">
                <span className={monoStyles.eyebrow}>{t.eyebrow}</span>
                <h3 className="mt-2 text-lg font-bold text-ink group-hover:text-signal transition-colors">{t.title}</h3>
                <p className="mt-1 text-muted leading-relaxed">{t.body}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
