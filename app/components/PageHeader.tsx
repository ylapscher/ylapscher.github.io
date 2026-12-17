import type { ReactNode } from 'react';
import { monoStyles } from '../lib/typography';

/**
 * Shared top-of-page header: mono eyebrow, left-aligned claim, muted lede.
 * Matches the home hero's voice so interior pages don't fall back to a
 * centred generic heading.
 */
export default function PageHeader({
  eyebrow,
  title,
  children,
  as: Heading = 'h1',
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  as?: 'h1' | 'h2';
}) {
  return (
    <div className="mb-10 sm:mb-12">
      <p className={`${monoStyles.eyebrow} flex items-center gap-3`}>
        <span aria-hidden="true" className="h-px w-6 bg-signal" />
        {eyebrow}
      </p>
      <Heading
        className="mt-3 font-bold text-ink tracking-claim text-balance text-[2rem] sm:text-5xl leading-[1.05]"
      >
        {title}
      </Heading>
      {children && (
        <p className="mt-4 max-w-[56ch] text-muted text-[1.0625rem] sm:text-lg leading-relaxed">{children}</p>
      )}
    </div>
  );
}
