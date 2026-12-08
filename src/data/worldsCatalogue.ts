export type WorldType = 'Survival' | 'Creative' | 'Adventure' | 'Challenge';

export interface WorldCatalogueEntry {
  id: string;
  title: string;
  type: WorldType;
  thumbnail: string;
  thumbnailAlt: string;
  supportedEdition: string;
  requiredVersion: string;
  attribution: string;
  persistence: 'Resettable or Persistent' | 'Persistent' | 'Resettable';
  availability: 'Editorial Preview: Planned for Beta';
  subscriptionEligibility: 'Planned Family Beta Preview (Free during beta)';
  description: string;
}

export const WORLDS_CATALOGUE: readonly WorldCatalogueEntry[] = [
  {
    id: 'drakensberg-homestead',
    title: 'Highveld Valley Homestead',
    type: 'Survival',
    thumbnail: '/assets/gamehub/world-survival.webp',
    thumbnailAlt: 'Voxel timber cottage beside a mountain lake and pine forest',
    supportedEdition: 'Java Edition (local import verified); Bedrock bridging in testing',
    requiredVersion: 'Java 1.21.x',
    attribution: 'Original GameHub preview concept · No third-party Marketplace assets',
    persistence: 'Persistent',
    availability: 'Editorial Preview: Planned for Beta',
    subscriptionEligibility: 'Planned Family Beta Preview (Free during beta)',
    description:
      'A relaxed survival valley built for cooperative building, shared farms, and unhurried evening play.',
  },
  {
    id: 'cape-botanical-sanctuary',
    title: 'Blossom Courtyard Sanctuary',
    type: 'Creative',
    thumbnail: '/assets/gamehub/world-creative.webp',
    thumbnailAlt: 'Voxel domed pavilion surrounded by blossom trees and mountain peaks',
    supportedEdition: 'Java Edition (local import verified)',
    requiredVersion: 'Java 1.21.x',
    attribution: 'Original GameHub preview concept · No third-party Marketplace assets',
    persistence: 'Resettable or Persistent',
    availability: 'Editorial Preview: Planned for Beta',
    subscriptionEligibility: 'Planned Family Beta Preview (Free during beta)',
    description:
      'A roomy creative sandbox where siblings and parents can build gardens, houses, and redstone projects together.',
  },
  {
    id: 'sandstone-temple-quest',
    title: 'Sunstone Ruins Expedition',
    type: 'Adventure',
    thumbnail: '/assets/gamehub/world-adventure.webp',
    thumbnailAlt: 'Golden voxel temple ruins glowing inside a canyon',
    supportedEdition: 'Java Edition with Java datapack support (locally documented)',
    requiredVersion: 'Java 1.21.x',
    attribution: 'Original GameHub preview concept · No third-party Marketplace assets',
    persistence: 'Resettable',
    availability: 'Editorial Preview: Planned for Beta',
    subscriptionEligibility: 'Planned Family Beta Preview (Free during beta)',
    description:
      'A cooperative puzzle and exploration map designed to reset cleanly after a weekend family playthrough.',
  },
  {
    id: 'twilight-portal-trial',
    title: 'Twilight Archway Challenge',
    type: 'Challenge',
    thumbnail: '/assets/gamehub/world-challenge.webp',
    thumbnailAlt: 'Lantern-lit stone archway portal beneath twilight mountains',
    supportedEdition: 'Java Edition with Java datapack support (locally documented)',
    requiredVersion: 'Java 1.21.x',
    attribution: 'Original GameHub preview concept · No third-party Marketplace assets',
    persistence: 'Resettable',
    availability: 'Editorial Preview: Planned for Beta',
    subscriptionEligibility: 'Planned Family Beta Preview (Free during beta)',
    description:
      'Team obstacle stages and timed challenges made for group play without public server griefing.',
  },
];

export function filterWorldsByType(
  worlds: readonly WorldCatalogueEntry[],
  type: 'All' | WorldType
): WorldCatalogueEntry[] {
  if (type === 'All') {
    return [...worlds];
  }
  return worlds.filter((w) => w.type === type);
}
