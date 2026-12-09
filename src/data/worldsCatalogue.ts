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
  availability: 'Planned for Beta';
  subscriptionEligibility: 'Planned for Beta (Not downloadable yet)';
  description: string;
}

export const WORLDS_CATALOGUE: readonly WorldCatalogueEntry[] = [
  {
    id: 'drakensberg-homestead',
    title: 'Highveld Valley Homestead',
    type: 'Survival',
    thumbnail: '/assets/gamehub/world-survival.webp',
    thumbnailAlt: 'Voxel timber cottage beside a mountain lake and pine forest',
    supportedEdition: 'Java & compatible Bedrock play (testing underway)',
    requiredVersion: 'Java 1.21.x',
    attribution: 'Original GameHub world concept · Not downloadable yet',
    persistence: 'Persistent',
    availability: 'Planned for Beta',
    subscriptionEligibility: 'Planned for Beta (Not downloadable yet)',
    description:
      'A welcoming survival valley with cosy villages, shared farms and mountain trails made for building together after school.',
  },
  {
    id: 'cape-botanical-sanctuary',
    title: 'Blossom Courtyard Sanctuary',
    type: 'Creative',
    thumbnail: '/assets/gamehub/world-creative.webp',
    thumbnailAlt: 'Voxel domed pavilion surrounded by blossom trees and mountain peaks',
    supportedEdition: 'Java Edition (compatibility testing underway)',
    requiredVersion: 'Java 1.21.x',
    attribution: 'Original GameHub world concept · Not downloadable yet',
    persistence: 'Resettable or Persistent',
    availability: 'Planned for Beta',
    subscriptionEligibility: 'Planned for Beta (Not downloadable yet)',
    description:
      'A wide creative playground where kids, siblings and friends can build castles, cities, gardens and redstone inventions side by side.',
  },
  {
    id: 'sandstone-temple-quest',
    title: 'Sunstone Ruins Expedition',
    type: 'Adventure',
    thumbnail: '/assets/gamehub/world-adventure.webp',
    thumbnailAlt: 'Golden voxel temple ruins glowing inside a canyon',
    supportedEdition: 'Java Edition (compatibility testing underway)',
    requiredVersion: 'Java 1.21.x',
    attribution: 'Original GameHub world concept · Not downloadable yet',
    persistence: 'Resettable',
    availability: 'Planned for Beta',
    subscriptionEligibility: 'Planned for Beta (Not downloadable yet)',
    description:
      'A team puzzle and canyon exploration adventure designed to reset cleanly whenever your family wants to play again.',
  },
  {
    id: 'twilight-portal-trial',
    title: 'Twilight Archway Challenge',
    type: 'Challenge',
    thumbnail: '/assets/gamehub/world-challenge.webp',
    thumbnailAlt: 'Lantern-lit stone archway portal beneath twilight mountains',
    supportedEdition: 'Java Edition (compatibility testing underway)',
    requiredVersion: 'Java 1.21.x',
    attribution: 'Original GameHub world concept · Not downloadable yet',
    persistence: 'Resettable',
    availability: 'Planned for Beta',
    subscriptionEligibility: 'Planned for Beta (Not downloadable yet)',
    description:
      'Friendly obstacle courses and timed group challenges built for weekend family play away from public server griefing.',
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
