import Link from 'next/link';
import PageHeader from './PageHeader';
import { now, nowUpdated } from '../data/home-data';
import { monoStyles } from '../lib/typography';

/** "What I'm doing now": the current chapter, ERC as one line among several. */
export default function NowBlock() {
  return (
    <section id="now" aria-labelledby="now-title" className="scroll-mt-24">
      <PageHeader as="h2" eyebrow={`§ Now · updated ${nowUpdated}`} title={<span id="now-title">What I&rsquo;m doing now</span>} />
      <ul className="border-t border-rule">
        {now.map((item) => {
          const external = item.href?.startsWith('http');
          const text = <span className="text-ink text-[1.0625rem] leading-relaxed">{item.text}</span>;
          return (
            <li
              key={item.label}
              className="grid grid-cols-1 sm:grid-cols-[10rem_1fr] gap-1 sm:gap-6 py-4 border-b border-rule"
            >
              <span className={`${monoStyles.eyebrow} sm:pt-1.5`}>{item.label}</span>
              {item.href ? (
                external ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group hover:[&>span]:text-signal transition-colors"
                  >
                    {text} <span aria-hidden="true" className="text-signal">&#8599;</span>
                  </a>
                ) : (
                  <Link href={item.href} className="group hover:[&>span]:text-signal transition-colors">
                    {text} <span aria-hidden="true" className="text-signal">&rarr;</span>
                  </Link>
                )
              ) : (
                text
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
