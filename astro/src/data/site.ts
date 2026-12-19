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
    'Independent advisory for boards and executive teams in regulated firms. Enterprise risk, governance and transformation, with specialist AI readiness and oversight.',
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
    num: '1',
    verb: 'Assess',
    name: 'Executive Authority Review',
    stage: 'Exploring and planning',
    stageAsk: 'Help us decide where AI could add the most value and which opportunity to pursue first.',
    question: 'Which initiatives should you prioritise?',
    intro: 'You know the business problem and need to decide where to start. In four weeks, we compare your options, including where AI could help, and give you a recommendation your leadership team can act on.',
    summaryHeading: 'Choose where AI could add the most value',
    summary:
      'You have ideas for using AI and want to decide which opportunity to pursue first. Over four weeks, we weigh those opportunities against business value, risk and readiness.',
    leaveWithLead: 'What you get',
    leaveWith: 'An executive brief on what to pursue first, why it’s worth pursuing and what needs to be in place.',
    deliverableTitle: 'An executive brief in four weeks',
    deliverables: [
      'A ranked set of initiatives, with a recommendation on what to start and what to defer.',
      'The reasons for each priority, based on strategic fit, expected value, cost, risk and readiness.',
      'The assumptions to test, what needs to be in place and who has the authority to decide.',
    ],
    processTitle: 'How the review works',
    processIntro: 'We start with the business problem and compare the options against your strategic goals. Where there’s comparable industry evidence, we use it to test the case.',
    ordered: true,
    steps: [
      { title: 'Problem', body: 'Define the business problem and what success looks like.' },
      { title: 'Strategy', body: 'Check how each option supports your priorities.' },
      { title: 'Value and risk', body: 'Compare expected value, cost and risk. Make early estimates and assumptions explicit.' },
      { title: 'Readiness', body: 'Identify what needs to be in place and who decides.' },
    ],
  },
  {
    slug: 'architect',
    num: '2',
    verb: 'Architect',
    name: 'Decision Architecture & Oversight Design',
    stage: 'Implementing and transforming',
    stageAsk: 'Help us move our pilots into production with clear ownership, approvals and oversight.',
    question: 'How do you deliver the change within your risk appetite?',
    intro: 'You’ve chosen a direction. Whether you’re redesigning risk oversight or moving an AI pilot into production, we work out what has to change in your operating model so your teams can deliver it.',
    summaryHeading: 'Move AI pilots into production with clear ownership',
    summary:
      'You’re ready to put AI to work. We design the roles, decision rights and approval routes that support the move into production.',
    leaveWithLead: 'You leave with',
    leaveWith: 'a practical design that sets out who decides, what can be delegated and when leaders can step in.',
    deliverableTitle: 'An operating model and delivery plan',
    deliverables: [
      'Roles, workflows and controls that make clear who owns the benefits and risks, who decides and what can be delegated.',
      'A plan for the skills, capacity and changes in day-to-day work your teams need to deliver.',
      'Clear escalation and intervention routes, with the evidence leaders need to track progress and oversight.',
    ],
    processTitle: 'How we design for delivery',
    processIntro: 'We turn your risk appetite into practical limits, controls and decisions. Where AI agents can act on their own, we define what they can do, when they must defer and who can step in.',
    ordered: true,
    steps: [
      { title: 'Map the work', body: 'See how decisions are made, where risks arise and where concerns could get stuck.' },
      { title: 'Design the changes', body: 'Agree roles, workflows and controls that keep delivery within risk appetite.' },
      { title: 'Prepare teams to act', body: 'Set out what teams need to learn and practise, and what evidence leaders will review.' },
    ],
  },
  {
    slug: 'advise',
    num: '3',
    verb: 'Advise',
    name: 'Strategic Executive Advisory',
    stage: 'Scaling and evolving',
    stageAsk: 'Help us decide where to expand AI use, what to delegate and how to oversee it.',
    question: 'What should you ask the board to approve, and on what conditions?',
    intro: 'You’re asking the board to commit funding or resources, such as moving from an AI pilot to wider rollout. We help you turn the proposed initiatives into a recommendation the board can approve, attach conditions to and review.',
    summaryHeading: 'Decide where to scale AI next',
    summary:
      'You’re ready to build on what works. We provide independent counsel as you decide where to expand, what to delegate and how to oversee it.',
    leaveWithLead: 'You get',
    leaveWith: 'executive challenge as decisions arise and board-ready briefings on major decisions.',
    deliverableTitle: 'A board-ready recommendation',
    deliverables: [
      'What to approve, in what order and how each initiative supports your strategic goals.',
      'The alternatives, including deferring or rolling out in stages, and what other work the investment could displace.',
      'The evidence behind the expected value and cost, with projected ROI where the evidence supports it and the assumptions that could change it.',
      'The risks the board is being asked to accept, how they compare with risk appetite, and the governance, controls, skills and capacity you need to deliver.',
      'Who owns delivery and the benefits, what the board reviews next, and when to expand, pause or stop.',
    ],
    processTitle: 'What we work through',
    processIntro: 'We can advise on one board decision or work with your leadership team as decisions arise. Where comparable industry evidence is available, we use it to test the case for investment.',
    ordered: false,
    steps: [
      { title: 'Test the case', body: 'Check the evidence of value, delivery costs and what could change the return.' },
      { title: 'Weigh the options', body: 'Compare the alternatives and set out the risks and conditions for approval.' },
      { title: 'Agree what happens next', body: 'Name the owners, the evidence to bring back and the criteria for expanding, pausing or stopping.' },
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
