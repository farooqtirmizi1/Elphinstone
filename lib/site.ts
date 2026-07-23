export const site = {
  name: "Elphinstone",
  legalName: "Elphinstone Retirement Services",
  formerName: "Flexible Benefits Systems, Inc. (FBSI)",
  founded: 1993,
  tagline: "Retirement plans, administered with intention.",
  description:
    "Elphinstone is a third party administrator and recordkeeper for qualified retirement plans — pairing three decades of fiduciary discipline with modern service for plan sponsors and their advisors.",
  email: "hello@elphinstone.com",
  phone: "(800) 555-0139",
  phoneHref: "tel:+18005550139",
  address: {
    line1: "One Meridian Plaza, Suite 1200",
    city: "Denver",
    state: "CO",
    zip: "80202",
  },
  social: {
    linkedin: "https://www.linkedin.com/",
  },
} as const;

export const nav = [
  { label: "Services", href: "/services/" },
  { label: "About", href: "/about/" },
  { label: "Contact", href: "/contact/" },
] as const;

export type Service = {
  slug: string;
  title: string;
  summary: string;
  points: string[];
  icon:
    | "administration"
    | "recordkeeping"
    | "design"
    | "compliance"
    | "payroll"
    | "fiduciary";
};

export const services: Service[] = [
  {
    slug: "third-party-administration",
    title: "Third Party Administration",
    summary:
      "End-to-end administration for qualified plans — so the day-to-day runs quietly in the background and stays firmly within the rules.",
    points: [
      "Annual plan valuations and Form 5500 preparation",
      "Nondiscrimination, coverage, and top-heavy testing",
      "Contribution calculations and allocation reporting",
      "Distribution, loan, and hardship processing",
    ],
    icon: "administration",
  },
  {
    slug: "daily-recordkeeping",
    title: "Daily Recordkeeping",
    summary:
      "Accurate, daily-valued recordkeeping with clear participant and sponsor access to balances, activity, and statements.",
    points: [
      "Daily-valued participant accounts",
      "Sponsor and participant web portals",
      "Trustee, custodian, and investment integration",
      "On-demand statements and reporting",
    ],
    icon: "recordkeeping",
  },
  {
    slug: "plan-design",
    title: "Plan Design & Consulting",
    summary:
      "Plans built around real goals — structured to reward the right people, control cost, and adapt as the business changes.",
    points: [
      "401(k), profit sharing, and cash balance design",
      "Safe harbor and new comparability strategies",
      "Plan document drafting and restatements",
      "Merger, acquisition, and conversion support",
    ],
    icon: "design",
  },
  {
    slug: "compliance",
    title: "Compliance & Governance",
    summary:
      "Rigorous, proactive compliance that keeps plans qualified and sponsors confident through every filing season and audit.",
    points: [
      "ERISA and IRS compliance monitoring",
      "Audit support and correction programs (EPCRS)",
      "Required notices and disclosures",
      "Full fee and revenue transparency",
    ],
    icon: "compliance",
  },
  {
    slug: "payroll-integration",
    title: "Payroll Integration",
    summary:
      "Direct connections to leading payroll platforms remove manual files, reconcile faster, and cut down on costly errors.",
    points: [
      "180° and 360° payroll integrations",
      "Automated contribution and census feeds",
      "Reconciliation and error resolution",
      "Support across major payroll providers",
    ],
    icon: "payroll",
  },
  {
    slug: "fiduciary-support",
    title: "Fiduciary Support",
    summary:
      "Practical guidance and documentation that help sponsors meet their fiduciary duties without carrying the whole burden alone.",
    points: [
      "Fiduciary process documentation",
      "Committee and governance support",
      "Participant education and enrollment",
      "Coordination with your trusted advisor",
    ],
    icon: "fiduciary",
  },
];

export const stats = [
  { value: "1993", label: "Serving plan sponsors since" },
  { value: "30+", label: "Years of fiduciary experience" },
  { value: "100%", label: "Fee & revenue transparency" },
  { value: "1:1", label: "Named service team per plan" },
];

export const values = [
  {
    title: "Relationships first",
    body: "We were built to develop strong, long-term relationships through genuine attention to each client's needs — not transaction volume.",
  },
  {
    title: "Service on your terms",
    body: "You determine the level of service you want from us. We flex around your advisors and internal team rather than replacing them.",
  },
  {
    title: "Radical transparency",
    body: "Full disclosure of every fee and revenue source tied to your plan. No surprises, no hidden economics — ever.",
  },
  {
    title: "Quiet competence",
    body: "Deep technical expertise applied so the complexity stays with us and the confidence stays with you.",
  },
];

export const process = [
  {
    step: "01",
    title: "Discovery",
    body: "We learn your business, workforce, and goals — and review your existing plan and providers with fresh eyes.",
  },
  {
    step: "02",
    title: "Design",
    body: "We model plan structures that reward the right people and control cost, then document them precisely.",
  },
  {
    step: "03",
    title: "Transition",
    body: "We coordinate the conversion with your advisor, custodian, and payroll — minimizing disruption for participants.",
  },
  {
    step: "04",
    title: "Ongoing partnership",
    body: "Your named team handles administration, compliance, and reporting, and stays reachable when questions arise.",
  },
];
