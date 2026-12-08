export type EngineeringStatusCode =
  | 'verified_local'
  | 'documented_local'
  | 'in_testing'
  | 'not_cloud_certified'
  | 'not_certified'
  | 'planned'
  | 'unsupported';

export type MatrixState = 'Verified' | 'In testing' | 'Planned' | 'Unsupported';

export interface CapabilityRecord {
  id: string;
  name: string;
  pillar: 'Play Together' | 'Stay in Control' | 'Explore Worlds' | 'Platform & Roadmap';
  statusCode: EngineeringStatusCode;
  statusLabel: string;
  cloudReady: boolean;
  summary: string;
  boundaryNote: string;
}

export interface CompatibilityRow {
  id: string;
  device: string;
  edition: 'Java Edition' | 'Bedrock Edition' | 'Cross-Play Bridge';
  joiningMethod: string;
  factualState: MatrixState;
  provisionalLabel: string;
  knownLimitations: string;
  category: 'java' | 'bedrock_desktop_mobile' | 'console';
}

export const PROVISIONAL_CAPABILITIES: readonly CapabilityRecord[] = [
  {
    id: 'paper-lifecycle',
    name: 'Local Paper server management',
    pillar: 'Play Together',
    statusCode: 'verified_local',
    statusLabel: 'Verified in local development',
    cloudReady: false,
    summary: 'Automatic start, stop, backup, and clean shutdown tested on local Paper servers.',
    boundaryNote: 'Local development milestone only. Managed cloud hosting is not live yet.',
  },
  {
    id: 'parental-sessions',
    name: 'Parent session controls',
    pillar: 'Stay in Control',
    statusCode: 'verified_local',
    statusLabel: 'Verified in local development',
    cloudReady: false,
    summary: 'Player allowlists, play windows, and instant access removal tested locally.',
    boundaryNote: 'Applies to GameHub servers only, separate from Microsoft or device parental controls.',
  },
  {
    id: 'rewards-ledger',
    name: 'Rewards ledger',
    pillar: 'Stay in Control',
    statusCode: 'verified_local',
    statusLabel: 'Verified in local development',
    cloudReady: false,
    summary: 'Local ledger tracking parent-approved achievement allowances and activity milestones.',
    boundaryNote: 'No real-money payments or commercial vouchers are active in beta.',
  },
  {
    id: 'java-world-imports',
    name: 'Java world imports',
    pillar: 'Explore Worlds',
    statusCode: 'verified_local',
    statusLabel: 'Verified in local development',
    cloudReady: false,
    summary: 'Importing standard Minecraft Java Edition world folders and archives works in local tests.',
    boundaryNote: 'Automatic Bedrock world imports are not supported.',
  },
  {
    id: 'java-packs-datapacks',
    name: 'Java resource packs and datapacks',
    pillar: 'Explore Worlds',
    statusCode: 'documented_local',
    statusLabel: 'Documented as locally supported',
    cloudReady: false,
    summary: 'Compatible Java Edition resource packs and datapacks can be loaded locally.',
    boundaryNote: 'Custom skin installation and automatic Bedrock behaviour pack imports are not available.',
  },
  {
    id: 'native-bedrock-server',
    name: 'Native Bedrock server',
    pillar: 'Play Together',
    statusCode: 'verified_local',
    statusLabel: 'Verified in local development',
    cloudReady: false,
    summary: 'Local Bedrock server startup, backup, and shutdown verified in engineering tests.',
    boundaryNote: 'Hosted cloud Bedrock setup still needs certification.',
  },
  {
    id: 'mixed-crossplay',
    name: 'Mixed Java/Bedrock cloud cross-play',
    pillar: 'Play Together',
    statusCode: 'in_testing',
    statusLabel: 'In testing / planned certification',
    cloudReady: false,
    summary: 'Bridge letting compatible Java and Bedrock players share one world.',
    boundaryNote: 'Needs parity testing first; universal cross-play is not promised.',
  },
  {
    id: 'mobile-hosted-joining',
    name: 'Android and iOS hosted joining',
    pillar: 'Play Together',
    statusCode: 'not_cloud_certified',
    statusLabel: 'Not cloud-certified',
    cloudReady: false,
    summary: 'Joining a hosted GameHub world directly by server address from mobile Bedrock.',
    boundaryNote: 'Not certified for public cloud hosting yet; tracked separately from Windows Bedrock.',
  },
  {
    id: 'console-joining',
    name: 'Console joining (PlayStation, Xbox, Switch)',
    pillar: 'Play Together',
    statusCode: 'not_certified',
    statusLabel: 'Not certified',
    cloudReady: false,
    summary: 'Connecting to private external servers from gaming consoles.',
    boundaryNote: 'Consoles restrict custom server addresses without partner access or DNS workarounds.',
  },
  {
    id: 'paid-cloud-provisioning',
    name: 'Hosted family worlds in South Africa',
    pillar: 'Platform & Roadmap',
    statusCode: 'planned',
    statusLabel: 'Planned',
    cloudReady: false,
    summary: 'On-demand South African hosted family worlds with managed backups and uptime.',
    boundaryNote: 'No pricing, billing, or automatic server setup is active during the free waitlist.',
  },
  {
    id: 'ai-parent-repairs',
    name: 'Parent-approved AI troubleshooting',
    pillar: 'Platform & Roadmap',
    statusCode: 'planned',
    statusLabel: 'Planned',
    cloudReady: false,
    summary: 'Five-step check: Question, Diagnosis, Suggested Action, Parent Approval, and Verified Outcome.',
    boundaryNote: 'Never makes automatic server changes without a parent approving first.',
  },
  {
    id: 'isikolo-vouchers',
    name: 'Isikolo learning rewards',
    pillar: 'Platform & Roadmap',
    statusCode: 'planned',
    statusLabel: 'Planned',
    cloudReady: false,
    summary: 'Future learning milestones issued by verified education partners under parent limits.',
    boundaryNote: 'Concept only. No school partnerships or live vouchers exist yet.',
  },
  {
    id: 'bedrock-auto-and-skins',
    name: 'Automatic Bedrock imports & skin installation',
    pillar: 'Explore Worlds',
    statusCode: 'unsupported',
    statusLabel: 'Unsupported in current scope',
    cloudReady: false,
    summary: 'Right now only Java world, resource pack, and datapack imports are supported in local scope.',
    boundaryNote: 'GameHub does not offer automatic Bedrock world importing or custom skin installation.',
  },
];

export const COMPATIBILITY_MATRIX: readonly CompatibilityRow[] = [
  {
    id: 'java-desktop',
    device: 'Windows, macOS & Linux PC',
    edition: 'Java Edition',
    joiningMethod: 'Direct Java server address & family allowlist',
    factualState: 'Verified',
    provisionalLabel: 'Verified in local development (cloud beta pending)',
    knownLimitations:
      'Supports local Java world imports and locally documented Java resource packs/datapacks. Hosted cloud access opens in beta.',
    category: 'java',
  },
  {
    id: 'bedrock-windows',
    device: 'Windows 10 / 11 PC',
    edition: 'Bedrock Edition',
    joiningMethod: 'Bedrock server address (local server verified; cloud bridge in testing)',
    factualState: 'Verified',
    provisionalLabel: 'Native Bedrock verified locally; mixed cross-play in testing',
    knownLimitations:
      'Automatic Bedrock world imports and custom skin installation are not available. Mixed Java/Bedrock bridging is still in testing.',
    category: 'bedrock_desktop_mobile',
  },
  {
    id: 'bedrock-android',
    device: 'Android Phones & Tablets',
    edition: 'Bedrock Edition',
    joiningMethod: 'Direct IP/Port server entry in Minecraft Bedrock',
    factualState: 'In testing',
    provisionalLabel: 'Not cloud-certified',
    knownLimitations:
      'Needs cloud endpoint certification, matching Bedrock version, and Microsoft account multiplayer permissions.',
    category: 'bedrock_desktop_mobile',
  },
  {
    id: 'bedrock-ios',
    device: 'iPhone & iPad (iOS / iPadOS)',
    edition: 'Bedrock Edition',
    joiningMethod: 'Direct IP/Port server entry in Minecraft Bedrock',
    factualState: 'In testing',
    provisionalLabel: 'Not cloud-certified',
    knownLimitations:
      'Tested separately from Android; needs local network permissions and matching Apple App Store Bedrock version.',
    category: 'bedrock_desktop_mobile',
  },
  {
    id: 'crossplay-bridge',
    device: 'Mixed Java + Bedrock Family Household',
    edition: 'Cross-Play Bridge',
    joiningMethod: 'Paper server with Bedrock compatibility bridge',
    factualState: 'In testing',
    provisionalLabel: 'In testing / planned certification',
    knownLimitations:
      'Small differences in redstone, combat, or resource-pack visuals can occur between Java and Bedrock players.',
    category: 'java',
  },
  {
    id: 'console-xbox',
    device: 'Xbox Series X|S & Xbox One',
    edition: 'Bedrock Edition',
    joiningMethod: 'Console featured server restrictions apply',
    factualState: 'Unsupported',
    provisionalLabel: 'Not certified',
    knownLimitations:
      'Xbox consoles restrict adding custom external server IP addresses natively. Not supported for initial beta.',
    category: 'console',
  },
  {
    id: 'console-playstation',
    device: 'PlayStation 4 & PlayStation 5',
    edition: 'Bedrock Edition',
    joiningMethod: 'Console featured server restrictions apply',
    factualState: 'Unsupported',
    provisionalLabel: 'Not certified',
    knownLimitations:
      'PlayStation does not support custom third-party server addresses out of the box. Not supported for initial beta.',
    category: 'console',
  },
  {
    id: 'console-switch',
    device: 'Nintendo Switch',
    edition: 'Bedrock Edition',
    joiningMethod: 'Console featured server restrictions apply',
    factualState: 'Unsupported',
    provisionalLabel: 'Not certified',
    knownLimitations:
      'Nintendo Switch restricts direct external server connections without third-party DNS workarounds. Not certified.',
    category: 'console',
  },
];

export function filterCompatibilityRows(
  rows: readonly CompatibilityRow[],
  filter: 'all' | 'java' | 'bedrock_desktop_mobile' | 'console'
): CompatibilityRow[] {
  if (filter === 'all') {
    return [...rows];
  }
  return rows.filter((row) => row.category === filter);
}

export function getProvisionalBannerNotice(): string {
  return 'Provisional engineering table: local development checks are kept separate from cloud readiness. Hosted beta access is not live yet.';
}
