/**
 * Questions buyers ask, answered from facts already on the site. Feeds the
 * Q&A panel, the FAQ on each cost-reduction page, and the markdown twins.
 *
 * `strong` keywords identify a topic by themselves; `weak` ones only count
 * alongside another match. See app/lib/answer-question.ts for the scoring.
 */
export type Faq = {
  id: string;
  question: string;
  answer: string;
  link?: { href: string; label: string };
  strong: readonly string[];
  weak: readonly string[];
};

export const faqs = [
  {
    id: 'fee',
    question: 'How does the fee work?',
    answer:
      'It’s contingency-based. The fee is a share of verified savings, charged only once those savings are realized. There’s no upfront cost, and if there are no savings, there’s no fee. The exact share isn’t published here; it’s covered on the intro call.',
    link: { href: '/services/cost-reduction/contingency-fees', label: 'How contingency fees work' },
    strong: ['fee', 'pricing', 'price', 'contingency', 'charge', 'no savings', 'upfront', 'share of savings', 'percentage', 'percent', 'get paid', 'free', 'retainer', 'cost me', 'you cost', 'it cost', 'review cost', 'service cost'],
    weak: ['cost', 'how much', 'pay', 'share'],
  },
  {
    id: 'fit',
    question: 'Who is this for?',
    answer:
      'CEOs and CFOs of roughly $10M–$100M manufacturers, hospitality groups, and third-party logistics firms. If you’re outside that range or industry, ask on a 15-minute call whether a review makes sense.',
    link: { href: '/services/cost-reduction', label: 'About cost reduction' },
    strong: ['who is this for', 'who is it for', 'who do you work with', 'who do you help', 'company size', 'too small', 'too big', 'good fit', 'what industry', 'which industry', 'what kind of company'],
    weak: ['industry', 'size', 'revenue', 'fit', 'cfo', 'ceo'],
  },
  {
    id: 'manufacturers',
    question: 'Do you work with manufacturers?',
    answer:
      'Yes. For $10M–$100M manufacturers I review indirect spend such as utilities, telecom, payroll processing, waste, insurance, and supplies, with no upfront fee. One Expense Reduction Coaching client, an electronics manufacturer, saved about $68,600 a year on telecom.',
    link: { href: '/services/cost-reduction/manufacturers', label: 'Cost reduction for manufacturers' },
    strong: ['manufacturer', 'manufacturing', 'factory', 'industrial'],
    weak: ['plant', 'indirect', 'supplies'],
  },
  {
    id: 'hospitality',
    question: 'Do you work with hotels and restaurants?',
    answer:
      'Yes. For hotel and restaurant groups I review merchant processing, payroll, insurance, telecom, waste, and utilities, and the fee applies only after savings are realized. For one hotel and motel operator, Expense Reduction Coaching identified about $165,000 a year.',
    link: { href: '/services/cost-reduction/hospitality', label: 'Cost reduction for hospitality groups' },
    strong: ['hospitality', 'hotel', 'motel', 'restaurant'],
    weak: ['guest', 'merchant processing', 'location'],
  },
  {
    id: '3pl',
    question: 'Do you work with 3PLs?',
    answer:
      'Yes. For third-party logistics firms I review workers’ comp and PEO costs, insurance, telecom, utilities, merchant processing, and supplies, with no upfront fee. For one two-state 3PL and trucking operator, Expense Reduction Coaching cut reviewed costs by about 21%, or $16,000 a year.',
    link: { href: '/services/cost-reduction/3pl', label: 'Cost reduction for 3PLs' },
    strong: ['3pl', 'third party logistics', 'logistics', 'trucking', 'warehouse', 'warehousing'],
    weak: ['freight', 'vendor cost'],
  },
  {
    id: 'categories',
    question: 'Which expenses do you review?',
    answer:
      'Mainly telecom, merchant processing, payroll services, insurance, utilities, and supplies. Expense Reduction Coaching covers more than 40 categories in total, including waste and freight, so ask if yours isn’t listed.',
    link: { href: '/services/cost-reduction', label: 'What gets reviewed' },
    strong: ['category', 'categories', 'which expense', 'what expense', 'what do you review', 'indirect spend', 'telecom', 'merchant processing', 'credit card processing', 'utility', 'utilities', 'insurance', 'payroll', 'waste', 'freight', 'electricity', 'supplies'],
    weak: ['expense'],
  },
  {
    id: 'process',
    question: 'How does a review work?',
    answer:
      'Three steps. You share recent invoices and I benchmark each category against market rates. I negotiate with vendors, and nothing changes without your approval. Then you keep the savings, less the agreed share. The review typically runs in weeks 1–3 and negotiation in weeks 3–8.',
    link: { href: '/services/cost-reduction#how-it-works', label: 'See the three steps' },
    strong: ['how does it work', 'how does this work', 'how does a review work', 'how do you work', 'process', 'steps', 'how long', 'timeline', 'timeframe', 'what happens'],
    weak: ['work', 'week', 'start', 'review'],
  },
  {
    id: 'time',
    question: 'How much of my time does it take?',
    answer:
      'Expense Reduction Coaching puts the average at about 4 hours of client time: less when renegotiating with a current vendor, a bit more when moving to a new system.',
    strong: ['my time', 'our time', 'hours', 'time commitment', 'how much time', 'much work', 'disrupt', 'disruption'],
    weak: ['time', 'staff', 'effort'],
  },
  {
    id: 'data',
    question: 'What data do you need, and which systems do you work with?',
    answer:
      'Recent invoices and current vendor contracts, plus an accounts payable or vendor-spend export if you have one. Exports from any accounting or ERP system work, as CSV, Excel, or PDF. There’s no software to install, no system login, and no need for financial statements.',
    link: { href: '/services/cost-reduction#data', label: 'What I need from you' },
    strong: ['integration', 'integrate', 'software', 'erp', 'accounting system', 'export', 'csv', 'excel', 'pdf', 'invoice', 'quickbooks', 'netsuite', 'sage', 'system', 'tool', 'login', 'financial statement', 'document'],
    weak: ['data', 'need', 'access', 'send', 'contract'],
  },
  {
    id: 'results',
    question: 'What results have clients seen?',
    answer:
      'Published Expense Reduction Coaching results include about $165,000 a year identified for a hotel operator, about $250,000 over two years for a six-location restaurant chain, about $68,600 a year for an electronics manufacturer, and about $16,000 a year for a 3PL.',
    link: { href: '/services/cost-reduction#results', label: 'Read the case studies' },
    strong: ['result', 'case study', 'case studies', 'proof', 'testimonial', 'track record', 'example', 'success story', 'how much can i save', 'how much could i save', 'how much can we save', 'how much will i save', 'how much can you save', 'your client', 'reference'],
    weak: ['save', 'client', 'customer'],
  },
  {
    id: 'vendors',
    question: 'Do I have to switch vendors?',
    answer:
      'Not necessarily. Savings can come from renegotiating with a current vendor as well as from moving to a new one. Nothing changes without your approval, and any switch is managed to avoid disrupting operations.',
    strong: ['switch vendor', 'switch', 'change vendor', 'current vendor', 'new vendor', 'keep my vendor', 'supplier', 'approval', 'approve'],
    weak: ['vendor', 'change', 'negotiate'],
  },
  {
    id: 'about',
    question: 'Who is Joe Lapscher?',
    answer:
      'Joe Lapscher is a partner at Expense Reduction Coaching, based in Hoboken, New Jersey, and serving clients in the United States. Before that he worked in engineering and product at GE, Citrix, Raistone, and Transcard, and was chief product officer at Tienda Pago.',
    link: { href: '/about', label: 'About Joe' },
    strong: ['who is joe', 'about joe', 'lapscher', 'who are you', 'background', 'where are you', 'based', 'located', 'erc', 'expense reduction coaching'],
    weak: ['joe', 'experience', 'where', 'location'],
  },
  {
    id: 'other-services',
    question: 'What else do you offer?',
    answer:
      'I also take a small number of fractional product leadership engagements, website builds, and product management mentoring sessions.',
    link: { href: '/services', label: 'All services' },
    strong: ['other service', 'what else', 'fractional', 'cpo', 'product leadership', 'website', 'web development', 'mentoring', 'mentor', 'resume', 'interview', 'coaching session', 'product manager'],
    weak: ['service', 'offer', 'product'],
  },
  {
    id: 'booking',
    question: 'How do I talk to Joe?',
    answer:
      'Book a free 15-minute savings review on the calendar, email yoel@lapscher.com, or send a note from this site. There’s no published phone number.',
    link: { href: '/contact', label: 'Contact options' },
    strong: ['book', 'schedule', 'meeting', 'call you', 'a call', 'contact', 'email', 'phone', 'talk to', 'speak', 'demo', 'calendar', 'appointment', 'get started'],
    weak: ['call', 'talk', 'reach'],
  },
] as const satisfies readonly Faq[];

export type FaqId = (typeof faqs)[number]['id'];

export function faqsById(ids: readonly FaqId[]): Faq[] {
  return ids.map((id) => faqs.find((faq) => faq.id === id)!);
}

/** Starter questions shown when the Q&A panel opens. */
export const suggestedFaqIds: readonly FaqId[] = ['fee', 'fit', 'data', 'results'];
