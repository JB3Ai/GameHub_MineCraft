# Testing & Verification Checklist

Run these checks after modifying source files, data modules, or user-facing copy:

## 1. Unit Tests

```bash
npx tsx --test src/utils/betaSimulation.test.ts src/utils/analytics.test.ts src/data/capabilities.test.ts
```

Covers:
- Waitlist validation, error clearing (`clearSatisfiedBetaErrors`), uniform duplicate acknowledgements, and single-use / expired verification tokens.
- Consent-gated analytics and PII key stripping.
- Provisional capability boundaries (`cloudReady: false`), mobile vs. console separation, and automated copy hygiene checks (zero em/en dashes, zero banned AI clichés, preserved slogans and legal disclaimer).

## 2. Type-Check & Production Build

```bash
npm run lint
npm run build
```

## 3. UI & Accessibility Checks (When Modifying Layouts or Forms)

- Verify `0` horizontal overflow at `320px`, `390px`, `768px`, `1024px`, and `1440px`.
- Verify the analytics consent notice (`data-testid="consent-banner"`) remains in-flow on mobile (`< md`) so it does not cover hero imagery or CTA controls.
- Verify interactive form validation clears resolved field errors immediately without masking genuine missing fields.
- Confirm zero console errors or broken images across routes.
