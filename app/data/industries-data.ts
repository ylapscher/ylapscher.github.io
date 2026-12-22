import type { IndustrySlug } from './case-studies-data';
import type { FaqId } from './faq-data';

/** Landing pages under /services/cost-reduction/. Also feeds the .md twins. */
export type Industry = {
  slug: IndustrySlug;
  /** Short name for links. */
  name: string;
  metaTitle: string;
  metaDescription: string;
  title: string;
  /** The direct answer to the search, readable on its own. */
  lead: string;
  whoTitle: string;
  who: string;
  review: ReadonlyArray<{ name: string; detail: string }>;
  faqIds: readonly FaqId[];
};

export const industries: readonly Industry[] = [
  {
    slug: 'manufacturers',
    name: 'Manufacturers',
    metaTitle: 'Contingency cost reduction consultant for manufacturers',
    metaDescription:
      'Indirect expense review for $10M–$100M manufacturers: utilities, telecom, payroll, waste, insurance, and supplies. No upfront fee, and no savings, no fee.',
    title: 'Contingency cost reduction for manufacturers',
    lead: 'I’m a contingency cost reduction consultant for $10M–$100M manufacturers. I review indirect expenses like utilities, payroll processing, telecom, and supplies, then negotiate them down. There’s no upfront fee, and if there are no savings, you pay nothing.',
    whoTitle: 'For the CFO whose team watches materials and labor',
    who: 'Manufacturers track direct costs closely. Overhead gets less attention: contracts renew, rates creep, and each plant or department picks its own vendors. That’s the spend I look at, so production, specs, and output stay as they are.',
    review: [
      { name: 'Utilities', detail: 'Electricity, gas, and water rates, plus sales-tax exemptions you may not have filed for.' },
      { name: 'Waste and recycling', detail: 'Hauling rates, container sizes, and pickup schedules.' },
      { name: 'Telecom', detail: 'Internet, cellphones, and old analog lines that are still being billed.' },
      { name: 'Payroll and workers’ comp', detail: 'Processing fees and premiums compared with competing quotes.' },
      { name: 'Freight and packaging', detail: 'Freight rates and packaging bought from several suppliers.' },
      { name: 'Supplies', detail: 'Office, janitorial, and shop supplies spread across vendors.' },
    ],
    faqIds: ['fee', 'data', 'vendors', 'time'],
  },
  {
    slug: 'hospitality',
    name: 'Hospitality groups',
    metaTitle: 'Hospitality group cost reduction, no savings no fee',
    metaDescription:
      'Free savings review for hotel and restaurant groups: merchant processing, telecom, payroll, insurance, waste, and utilities. You pay only after savings are realized.',
    title: 'Cost reduction for hotel and restaurant groups',
    lead: 'I offer hotel and restaurant groups a savings review on merchant processing, telecom, payroll, insurance, waste, and utilities. The review costs nothing. The fee is a share of verified savings, charged only after they’re realized.',
    whoTitle: 'For groups that buy like separate locations',
    who: 'Hospitality groups often grow one property at a time, and each one brings its own vendors and contracts. Putting those invoices side by side shows where the group should be buying at combined volume. Guests, menus, and staff routines aren’t affected.',
    review: [
      { name: 'Merchant processing', detail: 'Card rates, markups, and monthly fees across every location.' },
      { name: 'Payroll and workers’ comp', detail: 'Per-employee processing fees and premiums compared with competing quotes.' },
      { name: 'Water and sewer', detail: 'The two charges looked at separately, since sewer can be the larger one.' },
      { name: 'Gas and electricity', detail: 'Rates negotiated for the group instead of one site at a time.' },
      { name: 'Waste and frying oil', detail: 'Pickup schedules, container sizes, and pricing.' },
      { name: 'Telecom', detail: 'Phone and internet carriers consolidated across properties.' },
    ],
    faqIds: ['fee', 'time', 'vendors', 'data'],
  },
  {
    slug: '3pl',
    name: '3PLs',
    metaTitle: 'No savings, no fee expense review for 3PLs',
    metaDescription:
      'Expense review for third-party logistics companies: workers’ comp, insurance, utilities, telecom, and merchant processing. No consultant fee upfront; no savings, no fee.',
    title: 'No-savings, no-fee expense review for 3PLs',
    lead: 'I help $10M–$100M third-party logistics companies cut vendor costs on insurance, utilities, telecom, and labor overhead without paying a consultant upfront. The fee is a share of verified savings. No savings, no fee.',
    whoTitle: 'For operators running on thin margins',
    who: 'In a 3PL, labor overhead can outweigh the costs that get the most attention, such as fuel. PEO fees, workers’ comp, and insurance deserve the same scrutiny as a carrier rate. If a category is already priced well, I’ll say so and leave it alone.',
    review: [
      { name: 'PEO and workers’ comp', detail: 'Administration fees and premiums for driver and warehouse teams.' },
      { name: 'Insurance', detail: 'Commercial policies compared with current market rates.' },
      { name: 'Telecom', detail: 'Driver and warehouse mobile plans, phones, and internet.' },
      { name: 'Utilities', detail: 'Electricity and gas rates for warehouse space.' },
      { name: 'Merchant processing', detail: 'Card fees, including whether interchange-plus pricing would cost less.' },
      { name: 'Supplies and waste', detail: 'Packaging, office supplies, and hauling contracts.' },
    ],
    faqIds: ['fee', 'data', 'time', 'vendors'],
  },
];

export function getIndustry(slug: string): Industry | undefined {
  return industries.find((industry) => industry.slug === slug);
}

/** The explainer page for "how do no-savings-no-fee consultants work". */
export const contingencyFees = {
  path: '/services/cost-reduction/contingency-fees',
  name: 'How contingency fees work',
  metaTitle: 'How no savings, no fee consultants work',
  metaDescription:
    'How contingency expense reduction works: setting a baseline, verifying savings, when the fee starts, and what to ask any no-savings-no-fee consultant.',
  title: 'How contingency cost reduction works: no savings, no fee',
  lead: 'A contingency cost reduction consultant reviews your indirect spend at no upfront cost, negotiates lower prices, and takes an agreed share of the savings that actually show up. If nothing is saved, you owe nothing.',
  steps: [
    {
      title: 'Agree on a baseline',
      body: 'Recent invoices set the starting point for each category: what you pay today, for what service. Both sides agree on it before anything changes.',
    },
    {
      title: 'Approve the changes',
      body: 'You see each recommendation with its expected savings and decide whether to go ahead. Nothing changes without your approval.',
    },
    {
      title: 'Verify the savings',
      body: 'New invoices are compared with the baseline. One-time credits and changes in volume are taken out, so the fee reflects lower prices and not a slow month.',
    },
    {
      title: 'Pay from what you saved',
      body: 'The fee starts only once savings are realized. It’s a share of money you were already spending, for a period set in the agreement.',
    },
  ],
  shareTitle: 'What share do consultants take?',
  share:
    'It varies by firm and agreement, and the percentage alone doesn’t tell you the cost. How long the fee runs and which savings count matter just as much. I don’t publish my share here; I’ll go through it on the intro call.',
  questions: [
    'What percentage do you take, and for how many months?',
    'How is the baseline set, and who signs off on it?',
    'Which savings count toward the fee?',
    'How are volume changes and one-time credits handled?',
    'Is there a retainer, minimum term, or cancellation fee?',
    'Do vendors pay you anything?',
  ],
  faqIds: ['process', 'data', 'vendors', 'fit'],
} as const;

/** Every cost-reduction subpage, for navigation, the sitemap, and llms.txt. */
export const costReductionPages: ReadonlyArray<{ path: string; name: string; summary: string }> = [
  ...industries.map((industry) => ({
    path: `/services/cost-reduction/${industry.slug}`,
    name: industry.name,
    summary: industry.metaDescription,
  })),
  {
    path: contingencyFees.path,
    name: contingencyFees.name,
    summary: contingencyFees.metaDescription,
  },
];
