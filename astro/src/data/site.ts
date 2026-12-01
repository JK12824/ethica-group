import type { ImageMetadata } from 'astro';
import afterTheMagic from '../assets/appearances/after-the-magic-logo.png';
import expo from '../assets/appearances/expo.jpg';
import fintech from '../assets/appearances/fintech-connect-2026.jpg';
import gaea from '../assets/appearances/gaea.jpg';
import berlin from '../assets/appearances/genai-berlin-2026.jpg';
import shenzhen from '../assets/appearances/genai-shenzhen-logo.png';
import humans from '../assets/appearances/humans.jpg';
import obe from '../assets/appearances/open-banking-expo-logo.png';
import hive from '../assets/appearances/retail-hive-2026.jpg';
import zurich from '../assets/appearances/zurich-2026-432.jpg';

export const site = {
  name: 'Ethica Group',
  legalName: 'Ethica Group Ltd',
  calendly: 'https://calendly.com/joanna-ethicagroup/20-min-intro-with-dr-joanna-michalska',
  email: 'joanna@ethicagroup.ai',
  linkedin: 'https://www.linkedin.com/in/drjoannamichalska/',
  description:
    'Independent AI advisory for boards and executive teams in regulated firms. Decide where to use AI, design oversight and scale with clear accountability.',
};

export const nav = [
  { href: '/services/', label: 'Services' },
  { href: '/about/', label: 'About' },
  { href: '/research/', label: 'Research' },
];

export type Service = {
  slug: 'assess' | 'architect' | 'advise';
  num: string;
  verb: string;
  name: string;
  stage: string;
  stageAsk: string;
  question: string;
  intro: string;
  summaryHeading: string;
  summary: string;
  leaveWithLead: string;
  leaveWith: string;
  deliverableTitle: string;
  deliverables: string[];
  processTitle: string;
  processIntro: string;
  ordered: boolean;
  steps: { title: string; body: string }[];
};

export const services: Service[] = [
  {
    slug: 'assess',
    num: '01',
    verb: 'Assess',
    name: 'Executive Authority Review',
    stage: 'We’re exploring AI',
    stageAsk: 'Help us decide where AI could add the most value and which opportunity to pursue first.',
    question: 'Which AI opportunity should we pursue first?',
    intro:
      'You have ideas for using AI and want to know where it could add the most value. The Executive Authority Review helps you choose where to start and what needs to be in place before you proceed.',
    summaryHeading: 'Choose where AI could add the most value',
    summary:
      'You have ideas for using AI and want to decide which opportunity to pursue first. Over four weeks, we weigh those opportunities against business value, risk and readiness.',
    leaveWithLead: 'You leave with',
    leaveWith: 'a board briefing on what to pursue, what needs to be in place and who needs to decide.',
    deliverableTitle: 'A board briefing in four weeks',
    deliverables: [
      'A prioritised view of which AI uses to pursue or defer.',
      'The ownership and oversight each priority needs before it proceeds.',
      'A board briefing on what to address first and who needs to decide.',
    ],
    processTitle: 'How the review works',
    processIntro:
      'We assess proposed uses against business value, risk and organisational readiness. Where AI is already in use, we also look at who makes decisions today and where ownership or oversight could improve.',
    ordered: true,
    steps: [
      { title: 'Review AI opportunities', body: 'Weigh business value, risk and readiness.' },
      { title: 'Agree priorities', body: 'Identify which uses to pursue and what must be in place.' },
      { title: 'Brief the board', body: 'Set out the decisions, owners and next steps.' },
    ],
  },
  {
    slug: 'architect',
    num: '02',
    verb: 'Architect',
    name: 'Decision Architecture & Oversight Design',
    stage: 'We’re implementing AI',
    stageAsk: 'Help us move our pilots into production with clear ownership, approvals and oversight.',
    question: 'What do we need in place to move our pilots into production?',
    intro:
      'You’re ready to put AI to work. Agreeing roles and approval routes before launch gives teams a clear path to production and leaders a way to intervene when needed.',
    summaryHeading: 'Move AI pilots into production with clear ownership',
    summary:
      'You’re ready to put AI to work. We design the roles, decision rights and approval routes that support the move into production.',
    leaveWithLead: 'You leave with',
    leaveWith: 'a practical design that sets out who decides, what can be delegated and when leaders can step in.',
    deliverableTitle: 'A design for ownership and oversight',
    deliverables: [
      'A board-ready design that sets out who owns material decisions.',
      'Clear roles and approval routes for teams putting AI into production.',
      'Agreed delegation, escalation and intervention rights.',
    ],
    processTitle: 'How a concern reaches a decision',
    processIntro:
      'We map how decisions are made and design the roles, reporting lines and escalation routes needed for live use. For AI agents, we define what they can decide, when they must defer and who can stop them.',
    ordered: true,
    steps: [
      { title: 'Risk team identifies a concern', body: 'Make sure the right information reaches a decision-maker.' },
      { title: 'Accountable leader makes the call', body: 'Agree who can approve, escalate or pause AI use.' },
      { title: 'Team acts', body: 'Make clear who can intervene and how.' },
    ],
  },
  {
    slug: 'advise',
    num: '03',
    verb: 'Advise',
    name: 'Strategic Executive Advisory',
    stage: 'We’re scaling AI',
    stageAsk: 'Help us decide where to expand AI use, what to delegate and how to oversee it.',
    question: 'Where should we scale next, what can we delegate, and how will we oversee it?',
    intro:
      'You’re ready to build on what works. As AI moves into more decisions and workflows, leaders need to agree where to expand and what oversight to carry forward.',
    summaryHeading: 'Decide where to scale AI next',
    summary:
      'You’re ready to build on what works. I provide independent counsel as you decide where to expand, what to delegate and how to oversee it.',
    leaveWithLead: 'You get',
    leaveWith: 'executive challenge as decisions arise and board-ready briefings on major decisions.',
    deliverableTitle: 'Independent advice as decisions arise',
    deliverables: [
      'Independent challenge on where and when to expand AI use.',
      'Guidance on delegation, human oversight and when to intervene.',
      'Board-ready briefings on major decisions.',
    ],
    processTitle: 'Three decisions we work through',
    processIntro:
      'Joanna provides independent executive counsel as decisions arise. She helps leadership test assumptions about rollout, weigh business value and risk, and decide how much authority to delegate.',
    ordered: false,
    steps: [
      { title: 'Where to scale', body: 'Consider where expansion creates the most value.' },
      { title: 'What to delegate', body: 'Set the boundaries of authority given to AI.' },
      { title: 'When to intervene', body: 'Review what warrants escalation or intervention.' },
    ],
  },
];

export const affiliations = [
  { href: 'https://www.hsbc.com/', name: 'HSBC', src: '/assets/affiliations/hsbc.svg', mono: false },
  { href: 'https://www.jpmorgan.com/GB/en/about-us', name: 'J.P. Morgan (UK)', src: '/assets/affiliations/jpmorgan.svg', mono: true },
  { href: 'https://www.chase.com/', name: 'Chase (US)', src: '/assets/affiliations/chase.svg', mono: true },
  { href: 'https://www.brunel.ac.uk/about/business-school', name: 'Brunel Business School', src: '/assets/affiliations/brunel.svg', mono: false },
  { href: 'https://www.abertay.ac.uk/', name: 'Abertay University, Dundee', src: '/assets/affiliations/abertay.svg', mono: false },
  { href: 'https://amu.edu.pl/en', name: 'Adam Mickiewicz University, Poznań', src: '/assets/affiliations/poznan.png', mono: false },
];

export const principles = [
  { glyph: '◇', title: 'Independent judgement', body: 'I bring an independent view when teams face competing pressures.' },
  { glyph: '◎', title: 'Authority with accountability', body: 'I make sure the people accountable for a decision have the authority to act on it.' },
  { glyph: '◬', title: 'Early intervention', body: 'I help leaders agree when to escalate, who can step in and what they can do.' },
  { glyph: '↗', title: 'Agility with integrity', body: 'I help teams move at pace with oversight they can use in day-to-day work.' },
];

export type Appearance = {
  href: string;
  title: string;
  event: string;
  image?: ImageMetadata;
  svg?: string;
  svgBg?: string;
  alt?: string;
  fit?: 'cover' | 'contain';
};

export const speaking: Appearance[] = [
  { href: 'https://agenticexpo.ai/speakers', title: 'Agentic Expo 2027', event: 'Olympia London', svg: '/assets/agentic-expo-logo.svg', svgBg: '#15141d' },
  { href: 'https://www.genaishenzhen.com/speakers', title: 'Who Owns the Decision? Authority, Evidence and Time in AI Adoption', event: 'GenAI Shenzhen 2026', image: shenzhen, fit: 'contain' },
  { href: 'https://www.fintechconnect.com/whatson/speakers', title: 'The Burden of Legacy Systems, New Vendor Risk and Today’s Playbook of Digital Transformation', event: 'FinTech Connect 2026', image: fintech },
  { href: 'https://www.linkedin.com/feed/update/urn:li:activity:7529525107011207168/', title: 'Proving the Decision: What Agentic AI Requires of Human Judgement Now', event: 'GenAI London 2026', svg: '/assets/genai-london-logo.svg', svgBg: '#303178' },
  { href: 'https://www.genaiberlin.com/2026/speakers', title: 'You Are Accountable. And What Next?', event: 'GenAI Berlin 2026', image: berlin },
  { href: 'https://www.openbankingexpo.com/uk/agenda/', title: 'Powerhouse Debate: The next three years: What will define success in financial services?', event: 'Open Banking Expo 2026', image: obe, fit: 'contain' },
  { href: 'https://www.thehive-network.com/retail/authority-is-the-infrastructure-of-trust/', title: 'Can you stop the system in time if something goes wrong?', event: 'Retail Tech Leaders · The Retail Hive 2026', image: hive },
  { href: 'https://www.genaizurich.ch/2026/highlights', title: 'Conscious Humans Lead: The Ethical Decision Architecture for Safe GenAI Scaling', event: 'GenAI Zürich 2026', image: zurich, alt: 'Joanna Michalska speaking at GenAI Zürich' },
];

export const podcasts: Appearance[] = [
  { href: 'https://www.afterthemagic.com/p/dr-joanna-michalska-human-awareness', title: 'Human awareness and trust as the foundation for safe, scalable intelligence', event: 'After the Magic', image: afterTheMagic },
  { href: 'https://www.openbankingexpo.com/ondemand/from-open-finance-to-intelligent-finance-why-the-next-innovation-wave-is-about-outcomes-not-products/', title: 'From Open Finance to intelligent finance', event: 'Open Banking Expo', image: expo },
  { href: 'https://humansplus.ai/podcast/joanna-michalska-ai-governance-decision-architectures-accountability-pathways-neuroscience-organizational-transformation-ac-ep36/', title: 'Building AI accountability pathways', event: 'Humans + AI', image: humans },
  { href: 'https://podcasts.apple.com/us/podcast/038-whos-accountable-when-ai-decides-balancing-risk/id1793381890?i=1000735647002', title: 'Who’s accountable when AI decides?', event: 'GAEA Talks', image: gaea },
];

export const research = [
  {
    id: 'authority',
    label: 'Authority',
    question: 'Who can decide and who can step in?',
    items: [
      {
        title: 'Responsibility without authority',
        body: 'Accountability for an AI decision can sit with someone who lacks the power to act. This work examines how decision rights and organisational culture can create or reinforce that gap.',
      },
    ],
    service: 'assess',
  },
  {
    id: 'accountability',
    label: 'Accountability',
    question: 'Who answers when an AI decision harms someone?',
    items: [
      {
        title: 'Who answers to the people affected?',
        body: 'This work looks at who answers when an algorithmic decision harms a customer, and why responsibility can become unclear when decisions span teams, suppliers and AI systems.',
      },
    ],
    service: 'advise',
  },
  {
    id: 'decision-architecture',
    label: 'Decision architecture',
    question: 'How does what risk teams see reach the people who can act?',
    items: [
      {
        title: 'Decision architecture',
        body: 'This work examines how decision rights and access to information need to fit together so executives can act on what risk teams see.',
      },
      {
        title: 'Three-layer architecture',
        body: 'The framework sets out what needs to align at board, executive and risk-culture levels for oversight to work.',
      },
    ],
    service: 'architect',
  },
] as const;

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug)!;
