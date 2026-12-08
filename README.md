# GameHub South Africa (Marketing Website & Beta Waitlist Preview)

An isolated React, TypeScript, and Vite marketing website and simulated adult beta waitlist preview for **GameHub South Africa** ("Their world. Your peace of mind.").

> **Development Preview Notice:** This repository is a frontend marketing and waitlist preview only. No live Minecraft servers, cloud hosting provisioning, payments, or transactional emails are active.

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 8
- **Routing:** React Router DOM v7
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons:** `lucide-react`
- **Tests:** Node built-in test runner (`node:test`) executed via `tsx`

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server (port 3000)
npm run dev

# Type-check with TypeScript
npm run lint

# Run unit tests
npx tsx --test src/utils/betaSimulation.test.ts src/utils/analytics.test.ts src/data/capabilities.test.ts

# Build for production
npm run build
```

## Public Routes

| Route | Purpose |
|---|---|
| `/` | Homepage (Hero, Three Core Pillars, How It Works, Family Safety, Compatibility preview, Planned Worlds, GameHub AI & Isikolo roadmap, FAQ, Beta banner) |
| `/how-it-works` | Planned four-step parent onboarding flow and local vs. cloud status |
| `/features` | Core capabilities and provisional engineering status registry |
| `/family-safety` | Server-scoped parent controls and honest device boundaries |
| `/crossplay` | Plain-language guide to Java Edition vs. Bedrock Edition and import limits |
| `/compatibility` | Interactive device compatibility filter table |
| `/worlds` | Editorial preview of planned family worlds and local Java import support |
| `/beta` | Adult (18+) beta waitlist signup form with optional device selection |
| `/beta/check-email` | Uniform privacy-preserving acknowledgement and simulated inbox link |
| `/beta/verified` | Single-use simulated email verification and expiry/replay check |
| `/privacy` | Draft POPIA privacy notice, SA language roadmap, and simulated request form |
| `/terms` | Draft website and beta waitlist terms |
| `/contact` | Simulated support and inquiry form |
| `/unsubscribe` | Simulated marketing email opt-out |

## Project Structure

```text
public/
  assets/gamehub/     # Cropped WebP illustrations and world cards
  favicon.svg         # GameHub shield favicon
  robots.txt
  sitemap.xml
src/
  components/
    brand/            # GameHub SVG shield logo variants
    forms/            # Beta signup, verification, contact, unsubscribe, POPIA forms
    layout/           # Header, MobileNav, Footer, ConsentContext, ConsentPreferences
    sections/         # Homepage and shared landing sections
    ui/               # Capability and matrix status badges
  data/
    capabilities.ts   # Provisional capability registry and compatibility matrix
    features.ts       # Feature pillars, journey steps, AI flow, Isikolo gates, FAQs
    locales.ts        # English (South Africa) copy constants and language roadmap
    worldsCatalogue.ts# Planned world catalogue entries
  pages/              # Route-level page components
  utils/
    analytics.ts      # Consent-gated event tracking with PII key stripping
    betaSimulation.ts # Browser localStorage simulation for waitlist, tokens & forms
```

## Key Product & Compliance Guardrails

- **Adult-only waitlist (18+):** Never collect children's names, birthdates, or Minecraft usernames on the waitlist or in analytics.
- **Truthful status labels:** Keep local development milestones separate from live cloud certification. Android and iOS hosted joining remain uncertified for cloud play, and PlayStation, Xbox, and Nintendo Switch remain unsupported.
- **Consent by default:** Optional analytics stay disabled (`unset`) until the visitor opts in, and marketing email consent starts unchecked separately from terms acceptance.
- **Legal draft notices:** Keep `DRAFT: LEGAL REVIEW REQUIRED` on `/privacy` and `/terms`, and preserve the uppercase Mojang/Microsoft independence disclaimer verbatim.

## Disclaimer

NOT AN OFFICIAL MINECRAFT PRODUCT OR SERVICE. NOT APPROVED BY OR ASSOCIATED WITH MOJANG OR MICROSOFT.
