export type BetaDeviceId =
  | 'java_pc'
  | 'windows_bedrock'
  | 'android'
  | 'ios_ipad'
  | 'playstation'
  | 'xbox'
  | 'nintendo_switch';

export interface BetaDeviceOption {
  id: BetaDeviceId;
  label: string;
}

export const BETA_DEVICE_OPTIONS: readonly BetaDeviceOption[] = [
  { id: 'java_pc', label: 'Java PC' },
  { id: 'windows_bedrock', label: 'Windows Bedrock' },
  { id: 'android', label: 'Android' },
  { id: 'ios_ipad', label: 'iPhone / iPad' },
  { id: 'playstation', label: 'PlayStation' },
  { id: 'xbox', label: 'Xbox' },
  { id: 'nintendo_switch', label: 'Nintendo Switch' },
];

export interface BetaFormInput {
  email: string;
  selectedDevices: BetaDeviceId[];
  isAdultConfirmed: boolean;
  acceptedTermsAndPrivacy: boolean;
  marketingOptIn: boolean;
  humanCheckConfirmed: boolean;
}

export interface BetaValidationErrors {
  email?: string;
  isAdultConfirmed?: string;
  acceptedTermsAndPrivacy?: string;
  humanCheckConfirmed?: string;
}

export interface StoredBetaRecord {
  emailNormalized: string;
  selectedDevices: BetaDeviceId[];
  isAdultConfirmed: true;
  acceptedTermsAt: number;
  marketingOptIn: boolean;
  marketingUpdatedAt: number;
  status: 'pending_verification' | 'verified';
  verifiedAt: number | null;
  createdAt: number;
  updatedAt: number;
}

export interface StoredVerificationToken {
  token: string;
  emailNormalized: string;
  expiresAt: number;
  usedAt: number | null;
  createdAt: number;
}

export interface StoredSupportMessage {
  id: string;
  name: string;
  emailNormalized: string;
  topic: string;
  message: string;
  createdAt: number;
}

export interface StoredPrivacyRequest {
  id: string;
  emailNormalized: string;
  requestType: 'access' | 'deletion' | 'correction' | 'objection';
  details: string;
  status: 'simulated_received';
  createdAt: number;
}

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

interface SimulationDatabase {
  registrations: Record<string, StoredBetaRecord>;
  tokens: Record<string, StoredVerificationToken>;
  supportMessages: StoredSupportMessage[];
  privacyRequests: StoredPrivacyRequest[];
}

const STORAGE_KEY = 'gamehub_marketing_preview_db_v1';
const TOKEN_TTL_MS = 24 * 60 * 60 * 1000;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function createMemoryStorage(): StorageLike {
  const map = new Map<string, string>();
  return {
    getItem: (key) => map.get(key) ?? null,
    setItem: (key, value) => {
      map.set(key, value);
    },
  };
}

export function getBrowserStorage(): StorageLike {
  if (typeof window !== 'undefined' && window.localStorage) {
    return window.localStorage;
  }
  return createMemoryStorage();
}

function readDb(storage: StorageLike): SimulationDatabase {
  const raw = storage.getItem(STORAGE_KEY);
  if (!raw) {
    return {
      registrations: {},
      tokens: {},
      supportMessages: [],
      privacyRequests: [],
    };
  }
  try {
    const parsed = JSON.parse(raw) as Partial<SimulationDatabase>;
    return {
      registrations: parsed.registrations ?? {},
      tokens: parsed.tokens ?? {},
      supportMessages: parsed.supportMessages ?? [],
      privacyRequests: parsed.privacyRequests ?? [],
    };
  } catch {
    return {
      registrations: {},
      tokens: {},
      supportMessages: [],
      privacyRequests: [],
    };
  }
}

function writeDb(storage: StorageLike, db: SimulationDatabase): void {
  storage.setItem(STORAGE_KEY, JSON.stringify(db));
}

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function validateBetaSubmission(input: BetaFormInput): BetaValidationErrors {
  const errors: BetaValidationErrors = {};
  const trimmedEmail = normalizeEmail(input.email);
  if (!trimmedEmail || !EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = 'Please enter a valid adult email address.';
  }
  if (!input.isAdultConfirmed) {
    errors.isAdultConfirmed = 'You must confirm that you are 18 years or older to join the beta waitlist.';
  }
  if (!input.acceptedTermsAndPrivacy) {
    errors.acceptedTermsAndPrivacy =
      'Please accept the draft beta terms and acknowledge the privacy notice.';
  }
  if (!input.humanCheckConfirmed) {
    errors.humanCheckConfirmed = 'Please complete the preview verification check.';
  }
  return errors;
}

export function clearSatisfiedBetaErrors(
  currentErrors: BetaValidationErrors,
  nextInput: BetaFormInput
): BetaValidationErrors {
  if (Object.keys(currentErrors).length === 0) {
    return currentErrors;
  }

  const nextErrors: BetaValidationErrors = { ...currentErrors };
  const trimmedEmail = normalizeEmail(nextInput.email);

  if (nextErrors.email && trimmedEmail && EMAIL_REGEX.test(trimmedEmail)) {
    delete nextErrors.email;
  }
  if (nextErrors.isAdultConfirmed && nextInput.isAdultConfirmed) {
    delete nextErrors.isAdultConfirmed;
  }
  if (nextErrors.acceptedTermsAndPrivacy && nextInput.acceptedTermsAndPrivacy) {
    delete nextErrors.acceptedTermsAndPrivacy;
  }
  if (nextErrors.humanCheckConfirmed && nextInput.humanCheckConfirmed) {
    delete nextErrors.humanCheckConfirmed;
  }

  return nextErrors;
}

function generatePreviewToken(nowMs: number): string {
  const randomPart = Math.random().toString(36).slice(2, 12);
  const timePart = nowMs.toString(36);
  return `gh_sim_${timePart}_${randomPart}`;
}

export const UNIFORM_WAITLIST_ACK =
  'If that email address is eligible, a simulated verification link is ready below. Joining the waitlist does not create a paid subscription or start a live Minecraft server.';

export interface SubmitBetaResult {
  ok: boolean;
  errors?: BetaValidationErrors;
  acknowledgementMessage?: string;
  simulatedPreviewToken?: string;
  simulatedExpiryIso?: string;
}

export function submitBetaWaitlist(
  input: BetaFormInput,
  storage: StorageLike,
  nowMs: number = Date.now()
): SubmitBetaResult {
  const errors = validateBetaSubmission(input);
  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  const emailNormalized = normalizeEmail(input.email);
  const db = readDb(storage);
  const existing = db.registrations[emailNormalized];

  const allowedDevices = new Set(BETA_DEVICE_OPTIONS.map((d) => d.id));
  const sanitizedDevices = Array.from(
    new Set(input.selectedDevices.filter((d) => allowedDevices.has(d)))
  );

  // Privacy-preserving duplicate handling: updates preferences without revealing existence in response.
  db.registrations[emailNormalized] = {
    emailNormalized,
    selectedDevices: sanitizedDevices,
    isAdultConfirmed: true,
    acceptedTermsAt: existing?.acceptedTermsAt ?? nowMs,
    marketingOptIn: Boolean(input.marketingOptIn),
    marketingUpdatedAt: nowMs,
    status: existing?.status === 'verified' ? 'verified' : 'pending_verification',
    verifiedAt: existing?.verifiedAt ?? null,
    createdAt: existing?.createdAt ?? nowMs,
    updatedAt: nowMs,
  };

  // Invalidate any prior unused tokens for this email before issuing a fresh single-use token.
  for (const key of Object.keys(db.tokens)) {
    if (db.tokens[key].emailNormalized === emailNormalized && db.tokens[key].usedAt === null) {
      db.tokens[key].usedAt = nowMs;
    }
  }

  const token = generatePreviewToken(nowMs);
  const expiresAt = nowMs + TOKEN_TTL_MS;
  db.tokens[token] = {
    token,
    emailNormalized,
    expiresAt,
    usedAt: null,
    createdAt: nowMs,
  };

  writeDb(storage, db);

  return {
    ok: true,
    acknowledgementMessage: UNIFORM_WAITLIST_ACK,
    simulatedPreviewToken: token,
    simulatedExpiryIso: new Date(expiresAt).toISOString(),
  };
}

export interface VerifyTokenResult {
  outcome: 'verified' | 'expired' | 'invalid_or_used';
  marketingOptIn?: boolean;
  message: string;
}

export function verifyBetaToken(
  token: string,
  storage: StorageLike,
  nowMs: number = Date.now()
): VerifyTokenResult {
  const trimmed = token.trim();
  if (!trimmed) {
    return {
      outcome: 'invalid_or_used',
      message: 'No verification token was provided. Please request a fresh verification link from the beta waitlist form.',
    };
  }

  const db = readDb(storage);
  const tokenRecord = db.tokens[trimmed];
  if (!tokenRecord || tokenRecord.usedAt !== null) {
    return {
      outcome: 'invalid_or_used',
      message: 'This simulated verification link has already been used or is invalid.',
    };
  }

  if (nowMs > tokenRecord.expiresAt) {
    return {
      outcome: 'expired',
      message: 'This simulated verification link has expired (24-hour window). Please submit the waitlist form again to generate a new link.',
    };
  }

  tokenRecord.usedAt = nowMs;
  const registration = db.registrations[tokenRecord.emailNormalized];
  if (registration) {
    registration.status = 'verified';
    registration.verifiedAt = registration.verifiedAt ?? nowMs;
    registration.updatedAt = nowMs;
  }

  writeDb(storage, db);

  return {
    outcome: 'verified',
    marketingOptIn: registration?.marketingOptIn ?? false,
    message:
      'Simulated email verification complete. Your adult beta waitlist entry is marked verified in this local preview.',
  };
}

export function expirePreviewTokenForTesting(
  token: string,
  storage: StorageLike,
  nowMs: number = Date.now()
): boolean {
  const db = readDb(storage);
  if (!db.tokens[token]) {
    return false;
  }
  db.tokens[token].expiresAt = nowMs - 1000;
  writeDb(storage, db);
  return true;
}

export function unsubscribeMarketing(
  email: string,
  storage: StorageLike,
  nowMs: number = Date.now()
): { ok: boolean; error?: string; message?: string } {
  const normalized = normalizeEmail(email);
  if (!normalized || !EMAIL_REGEX.test(normalized)) {
    return { ok: false, error: 'Please enter a valid email address.' };
  }
  const db = readDb(storage);
  if (db.registrations[normalized]) {
    db.registrations[normalized].marketingOptIn = false;
    db.registrations[normalized].marketingUpdatedAt = nowMs;
    db.registrations[normalized].updatedAt = nowMs;
    writeDb(storage, db);
  }
  return {
    ok: true,
    message:
      'Simulated opt-out recorded. If that email was opted into marketing updates in this preview, optional updates are now disabled.',
  };
}

export function submitContactInquiry(
  input: { name: string; email: string; topic: string; message: string },
  storage: StorageLike,
  nowMs: number = Date.now()
): { ok: boolean; referenceId?: string; errors?: Record<string, string> } {
  const errors: Record<string, string> = {};
  if (!input.name.trim()) errors.name = 'Please enter your name.';
  const normalized = normalizeEmail(input.email);
  if (!normalized || !EMAIL_REGEX.test(normalized)) errors.email = 'Please enter a valid email address.';
  if (input.message.trim().length < 10) errors.message = 'Please enter at least 10 characters.';
  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  const db = readDb(storage);
  const referenceId = `GH-MSG-${nowMs.toString(36).toUpperCase()}`;
  db.supportMessages.push({
    id: referenceId,
    name: input.name.trim(),
    emailNormalized: normalized,
    topic: input.topic.trim() || 'General',
    message: input.message.trim(),
    createdAt: nowMs,
  });
  writeDb(storage, db);
  return { ok: true, referenceId };
}

export function submitPrivacyRequest(
  input: { email: string; requestType: 'access' | 'deletion' | 'correction' | 'objection'; details: string },
  storage: StorageLike,
  nowMs: number = Date.now()
): { ok: boolean; requestId?: string; error?: string } {
  const normalized = normalizeEmail(input.email);
  if (!normalized || !EMAIL_REGEX.test(normalized)) {
    return { ok: false, error: 'Please provide a valid email address for verification.' };
  }
  const db = readDb(storage);
  const requestId = `POPIA-${nowMs.toString(36).toUpperCase()}`;
  db.privacyRequests.push({
    id: requestId,
    emailNormalized: normalized,
    requestType: input.requestType,
    details: input.details.trim(),
    status: 'simulated_received',
    createdAt: nowMs,
  });
  writeDb(storage, db);
  return { ok: true, requestId };
}
