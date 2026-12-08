import { getBrowserStorage, type StorageLike } from './betaSimulation';

export const ALLOWED_ANALYTICS_EVENTS = [
  'landing_view',
  'hero_cta_click',
  'how_it_works_view',
  'compatibility_view',
  'world_catalogue_view',
  'beta_signup_start',
  'beta_signup_submit',
  'beta_signup_verified',
  'faq_expand',
  'contact_submit',
  'marketing_consent_changed',
] as const;

export type AnalyticsEventName = (typeof ALLOWED_ANALYTICS_EVENTS)[number];

export interface AnalyticsRecord {
  eventName: AnalyticsEventName;
  route: string;
  metadata?: Record<string, string | boolean>;
  timestampIso: string;
}

const CONSENT_STORAGE_KEY = 'gamehub_analytics_consent_v1';
const EVENTS_STORAGE_KEY = 'gamehub_analytics_events_preview_v1';
const FORBIDDEN_PII_KEYS = new Set([
  'email',
  'childname',
  'child_name',
  'gamertag',
  'gamer_tag',
  'minecraftid',
  'minecraft_id',
  'username',
  'phone',
  'ip',
]);

export type ConsentStatus = 'unset' | 'granted' | 'denied';

export function getAnalyticsConsent(storage: StorageLike = getBrowserStorage()): ConsentStatus {
  const value = storage.getItem(CONSENT_STORAGE_KEY);
  if (value === 'granted' || value === 'denied') {
    return value;
  }
  return 'unset';
}

export function setAnalyticsConsent(
  status: 'granted' | 'denied',
  storage: StorageLike = getBrowserStorage()
): void {
  storage.setItem(CONSENT_STORAGE_KEY, status);
}

export function sanitizeAnalyticsMetadata(
  raw?: Record<string, unknown>
): Record<string, string | boolean> | undefined {
  if (!raw) return undefined;
  const clean: Record<string, string | boolean> = {};
  for (const [key, value] of Object.entries(raw)) {
    const lowerKey = key.toLowerCase();
    if (FORBIDDEN_PII_KEYS.has(lowerKey)) {
      continue;
    }
    if (typeof value === 'string') {
      if (value.includes('@')) continue;
      clean[key] = value.slice(0, 64);
    } else if (typeof value === 'boolean') {
      clean[key] = value;
    }
  }
  return Object.keys(clean).length > 0 ? clean : undefined;
}

export function trackMarketingEvent(
  eventName: AnalyticsEventName,
  route: string,
  metadata?: Record<string, unknown>,
  storage: StorageLike = getBrowserStorage()
): boolean {
  if (getAnalyticsConsent(storage) !== 'granted') {
    return false;
  }
  if (!ALLOWED_ANALYTICS_EVENTS.includes(eventName)) {
    return false;
  }

  const existingRaw = storage.getItem(EVENTS_STORAGE_KEY);
  let events: AnalyticsRecord[] = [];
  if (existingRaw) {
    try {
      events = JSON.parse(existingRaw) as AnalyticsRecord[];
    } catch {
      events = [];
    }
  }

  events.push({
    eventName,
    route,
    metadata: sanitizeAnalyticsMetadata(metadata),
    timestampIso: new Date().toISOString(),
  });

  // Bound local preview history to last 50 events.
  storage.setItem(EVENTS_STORAGE_KEY, JSON.stringify(events.slice(-50)));
  return true;
}

export function getRecordedAnalyticsEvents(
  storage: StorageLike = getBrowserStorage()
): AnalyticsRecord[] {
  const raw = storage.getItem(EVENTS_STORAGE_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as AnalyticsRecord[];
  } catch {
    return [];
  }
}
