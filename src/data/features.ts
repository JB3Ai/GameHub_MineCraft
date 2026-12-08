export interface FeaturePillar {
  id: 'play-together' | 'stay-in-control' | 'explore-worlds';
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  releaseStatus: 'In Testing (Cross-Play) · Local Core Verified' | 'Verified in Local Development' | 'Local Java Imports Verified · Catalogue Planned';
  bullets: readonly string[];
}

export interface JourneyStep {
  stepNumber: string;
  title: string;
  description: string;
  statusNote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FEATURE_PILLARS: readonly FeaturePillar[] = [
  {
    id: 'play-together',
    title: 'Play Together',
    subtitle: 'Private family hosting so parents don’t have to mess with routers, port forwarding, or open public lobbies.',
    image: '/assets/gamehub/pillar-play.webp',
    imageAlt: 'South African children smiling together in a Minecraft-inspired voxel world',
    releaseStatus: 'In Testing (Cross-Play) · Local Core Verified',
    bullets: [
      'Invite-only family servers with no random public players.',
      'Local Paper and Bedrock server setups verified in engineering tests.',
      'Mixed Java and Bedrock cloud cross-play is in testing. Universal device support is not promised.',
    ],
  },
  {
    id: 'stay-in-control',
    title: 'Stay in Control',
    subtitle: 'Practical tools for parents to decide who can join, when the world is open, and when play stops.',
    image: '/assets/gamehub/pillar-control.webp',
    imageAlt: 'Parent and child reviewing GameHub family controls together',
    releaseStatus: 'Verified in Local Development',
    bullets: [
      'Parent-owned family space with approved player allowlists.',
      'Playtime windows and instant access removal from one place.',
      'Clear boundary: controls apply to GameHub servers only, alongside Microsoft and device limits.',
    ],
  },
  {
    id: 'explore-worlds',
    title: 'Explore Worlds',
    subtitle: 'Ready-to-play worlds on our roadmap, plus local Java world, resource pack, and datapack imports.',
    image: '/assets/gamehub/pillar-worlds.webp',
    imageAlt: 'Sunlit voxel valley with waterfall and glowing portal',
    releaseStatus: 'Local Java Imports Verified · Catalogue Planned',
    bullets: [
      'Local Java world imports verified; Java resource packs and datapacks locally documented.',
      'Curated world library planned with options to reset or keep your builds.',
      'Automatic Bedrock imports and custom skin installation are not available right now.',
    ],
  },
];

export const HOW_IT_WORKS_STEPS: readonly JourneyStep[] = [
  {
    stepNumber: '01',
    title: 'Set up your family space',
    description:
      'A parent or guardian opens a private GameHub family account as the owner (coming in upcoming beta rounds).',
    statusNote: 'Planned cloud onboarding',
  },
  {
    stepNumber: '02',
    title: 'Choose a world',
    description:
      'Pick a planned GameHub world or bring your own Java Edition world, resource pack, or datapack.',
    statusNote: 'Java local import verified',
  },
  {
    stepNumber: '03',
    title: 'Approve players',
    description:
      'Add only trusted family members and invited friends to your allowlist, with your own playtime rules.',
    statusNote: 'Local enforcement verified',
  },
  {
    stepNumber: '04',
    title: 'Connect through Minecraft',
    description:
      'Everyone joins from their supported Minecraft device once hosted beta access opens.',
    statusNote: 'Waitlist registration open',
  },
];

export const AI_FLOW_STEPS = [
  { step: '01', title: 'Question', detail: 'A parent asks why a world stopped or a pack failed to load.' },
  { step: '02', title: 'Diagnosis', detail: 'Authorized diagnostics check the server logs for the cause.' },
  { step: '03', title: 'Suggested Action', detail: 'GameHub suggests a plain-language fix without server jargon.' },
  { step: '04', title: 'Parent Approval', detail: 'Nothing changes unless the guardian explicitly approves.' },
  { step: '05', title: 'Verified Outcome', detail: 'The approved change runs and shows a clear result.' },
] as const;

export const ISIKOLO_GOVERNANCE_GATES: readonly string[] = [
  'Parent or guardian approval before any child takes part',
  'Strict child privacy protection: no public student leaderboards or data resale',
  'Identity checks for verified school and reward partners',
  'Fraud checks on learning triggers before rewards are issued',
  'Parent-set limits on playtime and how often rewards apply',
  'Formal licensing and partner sign-off before launch',
];

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 'faq-live-now',
    question: 'Can my family host a Minecraft world on GameHub today?',
    answer:
      'Not yet. GameHub is still in development. Core server controls, parent allowlists, and Java world imports work in local tests, while cloud hosting and mixed cross-play are still being tested. Joining the beta waitlist registers your interest without any payment.',
  },
  {
    id: 'faq-imports',
    question: 'Which Minecraft world and pack imports are currently supported?',
    answer:
      'Right now our tested scope covers Java Edition world imports and locally documented Java resource packs and datapacks. Automatic Bedrock world imports and custom skin installation are not available.',
  },
  {
    id: 'faq-crossplay',
    question: 'Will iPad, Android, and consoles automatically work together?',
    answer:
      'We do not promise universal cross-play. Java PC and local Bedrock PC servers are verified in local tests. Android and iOS hosted joining are still in testing and not yet cloud-certified, and PlayStation, Xbox, and Nintendo Switch remain unsupported because consoles restrict custom server addresses.',
  },
  {
    id: 'faq-safety-scope',
    question: 'Do GameHub parental controls replace Microsoft Family Safety or device screen time?',
    answer:
      'No. GameHub controls only manage your GameHub server: who can join, when the server is open, and what session activity is shown. We still recommend keeping Microsoft account multiplayer settings and device screen limits in place.',
  },
  {
    id: 'faq-beta-eligibility',
    question: 'Why must beta waitlist registrants be 18 or older?',
    answer:
      'Initial beta access is restricted to adult parents and guardians (18+) so a responsible adult manages account creation, terms, and family approvals. We never collect children’s names or Minecraft usernames on the waitlist form.',
  },
];
