import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import type { BetaFormInput, BetaValidationErrors } from '../utils/betaSimulation';
import { sanitizeUnsubscribeEmail, sanitizeWaitlistPayload } from '../utils/waitlistValidation';

export const WAITLIST_COLLECTION = 'waitlistEntries';
export const UNSUBSCRIBE_COLLECTION = 'unsubscribeRequests';

export const REAL_WAITLIST_ACK =
  'Thank you. Your adult waitlist request has been saved securely. Email confirmation and beta invitations will be sent in stages when hosting opens. Joining does not create a paid subscription or start a live Minecraft server.';

export interface PersistWaitlistResult {
  ok: boolean;
  entryId?: string;
  acknowledgementMessage?: string;
  errors?: BetaValidationErrors;
  submitError?: string;
}

export async function persistBetaWaitlistEntry(
  input: BetaFormInput
): Promise<PersistWaitlistResult> {
  const sanitized = sanitizeWaitlistPayload(input);
  if (!sanitized.ok) {
    return { ok: false, errors: sanitized.errors };
  }

  try {
    const docRef = await addDoc(collection(db, WAITLIST_COLLECTION), {
      ...sanitized.payload,
      createdAt: serverTimestamp(),
    });
    return {
      ok: true,
      entryId: docRef.id,
      acknowledgementMessage: REAL_WAITLIST_ACK,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, WAITLIST_COLLECTION);
  }
}

export interface PersistUnsubscribeResult {
  ok: boolean;
  requestId?: string;
  error?: string;
  message?: string;
}

export async function persistUnsubscribeRequest(
  rawEmail: string
): Promise<PersistUnsubscribeResult> {
  const sanitized = sanitizeUnsubscribeEmail(rawEmail);
  if (!sanitized.ok) {
    return { ok: false, error: sanitized.error };
  }

  try {
    const docRef = await addDoc(collection(db, UNSUBSCRIBE_COLLECTION), {
      emailNormalized: sanitized.emailNormalized,
      status: 'opt_out_requested',
      createdAt: serverTimestamp(),
    });
    return {
      ok: true,
      requestId: docRef.id,
      message:
        'Your marketing opt-out request has been saved securely. If that email address was opted into marketing updates, it will be excluded from promotional emails.',
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, UNSUBSCRIBE_COLLECTION);
  }
}
