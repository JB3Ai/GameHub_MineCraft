import {
  BETA_DEVICE_OPTIONS,
  normalizeEmail,
  validateBetaSubmission,
  type BetaDeviceId,
  type BetaFormInput,
  type BetaValidationErrors,
} from './betaSimulation';

/**
 * Verbatim constants synchronized with firebase-blueprint.json and firestore.rules.
 */
export const WAITLIST_EMAIL_MIN_LENGTH = 5;
export const WAITLIST_EMAIL_MAX_LENGTH = 254;
export const WAITLIST_EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const WAITLIST_MAX_DEVICES = 7;

const ALLOWED_DEVICE_IDS = new Set<string>(BETA_DEVICE_OPTIONS.map((d) => d.id));

export interface SanitizedWaitlistPayload {
  emailNormalized: string;
  selectedDevices: BetaDeviceId[];
  isAdultConfirmed: true;
  acceptedTermsAndPrivacy: true;
  marketingOptIn: boolean;
  humanCheckConfirmed: true;
  status: 'waitlist_received';
  source: 'web_marketing';
}

export function sanitizeWaitlistPayload(
  input: BetaFormInput
): { ok: true; payload: SanitizedWaitlistPayload } | { ok: false; errors: BetaValidationErrors } {
  const errors = validateBetaSubmission(input);
  const emailNormalized = normalizeEmail(input.email);

  if (
    !errors.email &&
    (emailNormalized.length < WAITLIST_EMAIL_MIN_LENGTH ||
      emailNormalized.length > WAITLIST_EMAIL_MAX_LENGTH ||
      !WAITLIST_EMAIL_PATTERN.test(emailNormalized))
  ) {
    errors.email = 'Please enter a valid adult email address (maximum 254 characters).';
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  const sanitizedDevices = Array.from(
    new Set(input.selectedDevices.filter((id) => ALLOWED_DEVICE_IDS.has(id)))
  ).slice(0, WAITLIST_MAX_DEVICES);

  return {
    ok: true,
    payload: {
      emailNormalized,
      selectedDevices: sanitizedDevices,
      isAdultConfirmed: true,
      acceptedTermsAndPrivacy: true,
      marketingOptIn: Boolean(input.marketingOptIn),
      humanCheckConfirmed: true,
      status: 'waitlist_received',
      source: 'web_marketing',
    },
  };
}

export function sanitizeUnsubscribeEmail(
  rawEmail: string
): { ok: true; emailNormalized: string } | { ok: false; error: string } {
  const emailNormalized = normalizeEmail(rawEmail);
  if (
    emailNormalized.length < WAITLIST_EMAIL_MIN_LENGTH ||
    emailNormalized.length > WAITLIST_EMAIL_MAX_LENGTH ||
    !WAITLIST_EMAIL_PATTERN.test(emailNormalized)
  ) {
    return { ok: false, error: 'Please enter a valid email address.' };
  }
  return { ok: true, emailNormalized };
}
