# GameHub Waitlist Security Specification

## 1. Data Invariants
1. **PII Isolation (POPIA)**: `waitlistEntries` and `unsubscribeRequests` store adult email addresses. No unauthenticated or non-admin user may ever `get`, `list`, `update`, or `delete` any document in either collection.
2. **Admin Verification**: Admin access requires BOTH `request.auth != null`, `request.auth.token.email_verified == true`, AND `request.auth.token.email == 'jono@jonoblackburn.com'`.
3. **Strict Create Shape**: Public `create` calls must supply all required fields and NO shadow/extra fields (`hasAll` + `hasOnly`).
4. **Initial Status Integrity**: Clients cannot self-assign `'reviewed'`, `'invited'`, or `'processed'` during creation. `waitlistEntries.status` must be `'waitlist_received'`, and `unsubscribeRequests.status` must be `'opt_out_requested'`.
5. **Adult & Legal Consent Enforcement**: `isAdultConfirmed`, `acceptedTermsAndPrivacy`, and `humanCheckConfirmed` must all be strictly `true` on `waitlistEntries` creation.
6. **Bounded Allowlisted Arrays**: `selectedDevices` must be a list of length `<= 7` containing only the 7 approved device identifiers (`java_pc`, `windows_bedrock`, `android`, `ios_ipad`, `playstation`, `xbox`, `nintendo_switch`).
7. **Temporal Integrity**: `createdAt` must equal `request.time` on `create`.
8. **Path ID Hardening**: Document IDs must match `^[a-zA-Z0-9_\-]+$` and be at most 128 characters on single-document operations.
9. **Immutability on Admin Updates**: Admin status updates cannot alter `emailNormalized`, `createdAt`, `isAdultConfirmed`, `acceptedTermsAndPrivacy`, `humanCheckConfirmed`, `source`, or `selectedDevices`.

## 2. Dirty Dozen Adversarial Payloads (Must All Yield PERMISSION_DENIED)
1. **Public Read / Scrape**: Unauthenticated `list` on `/waitlistEntries`.
2. **Authenticated Non-Admin Read**: Signed-in non-admin `get` on `/waitlistEntries/{entryId}`.
3. **Unverified Admin Email Spoof**: Signed-in user with `email: 'jono@jonoblackburn.com'` and `email_verified: false` reading `/waitlistEntries`.
4. **Shadow Field Injection**: Public `create` on `/waitlistEntries` including extra field `isAdmin: true`.
5. **Self-Assigned Status Escalation**: Public `create` on `/waitlistEntries` with `status: 'invited'`.
6. **Under-18 Bypass**: Public `create` on `/waitlistEntries` with `isAdultConfirmed: false`.
7. **Missing Terms Acknowledgement**: Public `create` on `/waitlistEntries` with `acceptedTermsAndPrivacy: false`.
8. **Fake Client Timestamp**: Public `create` on `/waitlistEntries` with `createdAt: '2026-01-01T00:00:00Z'` (not `request.time`).
9. **Device Array Poisoning**: Public `create` on `/waitlistEntries` with `selectedDevices: ['unknown_console']`.
10. **Oversized Email / Denial of Wallet**: Public `create` on `/waitlistEntries` with a 1,000-character email string.
11. **Malformed Path ID**: Public `create` on `/waitlistEntries/bad$id!!space` (fails `isValidId`).
12. **Public Delete / Tamper**: Unauthenticated `update` or `delete` on `/unsubscribeRequests/{requestId}`.
