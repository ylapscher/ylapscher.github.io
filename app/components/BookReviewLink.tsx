import { BOOKING_URL } from '../lib/site';

export default function BookReviewLink() {
  return (
    <a
      href={BOOKING_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block bg-signal text-signal-ink font-semibold text-sm py-3 px-5 hover:brightness-110
                 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal transition"
    >
      Book a 15-min savings review
    </a>
  );
}
