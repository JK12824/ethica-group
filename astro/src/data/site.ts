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
    'Independent advisory for boards and executive teams in regulated firms. Decide where to use AI, design oversight and scale with clear accountability.',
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
    stage: 'Exploring and planning',
    stageAsk: 'Help us decide where AI could add the most value and which opportunity to pursue first.',
    question: 'You know the business problem. What should you prioritise, and where could AI help?',
    intro:
      'You have a business problem to solve. In four weeks, we compare your options by strategic fit, business value, risk and readiness, then recommend where to start and clarify who has the authority to decide.',
    summaryHeading: 'Choose where AI could add the most value',
    summary:
      'You have ideas for using AI and want to decide which opportunity to pursue first. Over four weeks, we weigh those opportunities against business value, risk and readiness.',
    leaveWithLead: 'What you get',
    leaveWith: 'An executive brief on what to pursue first, why it’s worth pursuing and what needs to be in place.',
    deliverableTitle: 'An executive brief in four weeks',
    deliverables: [
      'A recommendation on what to prioritise and why.',
      'The trade-offs, risks and measures of success.',
      'What needs to be in place and who needs to decide.',
    ],
    processTitle: 'How the review works',
    processIntro: 'We start with the business problem and compare your options before recommending where to start.',
    ordered: true,
    steps: [
      { title: 'Problem', body: 'Define the problem and what success looks like.' },
      { title: 'Strategy', body: 'Check how it fits your priorities.' },
      { title: 'Value and risk', body: 'Compare the benefits and risks of each option.' },
      { title: 'Readiness', body: 'Agree what you need in place and who decides.' },
    ],
  },
  {
    slug: 'architect',
    num: '02',
    verb: 'Architect',
    name: 'Decision Architecture & Oversight Design',
    stage: 'Implementing and transforming',
    stageAsk: 'Help us move our pilots into production with clear ownership, approvals and oversight.',
    question: 'You’ve set the direction. What needs to change so your teams can deliver it?',
    intro:
      'Whether you’re redesigning risk oversight or moving an AI pilot into production, we work out what needs to change in your operating model, controls and team capabilities.',
    summaryHeading: 'Move AI pilots into production with clear ownership',
    summary:
      'You’re ready to put AI to work. We design the roles, decision rights and approval routes that support the move into production.',
    leaveWithLead: 'You leave with',
    leaveWith: 'a practical design that sets out who decides, what can be delegated and when leaders can step in.',
    deliverableTitle: 'An operating model your teams can put into practice',
    deliverables: [
      'Roles, responsibilities and decision rights your teams can use.',
      'Workflows, controls and approval routes for the change.',
      'A plan for preparing teams and making escalation and intervention work in practice.',
    ],
    processTitle: 'How we design for delivery',
    processIntro:
      'We map how work gets done today, agree what needs to change and help your teams prepare for it. For example, when an AI agent can act on its own, we define what it can do, when it must defer and who can step in.',
    ordered: true,
    steps: [
      { title: 'Map the work', body: 'See how decisions are made, how risks are managed and where a concern could get stuck.' },
      { title: 'Design the changes', body: 'Agree roles, workflows, controls and how concerns reach someone with authority to act.' },
      { title: 'Prepare teams to act', body: 'Set out what teams need to learn, practise and put in place before the change goes live.' },
    ],
  },
  {
    slug: 'advise',
    num: '03',
    verb: 'Advise',
    name: 'Strategic Executive Advisory',
    stage: 'Scaling and evolving',
    stageAsk: 'Help us decide where to expand AI use, what to delegate and how to oversee it.',
    question: 'Your board needs to decide whether to expand AI use. What should it weigh before committing?',
    intro:
      'Bring a specific decision about growth, delegation or oversight. I help you test the assumptions, weigh the trade-offs and clarify what would need to be true before you commit. We can focus on one decision or work together as decisions arise.',
    summaryHeading: 'Decide where to scale AI next',
    summary:
      'You’re ready to build on what works. I provide independent counsel as you decide where to expand, what to delegate and how to oversee it.',
    leaveWithLead: 'You get',
    leaveWith: 'executive challenge as decisions arise and board-ready briefings on major decisions.',
    deliverableTitle: 'An independent view before you commit',
    deliverables: [
      'An independent assessment of the options, risks and trade-offs.',
      'A recommendation on whether to proceed and what oversight to put in place.',
      'A board-ready briefing for major decisions.',
    ],
    processTitle: 'What we work through',
    processIntro:
      'For a decision such as expanding an AI pilot, we look at where there’s evidence of value, what authority to delegate and when people should step in.',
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
    question: 'Who has the authority to act?',
    items: [
      {
        title: 'Responsibility without authority',
        body: 'I examine how decision rights and organisational culture can leave people accountable for AI decisions they have little power to influence.',
      },
    ],
    service: 'assess',
  },
  {
    id: 'accountability',
    label: 'Accountability',
    question: 'Who answers to the people affected?',
    items: [
      {
        title: 'Who answers to the people affected?',
        body: 'I study how responsibility is determined when an AI decision harms a customer and teams, suppliers and systems all play a part.',
      },
    ],
    service: 'advise',
  },
  {
    id: 'decision-architecture',
    label: 'Decision architecture',
    question: 'Can leaders act on what risk teams see?',
    items: [
      {
        title: 'Decision architecture',
        body: 'I examine how decision rights and access to information help executives act on emerging risks.',
      },
      {
        title: 'Three-layer architecture',
        body: 'My three-layer framework examines how board oversight, executive authority and risk culture work together.',
      },
    ],
    service: 'architect',
  },
] as const;

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug)!;
