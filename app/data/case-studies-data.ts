/**
 * Expense Reduction Coaching case studies.
 *
 * Every figure is copied from the public write-up at `sourceUrl`; don't add a
 * number here that isn't published there. Clients are under NDA, so industry
 * and region only. These are ERC's results: some predate Joe joining in 2026,
 * so copy must not claim them as his own.
 */
export type IndustrySlug = 'manufacturers' | 'hospitality' | '3pl';

export type CaseStudy = {
  slug: string;
  industry: IndustrySlug;
  industryLabel: string;
  client: string;
  /** Region, plus size where it is published. */
  profile: string;
  result: string;
  resultDetail: string;
  /** Only set where the source states it. */
  status?: 'Identified' | 'Implemented';
  reviewed: string;
  changes: readonly string[];
  sourceUrl: string;
};

const RESULTS_URL = 'https://results.erccoach.com/results';

export const caseStudies: readonly CaseStudy[] = [
  {
    slug: 'hotel-motel-operator',
    industry: 'hospitality',
    industryLabel: 'Hospitality',
    client: 'Hotel and motel operator',
    profile: 'Florida, about 130 employees',
    result: '~$165,000 a year',
    resultDetail: 'About 34% of roughly $485,000 in reviewed annual spend.',
    status: 'Identified',
    reviewed: 'Merchant processing, workers’ comp, payroll processing, water',
    changes: [
      'Merchant processing: about $26,500 to $18,500 a month under a competing rate structure.',
      'Workers’ comp: a competing quote about 41% lower.',
      'Payroll processing: a provider about 63% below the incumbent.',
    ],
    sourceUrl: `${RESULTS_URL}/florida-hotel-motel-operator`,
  },
  {
    slug: 'six-location-restaurant-chain',
    industry: 'hospitality',
    industryLabel: 'Hospitality',
    client: '6-location restaurant chain',
    profile: 'South Florida, six locations',
    result: '~$250,000 over 2 years',
    resultDetail: 'About $125,000 a year, with about 4 hours of client time.',
    reviewed: 'Natural gas, frying oil, waste, telecom, payroll taxes',
    changes: [
      'Consolidated six sets of vendor deals and renegotiated at combined volume.',
      'Natural gas down 35%, frying oil 20%, waste 11%, telecom 9%.',
      'No menu changes, staff disruption, or equipment swaps.',
    ],
    sourceUrl: `${RESULTS_URL}/south-florida-restaurant-chain-six-locations`,
  },
  {
    slug: 'electronics-manufacturer',
    industry: 'manufacturers',
    industryLabel: 'Manufacturing',
    client: 'Electronics manufacturer',
    profile: 'Florida',
    result: '~$68,600 a year',
    resultDetail: 'Monthly telecom went from about $10,800 to about $5,100.',
    status: 'Implemented',
    reviewed: 'Internet, landlines, cellphones, freight, office supplies, janitorial',
    changes: [
      'Internet and landlines down about 69%, analog lines about 56%, cellphones about 33%.',
      'Savings were also found in freight, office supplies, and janitorial; the client chose to keep those vendors.',
    ],
    sourceUrl: `${RESULTS_URL}/florida-electronics-manufacturer`,
  },
  {
    slug: 'napkin-tissue-manufacturer',
    industry: 'manufacturers',
    industryLabel: 'Manufacturing',
    client: 'Napkin and tissue manufacturer',
    profile: 'South Florida',
    result: '~$41,000 a year',
    resultDetail: 'Plus a one-time utility tax refund of about $8,300.',
    reviewed: 'Raw paper stock, waste, packaging, telecom, utilities',
    changes: [
      'Raw paper stock down about 21%, worth about $31,000 a year, at the same specs.',
      'Waste removal down about 28%, telecom about 17%, packaging about 10%.',
      'A utility sales-tax exemption filing triggered the refund.',
    ],
    sourceUrl: `${RESULTS_URL}/south-florida-napkin-tissue-manufacturer`,
  },
  {
    slug: 'two-state-3pl-trucking',
    industry: '3pl',
    industryLabel: 'Logistics',
    client: '3PL and trucking operator',
    profile: 'Two states, two operating companies',
    result: '~$16,000 a year',
    resultDetail: 'About 21% lower overall. Two of five categories were already priced right and left alone.',
    reviewed: 'PEO and workers’ comp, merchant processing, office supplies, waste, health insurance',
    changes: [
      'PEO and workers’ comp down 20% at the same service level.',
      'Merchant processing down 25% after moving to interchange-plus pricing.',
      'Office supplies down 17%. Waste and health insurance stayed with the incumbents.',
    ],
    sourceUrl: `${RESULTS_URL}/two-state-3pl-trucking`,
  },
];

export const caseStudiesNote =
  'These are Expense Reduction Coaching engagements, some from before Joe became a partner. Figures are rounded, and clients are kept confidential.';

export const allCaseStudiesUrl = 'https://results.erccoach.com/';

export function caseStudiesFor(industry?: IndustrySlug): readonly CaseStudy[] {
  return industry ? caseStudies.filter((c) => c.industry === industry) : caseStudies;
}
