'use client';

import { Fragment, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { monoStyles } from '../lib/typography';

export type ScrollStackItem = {
  key: string;
  /** Short label for the side rail and the mobile pill. */
  railLabel: string;
  /** Longer label for the mobile pill, if it differs. */
  pillLabel?: string;
  content: ReactNode;
};

type ScrollStackProps = {
  items: ScrollStackItem[];
  /** Accessible name for the rail's jump buttons, e.g. "Jump to role". */
  railAriaLabel: string;
};

/**
 * A pinned card stack: each card sticks below the navbar while its slot
 * scrolls past, and the next card slides up over it. Each card pins a few
 * pixels lower than the one before, so the top edges of earlier cards stay
 * visible as a stack.
 *
 * The active item comes from plain sentinels that scroll normally (sticky
 * elements never leave the viewport, so they can't tell you where you are),
 * which keeps the rail right when you scroll back up too.
 *
 * Cards are always visible: no fade-in, so they render without JavaScript.
 * With reduced motion the stack becomes a normal list via motion-reduce.
 */
export default function ScrollStack({ items, railAriaLabel }: ScrollStackProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const sentinels = useRef<(HTMLDivElement | null)[]>([]);
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  const list = useRef<HTMLDivElement | null>(null);

  // Every card takes the tallest card's natural height, so a short card
  // always covers the one pinned beneath it instead of letting its bottom
  // peek out. Card height only changes with width (or late fonts), so we
  // re-measure on those rather than observing the cards we resize.
  useEffect(() => {
    let lastWidth = -1;
    const measure = () => {
      const slots = cards.current.filter((el): el is HTMLDivElement => Boolean(el));
      slots.forEach((el) => (el.style.minHeight = ''));
      const tallest = Math.max(0, ...slots.map((el) => el.offsetHeight));
      slots.forEach((el) => (el.style.minHeight = `${tallest}px`));
    };
    const observer = new ResizeObserver(([entry]) => {
      const width = Math.round(entry.contentRect.width);
      if (width === lastWidth) return;
      lastWidth = width;
      measure();
    });
    if (list.current) observer.observe(list.current);
    document.fonts?.ready.then(measure);
    return () => observer.disconnect();
  }, [items.length]);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.45;
      let next = 0;
      sentinels.current.forEach((el, index) => {
        if (el && el.getBoundingClientRect().top < line) next = index;
      });
      setActiveIndex(next);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const jumpTo = (index: number) => {
    const el = sentinels.current[index];
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Land so the card's slot top sits just under the pinned position.
    const top = el.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.3;
    window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
  };

  const active = items[activeIndex];

  return (
    <div className="relative md:grid md:grid-cols-[auto_1fr] md:gap-10">
      {/* Side rail: where you are in the stack, and a way to jump. */}
      <nav
        aria-label={railAriaLabel}
        className="hidden motion-safe:md:flex flex-col items-stretch sticky top-24 self-start py-2"
      >
        <span aria-hidden="true" className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-rule" />
        {items.map((item, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => jumpTo(index)}
              aria-current={isActive ? 'step' : undefined}
              className={`relative z-[1] my-0.5 ${monoStyles.label} ${monoStyles.data} text-center px-2.5 py-1 transition-colors duration-200
                         focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal ${
                           isActive
                             ? 'text-signal-ink bg-signal'
                             : 'text-muted bg-paper hover:text-ink'
                         }`}
            >
              {item.railLabel}
            </button>
          );
        })}
      </nav>

      <div>
        {/* Mobile: the rail is hidden, so pin the active label instead. */}
        <div className="md:hidden motion-reduce:hidden sticky top-[4.25rem] z-[30] flex justify-center pb-2 pointer-events-none">
          <span aria-hidden="true" className={`${monoStyles.label} text-signal-ink bg-signal px-3 py-1`}>
            {active?.pillLabel ?? active?.railLabel}
          </span>
        </div>

        {/* Slots are siblings in one parent, so every pinned card stays
            pinned until the whole stack ends, and later cards paint over it.
            The zero-height sentinels scroll normally and track position. */}
        <div ref={list} role="list" className="motion-reduce:space-y-6">
          {items.map((item, index) => (
            <Fragment key={item.key}>
              <div
                ref={(el) => {
                  sentinels.current[index] = el;
                }}
                aria-hidden="true"
                className="h-0"
              />
              <div
                role="listitem"
                className="motion-safe:sticky motion-safe:top-[var(--stack-top)] motion-safe:md:top-[var(--stack-top-md)]
                           motion-safe:h-[max(30vh,16rem)] motion-safe:md:h-[max(22vh,12.5rem)] motion-safe:last:h-auto pointer-events-none"
                style={
                  {
                    zIndex: index + 1,
                    '--stack-top': `calc(6.75rem + ${index * 6}px)`,
                    '--stack-top-md': `calc(6rem + ${index * 8}px)`,
                  } as CSSProperties
                }
              >
                <div
                  ref={(el) => {
                    cards.current[index] = el;
                  }}
                  className="pointer-events-auto grid"
                >
                  {item.content}
                </div>
              </div>
            </Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
