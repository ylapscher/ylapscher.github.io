import { faqs, type Faq } from '../data/faq-data';

const STRONG = 2;
const WEAK = 1;
/** Caps strong hits so listing several bills doesn't drown out the real topic. */
const MAX_STRONG_HITS = 2;
/** One strong keyword, or two weak ones. Anything less isn't an answer. */
const MIN_SCORE = 2;

/** Lowercase words with punctuation and simple plurals removed, space-padded. */
function normalize(text: string): string {
  const words = text
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .split(' ')
    .map((word) => (/[^s]s$/.test(word) && word.length > 3 ? word.slice(0, -1) : word));
  return ` ${words.join(' ')} `;
}

function score(question: string, faq: Faq): number {
  const hits = (keywords: readonly string[]) =>
    keywords.filter((keyword) => question.includes(normalize(keyword))).length;
  return Math.min(hits(faq.strong), MAX_STRONG_HITS) * STRONG + hits(faq.weak) * WEAK;
}

/**
 * Best prewritten answer for a free-text question, or null when nothing
 * matches well enough. Runs entirely in the browser; there is no model here,
 * so callers must offer a human route on null rather than guess.
 */
export function answerQuestion(input: string): Faq | null {
  const question = normalize(input);
  let best: Faq | null = null;
  let bestScore = MIN_SCORE - 1;
  for (const faq of faqs) {
    const current = score(question, faq);
    if (current > bestScore) {
      best = faq;
      bestScore = current;
    }
  }
  return best;
}
