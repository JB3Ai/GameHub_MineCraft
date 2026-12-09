export interface FeaturePillar {
  id: 'play-together' | 'stay-in-control' | 'explore-worlds';
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  releaseStatus: 'Compatibility testing underway' | 'Planned for Beta' | 'Coming Soon';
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
    subtitle: 'Shared Minecraft adventures for siblings, cousins and friends across different homes.',
    image: '/assets/gamehub/pillar-play.webp',
    imageAlt: 'South African children smiling together in a Minecraft-inspired voxel world',
    releaseStatus: 'Compatibility testing underway',
    bullets: [
      'Private, invite-only family worlds with no random public players.',
      'Working towards compatible Java and Bedrock multiplayer across Windows PCs, Macs, iPads and Android tablets.',
      'Xbox, PlayStation and Nintendo Switch are not confirmed for the initial beta. Universal cross-play is not promised.',
    ],
  },
  {
    id: 'stay-in-control',
    title: 'Stay in Control',
    subtitle: 'Simple tools for parents to manage invitations, approved players and playtime rules.',
    image: '/assets/gamehub/pillar-control.webp',
    imageAlt: 'Parent and child reviewing GameHub family controls together',
    releaseStatus: 'Planned for Beta',
    bullets: [
      'Adult-managed family space where you approve every friend and family member.',
      'Easy playtime boundaries and clear GameHub activity updates in plain language.',
      'Controls apply to GameHub-managed worlds only and do not replace Microsoft Family Safety or device limits.',
    ],
  },
  {
    id: 'explore-worlds',
    title: 'Your world. Your style.',
    subtitle: 'Planned Survival, Creative, Adventure and Challenge worlds, plus future creative extras.',
    image: '/assets/gamehub/pillar-worlds.webp',
    imageAlt: 'Sunlit voxel valley with waterfall and glowing portal',
    releaseStatus: 'Planned for Beta',
    bullets: [
      'Choose from planned worlds or upload compatible Minecraft Java worlds you already own (no automatic Bedrock world imports).',
      'Future ambition for original and properly licensed skins, outfits, accessories and creative content (not confirmed or included at launch).',
      'Families may use supported content they already own, subject to compatibility and licensing.',
    ],
  },
];

export const HOW_IT_WORKS_STEPS: readonly JourneyStep[] = [
  {
    stepNumber: '01',
    title: 'Choose a world.',
    description:
      'Pick from planned Survival, Creative, Adventure and Challenge worlds, or plan to bring a compatible Minecraft Java world your family already owns.',
    statusNote: 'Planned for Beta',
  },
  {
    stepNumber: '02',
    title: "Set up your family's Minecraft cloud.",
    description:
      'A parent or guardian opens a private GameHub space without configuring home routers, running a computer all day or learning server commands.',
    statusNote: 'Beta coming soon',
  },
  {
    stepNumber: '03',
    title: 'Invite approved friends and family.',
    description:
      'Add only trusted relatives and friends to your invite list and set clear playtime rules for your home.',
    statusNote: 'Parent-managed',
  },
  {
    stepNumber: '04',
    title: 'Play on compatible devices.',
    description:
      'Once beta access opens, everyone jumps in from supported Windows PCs, Macs, iPads or Android tablets.',
    statusNote: 'Compatibility testing underway',
  },
];

export const AI_FLOW_STEPS = [
  { step: '01', title: 'Question', detail: 'A parent asks why a world stopped or a pack failed to load.' },
  { step: '02', title: 'Check', detail: 'GameHub looks for the cause and translates it into plain language.' },
  { step: '03', title: 'Suggestion', detail: 'You get a simple recommended fix with no technical jargon.' },
  { step: '04', title: 'Parent Approval', detail: 'Nothing changes in your world unless a parent approves it first.' },
  { step: '05', title: 'Clear Result', detail: 'The approved fix runs and shows a straightforward update.' },
] as const;

export const ISIKOLO_GOVERNANCE_GATES: readonly string[] = [
  'Parent or guardian approval before any child joins',
  'Strong child privacy: no public student leaderboards or data resale',
  'Verified checks for school and learning partners',
  'Safeguards before any learning milestone rewards apply',
  'Parent-set limits on playtime and reward frequency',
  'Formal licensing and partner sign-off before launch',
];

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 'faq-live-now',
    question: 'Can my family host a Minecraft world on GameHub today?',
    answer:
      'Not yet. GameHub hosting is coming soon. Cloud hosting and device compatibility are still being prepared before beta access opens. Joining the waitlist registers your interest without any payment or subscription.',
  },
  {
    id: 'faq-imports',
    question: 'Which Minecraft worlds and custom content can families use?',
    answer:
      'GameHub plans to offer Survival, Creative, Adventure and Challenge worlds, along with support for uploading compatible Minecraft Java worlds and supported packs you already own, subject to compatibility and licensing. Automatic Bedrock world imports are not supported, and any future skins, outfits or accessories are not yet confirmed or included at launch.',
  },
  {
    id: 'faq-crossplay',
    question: 'Will iPad, Android, PC and consoles automatically work together?',
    answer:
      'We do not promise universal cross-play. GameHub is working towards compatible Java and Bedrock multiplayer across Windows PCs, Macs, iPads and Android tablets. Xbox consoles, PlayStation and Nintendo Switch are not confirmed for the initial beta because consoles restrict custom server connections.',
  },
  {
    id: 'faq-safety-scope',
    question: 'Do GameHub parental controls replace Microsoft Family Safety or device screen time?',
    answer:
      'No. GameHub parental controls apply to GameHub-managed worlds only, such as approved invitations, playtime rules and GameHub activity information. They do not replace Microsoft Family Safety, device screen-time settings or parental supervision.',
  },
  {
    id: 'faq-beta-eligibility',
    question: 'Why must waitlist sign-ups be 18 or older?',
    answer:
      'Waitlist registration is restricted to adult parents and guardians (18+) so a responsible adult handles account setup, privacy notices and player invitations. We never ask for children’s names or Minecraft usernames on the waitlist.',
  },
];
