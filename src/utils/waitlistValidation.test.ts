import test from 'node:test';
import assert from 'node:assert/strict';
import {
  WAITLIST_EMAIL_MAX_LENGTH,
  sanitizeUnsubscribeEmail,
  sanitizeWaitlistPayload,
} from './waitlistValidation';

test('sanitizeWaitlistPayload normalizes email, deduplicates devices, and enforces defaults', () => {
  const result = sanitizeWaitlistPayload({
    email: '  Parent@Example.CO.ZA ',
    selectedDevices: ['java_pc', 'java_pc', 'ios_ipad'],
    isAdultConfirmed: true,
    acceptedTermsAndPrivacy: true,
    marketingOptIn: false,
    humanCheckConfirmed: true,
  });

  assert.equal(result.ok, true);
  if (result.ok) {
    assert.equal(result.payload.emailNormalized, 'parent@example.co.za');
    assert.deepEqual(result.payload.selectedDevices, ['java_pc', 'ios_ipad']);
    assert.equal(result.payload.status, 'waitlist_received');
    assert.equal(result.payload.source, 'web_marketing');
    assert.equal(result.payload.marketingOptIn, false);
  }
});

test('sanitizeWaitlistPayload strips unknown device IDs and blocks oversized emails', () => {
  const longLocal = 'a'.repeat(WAITLIST_EMAIL_MAX_LENGTH);
  const badEmail = sanitizeWaitlistPayload({
    email: `${longLocal}@example.co.za`,
    selectedDevices: [],
    isAdultConfirmed: true,
    acceptedTermsAndPrivacy: true,
    marketingOptIn: false,
    humanCheckConfirmed: true,
  });
  assert.equal(badEmail.ok, false);

  const filteredDevices = sanitizeWaitlistPayload({
    email: 'parent@example.co.za',
    selectedDevices: ['java_pc', 'unknown_console' as never],
    isAdultConfirmed: true,
    acceptedTermsAndPrivacy: true,
    marketingOptIn: true,
    humanCheckConfirmed: true,
  });
  assert.equal(filteredDevices.ok, true);
  if (filteredDevices.ok) {
    assert.deepEqual(filteredDevices.payload.selectedDevices, ['java_pc']);
  }
});

test('sanitizeWaitlistPayload enforces 18+, terms, and human check', () => {
  const result = sanitizeWaitlistPayload({
    email: 'parent@example.co.za',
    selectedDevices: [],
    isAdultConfirmed: false,
    acceptedTermsAndPrivacy: false,
    marketingOptIn: false,
    humanCheckConfirmed: false,
  });
  assert.equal(result.ok, false);
  if (!result.ok) {
    assert.ok(result.errors.isAdultConfirmed);
    assert.ok(result.errors.acceptedTermsAndPrivacy);
    assert.ok(result.errors.humanCheckConfirmed);
  }
});

test('sanitizeUnsubscribeEmail rejects malformed or oversized addresses', () => {
  assert.equal(sanitizeUnsubscribeEmail('invalid').ok, false);
  assert.equal(sanitizeUnsubscribeEmail('  USER@EXAMPLE.co.za ').ok, true);
});
