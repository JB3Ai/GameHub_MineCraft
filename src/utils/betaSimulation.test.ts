import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clearSatisfiedBetaErrors,
  createMemoryStorage,
  expirePreviewTokenForTesting,
  submitBetaWaitlist,
  unsubscribeMarketing,
  validateBetaSubmission,
  verifyBetaToken,
} from './betaSimulation';

test('validateBetaSubmission enforces valid email, 18+, terms, and human check independently', () => {
  const errors = validateBetaSubmission({
    email: 'invalid-email',
    selectedDevices: ['java_pc'],
    isAdultConfirmed: false,
    acceptedTermsAndPrivacy: false,
    marketingOptIn: false,
    humanCheckConfirmed: false,
  });

  assert.ok(errors.email);
  assert.ok(errors.isAdultConfirmed);
  assert.ok(errors.acceptedTermsAndPrivacy);
  assert.ok(errors.humanCheckConfirmed);
});

test('submitBetaWaitlist allows optional marketing consent unchecked and returns uniform duplicate acknowledgement', () => {
  const storage = createMemoryStorage();
  const baseTime = 1_700_000_000_000;

  const first = submitBetaWaitlist(
    {
      email: 'Parent@Example.co.za',
      selectedDevices: ['java_pc', 'android'],
      isAdultConfirmed: true,
      acceptedTermsAndPrivacy: true,
      marketingOptIn: false,
      humanCheckConfirmed: true,
    },
    storage,
    baseTime
  );

  assert.equal(first.ok, true);
  assert.ok(first.simulatedPreviewToken);

  const duplicate = submitBetaWaitlist(
    {
      email: 'parent@example.co.za',
      selectedDevices: ['java_pc'],
      isAdultConfirmed: true,
      acceptedTermsAndPrivacy: true,
      marketingOptIn: true,
      humanCheckConfirmed: true,
    },
    storage,
    baseTime + 5000
  );

  assert.equal(duplicate.ok, true);
  assert.equal(duplicate.acknowledgementMessage, first.acknowledgementMessage);
  assert.notEqual(duplicate.simulatedPreviewToken, first.simulatedPreviewToken);

  // Prior unused token is invalidated when a duplicate submission replaces it.
  const staleVerify = verifyBetaToken(first.simulatedPreviewToken!, storage, baseTime + 6000);
  assert.equal(staleVerify.outcome, 'invalid_or_used');
});

test('verifyBetaToken verifies once and rejects replay or expired tokens', () => {
  const storage = createMemoryStorage();
  const baseTime = 1_700_000_000_000;

  const res = submitBetaWaitlist(
    {
      email: 'guardian@example.co.za',
      selectedDevices: [],
      isAdultConfirmed: true,
      acceptedTermsAndPrivacy: true,
      marketingOptIn: true,
      humanCheckConfirmed: true,
    },
    storage,
    baseTime
  );

  const token = res.simulatedPreviewToken!;
  const verified = verifyBetaToken(token, storage, baseTime + 60_000);
  assert.equal(verified.outcome, 'verified');
  assert.equal(verified.marketingOptIn, true);

  // Replay must fail.
  const replay = verifyBetaToken(token, storage, baseTime + 65_000);
  assert.equal(replay.outcome, 'invalid_or_used');

  // Expired token check.
  const res2 = submitBetaWaitlist(
    {
      email: 'expired@example.co.za',
      selectedDevices: ['windows_bedrock'],
      isAdultConfirmed: true,
      acceptedTermsAndPrivacy: true,
      marketingOptIn: false,
      humanCheckConfirmed: true,
    },
    storage,
    baseTime
  );
  expirePreviewTokenForTesting(res2.simulatedPreviewToken!, storage, baseTime);
  const expiredResult = verifyBetaToken(res2.simulatedPreviewToken!, storage, baseTime);
  assert.equal(expiredResult.outcome, 'expired');
});

test('unsubscribeMarketing handles valid and invalid emails safely', () => {
  const storage = createMemoryStorage();
  const invalid = unsubscribeMarketing('not-an-email', storage);
  assert.equal(invalid.ok, false);

  const valid = unsubscribeMarketing('anyone@example.co.za', storage);
  assert.equal(valid.ok, true);
});

test('clearSatisfiedBetaErrors clears resolved fields while preserving genuine failures', () => {
  const initialErrors = validateBetaSubmission({
    email: 'bad',
    selectedDevices: [],
    isAdultConfirmed: false,
    acceptedTermsAndPrivacy: false,
    marketingOptIn: false,
    humanCheckConfirmed: false,
  });

  assert.equal(Object.keys(initialErrors).length, 4);

  const afterAdultCheck = clearSatisfiedBetaErrors(initialErrors, {
    email: 'bad',
    selectedDevices: [],
    isAdultConfirmed: true,
    acceptedTermsAndPrivacy: false,
    marketingOptIn: false,
    humanCheckConfirmed: false,
  });

  assert.equal(afterAdultCheck.isAdultConfirmed, undefined);
  assert.ok(afterAdultCheck.email);
  assert.ok(afterAdultCheck.acceptedTermsAndPrivacy);
  assert.ok(afterAdultCheck.humanCheckConfirmed);

  const afterAllSatisfied = clearSatisfiedBetaErrors(afterAdultCheck, {
    email: 'parent@example.co.za',
    selectedDevices: ['java_pc'],
    isAdultConfirmed: true,
    acceptedTermsAndPrivacy: true,
    marketingOptIn: false,
    humanCheckConfirmed: true,
  });

  assert.deepEqual(afterAllSatisfied, {});
});

