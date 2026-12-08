# Project Rules & Guardrails

## 1. Scope & Operational Isolation

- This workspace is an isolated public marketing and beta waitlist preview.
- Do **not** wire real payment gateways, transactional email providers, or live Minecraft server orchestration without explicit authorization.
- Do **not** reference or modify external game-server operational repositories or contracts.

## 2. Capability & Compatibility Truthfulness

- Preserve the separation between **verified in local development**, **documented as locally supported**, **in testing**, **planned**, and **unsupported** in `src/data/capabilities.ts`.
- Never mark any capability `cloudReady: true` until engineering sign-off.
- Never promise universal cross-play:
  - Java PC and local Windows Bedrock server lifecycles are verified locally.
  - Android and iOS hosted joining are in testing and not cloud-certified.
  - PlayStation, Xbox, and Nintendo Switch remain `Unsupported` due to console server restrictions.
- Import scope covers Java Edition worlds, resource packs, and datapacks only. Automatic Bedrock world imports and custom skin installation are unsupported.

## 3. Privacy, POPIA & Beta Form Rules

- Waitlist registration in `src/components/forms/BetaSignupForm.tsx` and `src/utils/betaSimulation.ts` must keep these controls separate and explicit:
  1. Adult (18+) confirmation (required).
  2. Draft Beta Terms & Privacy Notice acceptance (required).
  3. Optional marketing email opt-in (unchecked by default, never required).
  4. Simulated anti-bot verification check (required).
- Never collect children's names, birthdates, or Minecraft gamer tags on waitlist forms or analytics metadata (`src/utils/analytics.ts`).
- Preserve `UNIFORM_WAITLIST_ACK` so duplicate email submissions never reveal whether an email was already registered.
- Preserve single-use and 24-hour expiry behaviour for simulated verification tokens.

## 4. Legal Notices

- Keep `EN_ZA_COPY.draftLegalBanner` (`DRAFT: LEGAL REVIEW REQUIRED`) visible at the top of `/privacy` and `/terms`.
- Keep `EN_ZA_COPY.disclaimerUppercase` verbatim in the footer and terms page:
  `NOT AN OFFICIAL MINECRAFT PRODUCT OR SERVICE. NOT APPROVED BY OR ASSOCIATED WITH MOJANG OR MICROSOFT.`
