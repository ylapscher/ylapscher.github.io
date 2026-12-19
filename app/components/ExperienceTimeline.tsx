import Image from 'next/image';
import type { Experience } from '../data/home-data';
import { monoStyles } from '../lib/typography';
import ScrollStack from './ScrollStack';

/**
 * Experience as a pinned card stack, the same scroll as the case studies:
 * each role pins under the navbar and the next one slides up over it, with a
 * year rail on the left that tracks (and jumps to) the role in view.
 *
 * Cards share one minimum height so a short role fully covers a long one.
 * Past roles' logos sit in greyscale so eight brand palettes don't fight the
 * signal orange; they pick their colour back up on hover (pointer devices
 * only, so a tap on a phone doesn't leave one stuck in colour). The current
 * role keeps its colour.
 */
function ExperienceCard({ experience, current }: { experience: Experience; current: boolean }) {
  const isClickable = Boolean(experience.link);
  const Wrapper = isClickable ? 'a' : 'div';
  const wrapperProps = isClickable
    ? { href: experience.link, target: '_blank', rel: 'noopener noreferrer' }
    : {};

  return (
    <Wrapper
      {...wrapperProps}
      className={`group block bg-paper ring-1 ring-rule-hi shadow-[0_-8px_18px_-14px_rgba(0,0,0,0.28)]
                  min-h-[15rem] sm:min-h-[13.5rem] p-6 sm:p-8 transition-colors ${
                    isClickable
                      ? 'hover:ring-signal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal'
                      : ''
                  }`}
    >
      <div className="flex items-center gap-3 mb-4">
        <span aria-hidden="true" className={`h-0.5 w-6 ${current ? 'bg-signal' : 'bg-tick'}`} />
        <span className={`${monoStyles.data} text-[11px] uppercase tracking-util whitespace-nowrap ${current ? 'text-signal' : 'text-muted'}`}>
          {experience.duration}
        </span>
      </div>

      <div className="flex gap-4">
        {experience.image && (
          <div className="flex-shrink-0 w-10 h-10 border border-rule bg-paper p-1">
            <Image
              src={experience.image.src}
              alt={experience.image.alt}
              width={40}
              height={40}
              className={`w-full h-full object-contain transition duration-300 ${
                current
                  ? ''
                  : 'grayscale opacity-75 [@media(hover:hover)]:group-hover:grayscale-0 [@media(hover:hover)]:group-hover:opacity-100'
              }`}
            />
          </div>
        )}
        <div className="min-w-0">
          <h3
            className={`font-bold text-lg leading-tight text-ink ${
              isClickable ? 'group-hover:text-signal transition-colors' : ''
            }`}
          >
            {experience.role}
          </h3>
          <p className={`${monoStyles.label} text-muted mt-1.5`}>{experience.company}</p>
          <p className="mt-3 text-muted text-sm sm:text-[0.95rem] leading-relaxed max-w-[60ch]">
            {experience.achievements[0]}
          </p>
        </div>
      </div>
    </Wrapper>
  );
}

export default function ExperienceTimeline({ experiences }: { experiences: Experience[] }) {
  return (
    <ScrollStack
      railAriaLabel="Jump to role"
      items={experiences.map((experience, index) => ({
        key: experience.duration + experience.company,
        railLabel: experience.duration.split(/\s*[-–]\s*/)[0],
        pillLabel: `${experience.duration} · ${experience.company}`,
        content: (
          <ExperienceCard
            experience={experience}
            current={index === 0 && /present/i.test(experience.duration)}
          />
        ),
      }))}
    />
  );
}
