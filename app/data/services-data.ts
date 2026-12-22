/**
 * The four ways to work together. Shared by the homepage ("Ways to work with
 * me"), /services, and the agent markdown twins so they can't drift apart.
 *
 * Icons are chosen by `icon` key in the components (heroicons are React
 * elements and don't belong in a plain data module the build scripts import).
 */
export type ServiceIcon = 'banknotes' | 'building' | 'code' | 'academic';

export type Service = {
  slug: string;
  title: string;
  /** Who it's for, one line. */
  audience: string;
  /** What you get, one line. */
  outcome: string;
  /** Longer description for /services. */
  description: string;
  /** How the engagement runs, one line. */
  format: string;
  icon: ServiceIcon;
  link: { href: string; label: string };
};

export const services: Service[] = [
  {
    slug: 'cost-reduction',
    title: 'Operational cost reduction',
    audience: 'CEOs and CFOs of $10M–$100M manufacturers, hospitality groups, and 3PLs.',
    outcome: 'Lower bills for telecom, merchant processing, payroll, insurance, and utilities.',
    description:
      'Through Expense Reduction Coaching, I review indirect spend (telecom, merchant processing, payroll, insurance, utilities, and supplies) and negotiate it down. No savings, no fee.',
    format: 'Contingency: fee is a share of verified savings, only once realized.',
    icon: 'banknotes',
    link: { href: '/services/cost-reduction', label: 'How it works' },
  },
  {
    slug: 'fractional-cpo',
    title: 'Fractional CPO / product leadership',
    audience: 'Early to growth-stage startups without a senior product lead.',
    outcome: 'Product foundations, a roadmap people trust, and a team that can run it.',
    description:
      'Strategic product leadership from someone who has been a second product hire and a chief product officer: foundations, roadmaps, and scaling a product team.',
    format: 'Part-time retainer, scoped after a 15-minute intro.',
    icon: 'building',
    link: { href: '/#experience', label: 'See my product background' },
  },
  {
    slug: 'websites',
    title: 'Freelance website development',
    audience: 'Small businesses and founders who need a site that does a job.',
    outcome: 'A fast, custom site shipped in weeks, from concept to deployment.',
    description:
      'Custom sites with modern tooling, from concept through deployment: checkout flows, quote forms, booking boards, and the rest.',
    format: 'Fixed-scope project, typically 2–6 weeks.',
    icon: 'code',
    link: { href: '/portfolio', label: 'See examples' },
  },
  {
    slug: 'mentoring',
    title: 'PM mentoring & interview prep',
    audience: 'Aspiring and junior product managers.',
    outcome: 'A sharper résumé, better interviews, and a clearer career plan.',
    description:
      "Résumé reviews, interview coaching, and career strategy from someone who's been there, plus hands-on help with AI coding tools.",
    format: 'One-off sessions, not retainers.',
    icon: 'academic',
    link: { href: '/services/guidance', label: 'See sessions' },
  },
];

/** Spend categories reviewed in cost-reduction engagements. */
export const spendCategories: ReadonlyArray<{ name: string; detail: string }> = [
  { name: 'Telecom', detail: 'Phone, internet, and mobile contracts that renewed without a second look.' },
  { name: 'Merchant processing', detail: 'Card fees, interchange markups, and statement line items nobody audits.' },
  { name: 'Payroll services', detail: 'Per-employee and per-run fees from providers you outgrew.' },
  { name: 'Insurance', detail: 'Commercial policies benchmarked against current market rates.' },
  { name: 'Utilities', detail: 'Electricity, gas, and waste rates and tariffs.' },
  { name: 'Supplies', detail: 'Office, janitorial, and packaging spend spread across vendors.' },
];

/**
 * How a cost-reduction engagement runs. Timeframes are typical ranges, not
 * promises -- edit them here and both the page and the .md twin follow.
 */
export const costReductionSteps: ReadonlyArray<{
  title: string;
  body: string;
  when: string;
}> = [
  {
    title: 'Review',
    body: 'You share recent invoices. I benchmark each category against current market rates and show you where the money is.',
    when: 'Weeks 1–3',
  },
  {
    title: 'Negotiate',
    body: 'I handle the vendors. Nothing changes without your approval, and switching is managed so operations aren’t disrupted.',
    when: 'Weeks 3–8',
  },
  {
    title: 'Save',
    body: 'You keep the savings. My fee is a share of verified savings, and only once they’re realized. No savings, no fee.',
    when: 'Ongoing',
  },
];

/** What a client hands over. Shown on the cost-reduction pages and the Q&A. */
export const dataNeeded: ReadonlyArray<{ title: string; body: string }> = [
  {
    title: 'What to send',
    body: 'Recent invoices and current vendor contracts. An accounts payable or vendor-spend export helps show where to look first.',
  },
  {
    title: 'Which systems it works with',
    body: 'Any accounting, ERP, payroll, or point-of-sale system that can export or print a report. CSV, Excel, and PDF files all work.',
  },
  {
    title: 'What I don’t need',
    body: 'No software to install, no login to your systems, and no financial statements.',
  },
];
