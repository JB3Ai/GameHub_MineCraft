export interface LocaleAvailability {
  code: string;
  label: string;
  status: 'Reviewed & Active' | 'Planned Translation' | 'Specialist SASL Video Required';
}

export const SOUTH_AFRICAN_LOCALE_ROADMAP: readonly LocaleAvailability[] = [
  { code: 'en-ZA', label: 'English (South Africa)', status: 'Reviewed & Active' },
  { code: 'af-ZA', label: 'Afrikaans', status: 'Planned Translation' },
  { code: 'zu-ZA', label: 'isiZulu', status: 'Planned Translation' },
  { code: 'xh-ZA', label: 'isiXhosa', status: 'Planned Translation' },
  { code: 'nso-ZA', label: 'Sepedi', status: 'Planned Translation' },
  { code: 'tn-ZA', label: 'Setswana', status: 'Planned Translation' },
  { code: 'st-ZA', label: 'Sesotho', status: 'Planned Translation' },
  { code: 'ts-ZA', label: 'Xitsonga', status: 'Planned Translation' },
  { code: 'ss-ZA', label: 'siSwati', status: 'Planned Translation' },
  { code: 've-ZA', label: 'Tshivenda', status: 'Planned Translation' },
  { code: 'nr-ZA', label: 'isiNdebele', status: 'Planned Translation' },
  {
    code: 'sasl',
    label: 'South African Sign Language (SASL)',
    status: 'Specialist SASL Video Required',
  },
];

export const EN_ZA_COPY = {
  brandName: 'GameHub',
  tagline: 'Their world. Your peace of mind.',
  heroEyebrow: 'GAMEHUB | BETA COMING SOON',
  heroHeadline: "Your family's own Minecraft cloud.",
  heroSubcopy:
    "Imagine your children building castles, exploring cities and creating their own Minecraft adventures with friends and family, even when they're playing from different homes.",
  heroSubcopySecondary:
    'GameHub is being built to bring everyone together in a private family Minecraft world, with easy setup, exciting worlds to explore and simple controls for parents.',
  heroPrimaryCta: 'Join the Waitlist',
  heroSecondaryCta: 'How GameHub Works',
  heroAvailabilityNote:
    'GameHub hosting is coming soon. Device support and features will be confirmed before beta access opens.',
  disclaimerUppercase:
    'NOT AN OFFICIAL MINECRAFT PRODUCT OR SERVICE. NOT APPROVED BY OR ASSOCIATED WITH MOJANG OR MICROSOFT.',
  draftLegalBanner: 'DRAFT: LEGAL REVIEW REQUIRED',
} as const;
