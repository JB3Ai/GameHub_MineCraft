import test from 'node:test';
import assert from 'node:assert/strict';
import { createMemoryStorage } from './betaSimulation';
import {
  getAnalyticsConsent,
  getRecordedAnalyticsEvents,
  sanitizeAnalyticsMetadata,
  setAnalyticsConsent,
  trackMarketingEvent,
} from './analytics';

test('analytics blocks events before consent and records allowlisted events after opt-in', () => {
  const storage = createMemoryStorage();
  assert.equal(getAnalyticsConsent(storage), 'unset');

  const blocked = trackMarketingEvent('landing_view', '/', { source: 'direct' }, storage);
  assert.equal(blocked, false);
  assert.equal(getRecordedAnalyticsEvents(storage).length, 0);

  setAnalyticsConsent('denied', storage);
  assert.equal(trackMarketingEvent('hero_cta_click', '/', undefined, storage), false);

  setAnalyticsConsent('granted', storage);
  const allowed = trackMarketingEvent(
    'beta_signup_submit',
    '/beta',
    {
      email: 'secret@example.co.za',
      childName: 'Junior',
      gamerTag: 'PlayerOne',
      deviceCount: '2',
      marketingOptIn: false,
    },
    storage
  );
  assert.equal(allowed, true);

  const recorded = getRecordedAnalyticsEvents(storage);
  assert.equal(recorded.length, 1);
  assert.equal(recorded[0].eventName, 'beta_signup_submit');
  assert.equal(recorded[0].metadata?.email, undefined);
  assert.equal(recorded[0].metadata?.childName, undefined);
  assert.equal(recorded[0].metadata?.gamerTag, undefined);
  assert.equal(recorded[0].metadata?.deviceCount, '2');
  assert.equal(recorded[0].metadata?.marketingOptIn, false);
});

test('sanitizeAnalyticsMetadata strips email-like values even under arbitrary keys', () => {
  const sanitized = sanitizeAnalyticsMetadata({
    customField: 'parent@domain.co.za',
    safeField: 'compatibility',
  });
  assert.deepEqual(sanitized, { safeField: 'compatibility' });
});
