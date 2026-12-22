'use client';

import { useEffect, useRef, useState, FormEvent } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChatBubbleOvalLeftIcon, XMarkIcon } from '@heroicons/react/24/outline';
import NoteForm from './NoteForm';
import { faqsById, suggestedFaqIds, type Faq } from '../data/faq-data';
import { answerQuestion } from '../lib/answer-question';
import { BOOKING_URL } from '../lib/site';

/** `answer` is null when no prewritten answer matched. */
type Exchange = { id: number; question: string; answer: Faq | null };

const suggested = faqsById(suggestedFaqIds);

const linkButton = 'py-1.5 text-sm font-semibold text-signal hover:brightness-110';

/**
 * Site-wide Q&A panel. Answers come from app/data/faq-data.ts and are matched
 * in the browser, so questions never leave the page.
 */
export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [view, setView] = useState<'questions' | 'note'>('questions');
  const [draft, setDraft] = useState('');
  const [exchanges, setExchanges] = useState<Exchange[]>([]);
  const openButton = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const latest = useRef<HTMLDivElement>(null);

  // On the home page the button would sit on top of the hero portrait (on
  // phones especially), so it waits until the visitor has scrolled past it.
  const pathname = usePathname();
  const deferUntilScrolled = pathname === '/';
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  useEffect(() => {
    if (!deferUntilScrolled) return;
    const onScroll = () => setScrolledPastHero(window.scrollY > window.innerHeight * 0.85);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [deferUntilScrolled]);
  const showButton = !isOpen && (!deferUntilScrolled || scrolledPastHero);

  useEffect(() => {
    if (isOpen && view === 'questions') input.current?.focus();
  }, [isOpen, view]);

  useEffect(() => {
    latest.current?.scrollIntoView({ block: 'nearest' });
  }, [exchanges]);

  const close = () => {
    setIsOpen(false);
    setView('questions');
    // The button is hidden until React commits the closed state.
    requestAnimationFrame(() => openButton.current?.focus({ preventScroll: true }));
  };

  const add = (question: string, answer: Faq | null) =>
    setExchanges((current) => [...current, { id: current.length, question, answer }]);

  const ask = (e: FormEvent) => {
    e.preventDefault();
    const question = draft.trim();
    if (!question) return;
    add(question, answerQuestion(question));
    setDraft('');
  };

  return (
    <div
      className="fixed bottom-4 right-4 z-50"
      onKeyDown={(e) => {
        if (e.key === 'Escape' && isOpen) close();
      }}
    >
      <button
        ref={openButton}
        type="button"
        onClick={() => setIsOpen(true)}
        aria-expanded={isOpen}
        aria-controls="question-panel"
        tabIndex={showButton ? 0 : -1}
        className={`${isOpen ? 'hidden' : 'flex'} ${
          showButton ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'
        } items-center justify-center gap-2 h-11 sm:h-12 px-4 bg-signal text-signal-ink ring-1 ring-ink/20
          hover:brightness-110 transition duration-300 focus-visible:outline focus-visible:outline-2
          focus-visible:outline-offset-2 focus-visible:outline-signal`}
      >
        <ChatBubbleOvalLeftIcon className="w-5 h-5" aria-hidden="true" />
        <span className="font-mono text-[11px] uppercase tracking-util font-semibold">Ask a question</span>
      </button>

      {/* ph-no-capture keeps the conversation out of PostHog events and replays. */}
      <div
        id="question-panel"
        role="dialog"
        aria-labelledby="question-panel-title"
        className={`${
          isOpen ? 'flex' : 'hidden'
        } ph-no-capture flex-col absolute bottom-0 right-0 w-[calc(100vw-2rem)] sm:w-96 h-[calc(100dvh-8rem)] max-h-[560px] bg-paper border border-rule-hi shadow-[6px_6px_0_0_var(--rule)]`}
      >
        <div className="flex items-start justify-between gap-3 p-3 border-b border-rule">
          <div>
            <h2 id="question-panel-title" className="text-lg font-semibold">
              {view === 'note' ? 'Send Joe a note' : 'Ask a question'}
            </h2>
            {view === 'questions' && (
              <p className="text-sm text-muted">Automated answers from this site</p>
            )}
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="p-1 text-muted hover:text-signal transition-colors"
          >
            <XMarkIcon className="w-6 h-6" aria-hidden="true" />
          </button>
        </div>

        {view === 'note' ? (
          <div className="flex-1 overflow-y-auto p-3">
            <button type="button" onClick={() => setView('questions')} className={`${linkButton} mb-2`}>
              <span aria-hidden="true">&larr;</span> Back to questions
            </button>
            <NoteForm onSent={close} />
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto p-3">
              <ul className="flex flex-wrap gap-2" aria-label="Suggested questions">
                {suggested.map((faq) => (
                  <li key={faq.id}>
                    <button
                      type="button"
                      onClick={() => add(faq.question, faq)}
                      className="px-3 py-2 text-left text-sm border border-rule-hi hover:border-signal hover:text-signal transition-colors"
                    >
                      {faq.question}
                    </button>
                  </li>
                ))}
              </ul>
              <div role="log" aria-live="polite" aria-label="Answers">
                {exchanges.map(({ id, question, answer }, i) => (
                  <div
                    key={id}
                    ref={i === exchanges.length - 1 ? latest : undefined}
                    className="mt-5 text-sm leading-relaxed"
                  >
                    <p className="font-semibold text-ink break-words">{question}</p>
                    {answer ? (
                      <>
                        <p className="mt-1 text-muted">{answer.answer}</p>
                        {answer.link && (
                          <Link href={answer.link.href} className={`${linkButton} inline-block`}>
                            {answer.link.label} <span aria-hidden="true">&rarr;</span>
                          </Link>
                        )}
                      </>
                    ) : (
                      <p className="mt-1 text-muted">
                        I don&rsquo;t have an answer to that here. Try different wording, book a
                        call, or send Joe a note.
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-rule p-3">
              <form onSubmit={ask} className="flex gap-2">
                <label htmlFor="question-input" className="sr-only">
                  Your question
                </label>
                <input
                  ref={input}
                  id="question-input"
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Type a question"
                  autoComplete="off"
                  maxLength={300}
                  className="min-w-0 flex-1 px-3 py-2 border border-rule-hi bg-paper focus:ring-2 focus:ring-signal outline-none"
                />
                <button
                  type="submit"
                  className="bg-signal text-signal-ink font-semibold text-sm px-4 hover:brightness-110 transition"
                >
                  Ask
                </button>
              </form>
              <div className="mt-2 flex flex-wrap justify-between gap-x-4">
                <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className={linkButton}>
                  Book a 15-min call <span aria-hidden="true">&#8599;</span>
                </a>
                <button type="button" onClick={() => setView('note')} className={linkButton}>
                  Send Joe a note
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
