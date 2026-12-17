export type Experience = {
  role: string;
  company: string;
  duration: string;
  achievements: string[];
  image?: {
    src: string;
    alt: string;
  };
  link?: string;
};

export type Initiative = {
  title: string;
  description: string;
  image?: {
    src: string;
    alt: string;
  };
  link: string;
};

export type Skill = {
  name: string;
  level: 1 | 2 | 3 | 4;
  category: 'Product Management' | 'Leadership & Collaboration' | 'Technical Skills' | 'Languages';
};

/**
 * The hero's measurement rail. This is the real chronology, not decoration --
 * it puts the eight-role arc above the fold, where the Experience accordion
 * below currently hides it behind `defaultOpen={false}`.
 *
 * Company names only: at eight stops across the container each label gets
 * roughly 137px, so anything longer truncates.
 */
export const career: ReadonlyArray<{
  year: string;
  company: string;
  current?: boolean;
}> = [
  { year: '2013', company: 'P&G' },
  { year: '2015', company: 'Macro' },
  { year: '2016', company: 'GE' },
  { year: '2020', company: 'Citrix' },
  { year: '2022', company: 'Raistone' },
  { year: '2024', company: 'Transcard' },
  { year: '2025', company: 'Tienda Pago' },
  { year: '2026', company: 'ERC', current: true },
] as const;

/**
 * "What I'm doing now" on the homepage. Bump `nowUpdated` when the list
 * changes; it's shown so readers know how fresh it is.
 */
export const nowUpdated = 'December 2026';

export const now: ReadonlyArray<{ label: string; text: string; href?: string }> = [
  {
    label: 'Work',
    text: 'Partner at Expense Reduction Coaching, finding savings for $10M–$100M operators.',
    href: '/services/cost-reduction',
  },
  {
    label: 'Building',
    text: 'Taking a few fractional product and website projects.',
    href: '/portfolio',
  },
  {
    label: 'Giving back',
    text: 'Volunteering with the Adaptive Climbing Group in northern New Jersey.',
    href: 'https://www.adaptiveclimbinggroup.org/northern-new-jersey',
  },
  {
    label: 'Off the clock',
    text: 'Jazz piano, hot yoga, improv, and the occasional haircut.',
    href: '/hobbies',
  },
];

export const experiences: Experience[] = [
  {
    role: 'Partner',
    company: 'Expense Reduction Coaching',
    duration: '2026 – Present',
    achievements: [
      'Finds savings in telecom, payments, payroll, insurance, and utilities for $10M–$100M operators. No savings, no fee.',
    ],
    image: {
      src: '/images/companies/erc.png',
      alt: 'Expense Reduction Coaching',
    },
  },
  {
    role: 'Chief Product Officer',
    company: 'Tienda Pago',
    duration: '2025 – 2026',
    achievements: [
      'Owned product, growth, and marketing for a LATAM fintech lending to bodegas.',
    ],
    image: {
      src: '/images/companies/tp.png',
      alt: 'Tienda Pago',
    },
  },
  {
    role: 'Senior Product Manager',
    company: 'Transcard',
    duration: '2024 – 2025',
    achievements: [
      'Led the launch of a payments platform that moves businesses off paper checks.',
    ],
    image: {
      src: '/images/companies/transcard.png',
      alt: 'Transcard Logo',
    },
  },
  {
    role: 'Senior Product Manager',
    company: 'Raistone',
    duration: '2022 – 2024',
    achievements: [
      'Second product hire. Shipped working-capital products from zero to customers.',
    ],
    image: {
      src: '/images/companies/raistone.png',
      alt: 'RaiStone Logo',
    },
  },
  {
    role: 'Product Manager',
    company: 'Citrix',
    duration: '2020 – 2021',
    achievements: [
      'First PM role. Prioritization, roadmaps, stakeholders, and a lot of remote desktops.',
    ],
    image: {
      src: '/images/companies/citrix.png',
      alt: 'Citrix Logo',
    },
    link: 'https://medium.com/@ylapscher/preview-system-log-for-the-citrix-cloud-platform-citrix-blogs-8306e408ef76',
  },
  {
    role: 'Software Engineer',
    company: 'General Electric',
    duration: '2016 – 2020',
    achievements: [
      'IT Leadership Program: four rotations across NY, Maine, New Orleans, and Atlanta.',
    ],
    image: {
      src: '/images/companies/ge.png',
      alt: 'GE Logo',
    },
    link: 'https://careers.gevernova.com/global/en/lp-dtlp',
  },
  {
    role: 'Founder',
    company: 'Macro Excellence',
    duration: '2015',
    achievements: [
      'Founded, ran, and sold a consulting shop that automated business processes.',
    ],
    image: {
      src: '/images/initiatives/macro.png',
      alt: 'Macro Excellence',
    },
    link: 'https://youtu.be/wmdxsiGG1rM?si=lu834SDaqkz8qTuu',
  },
  {
    role: 'Intern',
    company: 'Procter & Gamble',
    duration: '2013 – 2015',
    achievements: [
      'Four internships cutting market-research costs and automating reporting in Excel VBA.',
    ],
    image: {
      src: '/images/companies/pg.png',
      alt: 'P&G Logo',
    },
  },
];

export const initiatives: Initiative[] = [
  {
    title: 'Adaptive Climbing',
    description:
      'Started a new chapter with the Adaptive Climbing Group focusing on making rock climbing accessible to people with disabilities',
    image: {
      src: '/images/initiatives/climbing.webp',
      alt: 'Adaptive Climbing',
    },
    link: 'https://www.adaptiveclimbinggroup.org/northern-new-jersey',
  },
];

export const skills: Skill[] = [
  { name: 'Product Launch & Planning', level: 4, category: 'Product Management' },
  { name: 'Roadmapping & Prioritization', level: 4, category: 'Product Management' },
  { name: 'Product Strategy', level: 3, category: 'Product Management' },
  { name: 'Customer Journey Mapping', level: 3, category: 'Product Management' },
  { name: 'Backlog Management', level: 3, category: 'Product Management' },
  { name: 'Team Building & Leadership', level: 4, category: 'Leadership & Collaboration' },
  { name: 'Stakeholder Engagement', level: 3, category: 'Leadership & Collaboration' },
  { name: 'Cross-functional Collaboration', level: 3, category: 'Leadership & Collaboration' },
  { name: 'Project & Vendor Management', level: 3, category: 'Leadership & Collaboration' },
  { name: 'API and Integrations', level: 4, category: 'Technical Skills' },
  { name: 'Product Analytics', level: 3, category: 'Technical Skills' },
  { name: 'Agile Methodologies', level: 3, category: 'Technical Skills' },
  { name: 'Programming', level: 3, category: 'Technical Skills' },
  { name: 'Databases', level: 3, category: 'Technical Skills' },
  { name: 'Spanish', level: 4, category: 'Languages' },
];
