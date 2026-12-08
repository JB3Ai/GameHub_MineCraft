# GameHub South Africa — Website Copy Review Extraction

**Extraction Type:** Read-Only Verbatim Audit (no source code or copy was altered)  
**Locale:** `en-ZA`  
**Routes Covered:** 15 router entries across 14 unique page views (`/` through `/unsubscribe`, plus `/404` and `*`), plus Global Metadata, Shared Chrome/Consent UI, and Unmounted/Developer-Only strings.

> **Legend of Review Tags Included in Copy Notes:**
> - `[DRAFT LEGAL TEXT]` — Legal/policy copy marked as draft or pending verification before launch.
> - `[SIMULATED PREVIEW NOTICE]` — UI copy explaining local browser simulation rather than live servers/email delivery.
> - `[PROVISIONAL CAPABILITY CLAIM]` — Engineering status badges, limitations, and provisional roadmap/compatibility statements.

---

## PAGE: Global Metadata & Document Shell (`index.html`, `metadata.json`)

### Section: HTML Head, OpenGraph, Twitter & App Manifest Metadata

**Source files:** `/index.html`, `/metadata.json`

**Current heading:**
(None)

**Current description:**
- `<meta name="description">` (`index.html`):
  `GameHub is a South African project building private, parent-managed Minecraft worlds for families, with support for compatible Java and Bedrock players. Join the beta waitlist.`
- `<meta property="og:description">` (`index.html`):
  `GameHub is a South African project building private, parent-managed Minecraft worlds for families, with support for compatible Java and Bedrock players. Join the beta waitlist.`
- `description` (`metadata.json`):
  `Private, parent-managed family Minecraft hosting waitlist and compatibility preview for South African families.`

**Buttons / CTAs:**
(None)

**Other visible copy:**
- `<html lang="en-ZA">`
- `<title>` (`index.html` default before route override): `GameHub | Private Family Minecraft Hosting for South Africa`
- `<meta property="og:title">` (`index.html`): `GameHub | Private Family Minecraft Hosting for South Africa`
- `<meta property="og:type">` (`index.html`): `website`
- `<meta name="twitter:card">` (`index.html`): `summary_large_image`
- `name` (`metadata.json`): `GameHub South Africa`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

## PAGE: Global Navigation, Accessibility & Consent UI (All Routes)

### Section: Skip Link & Desktop Header Navigation

**Source files:** `/src/components/layout/MarketingLayout.tsx`, `/src/components/layout/Header.tsx`, `/src/components/brand/GameHubLogo.tsx`

**Current heading:**
(None)

**Current description:**
(None)

**Buttons / CTAs:**
- Skip link: `Skip to main content`
- Header primary CTA button: `Join Beta Waitlist`
- Mobile menu trigger button (`aria-label`): `Open navigation menu`

**Other visible copy:**
- Logo link `aria-label`: `GameHub South Africa Home`
- Logo wordmark (`GameHubLogo` horizontal variant): `GameHub`
- Navigation landmark `aria-label`: `Main navigation`
- Primary navigation links:
  - `How It Works` (`/how-it-works`)
  - `Features` (`/features`)
  - `Family Safety` (`/family-safety`)
  - `Compatibility` (`/compatibility`)
  - `Worlds` (`/worlds`)

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

### Section: Mobile Navigation Drawer

**Source files:** `/src/components/layout/MobileNav.tsx`, `/src/components/layout/Header.tsx`, `/src/components/brand/GameHubLogo.tsx`

**Current heading:**
(None)

**Current description:**
(None)

**Buttons / CTAs:**
- Close menu button (`aria-label`): `Close navigation menu`
- Drawer bottom CTA button: `Join Beta Waitlist`

**Other visible copy:**
- Drawer dialog `aria-label`: `Mobile navigation menu`
- Logo link `aria-label`: `GameHub Home`
- Logo wordmark: `GameHub`
- Primary nav landmark `aria-label`: `Mobile primary navigation`
- Primary navigation links (same items from `PRIMARY_NAV_LINKS`):
  - `How It Works`
  - `Features`
  - `Family Safety`
  - `Compatibility`
  - `Worlds`
- Secondary links:
  - `Java vs. Bedrock Explained` (`/crossplay`)
  - `Contact & Support` (`/contact`)
  - `Privacy Notice` (`/privacy`)
  - `Beta Terms` (`/terms`)

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

### Section: Consent Banner & Privacy/Analytics Preferences Modal

**Source files:** `/src/components/layout/ConsentPreferences.tsx`

**Current heading:**
- Modal heading (`#consent-dialog-title`):
  `Privacy & Analytics Preferences`

**Current description:**
- Modal body copy:
  `Essential browser storage keeps this preview working. Optional analytics only count page visits and feature clicks. We never collect email addresses, children’s names, or Minecraft gamer tags.`
- Banner copy (`data-testid="consent-banner"`, shown when consent status is `unset`):
  `Optional analytics are off by default and never collect child identities.`

**Buttons / CTAs:**
- Banner link: `Privacy notice` (`/privacy`)
- Banner decline button: `Decline`
- Banner accept button: `Allow Analytics`
- Modal close button (`aria-label`): `Close privacy preferences`
- Modal accept button: `Allow Privacy-Safe Analytics`
- Modal decline button: `Keep Analytics Off`
- Modal link: `Draft Privacy Notice` (`/privacy`)

**Other visible copy:**
- Banner `aria-label`: `Analytics consent notice`
- Modal status label: `Current analytics status:`
- Modal dynamic status values (`consentStatus`):
  - If `granted`: `Enabled (non-identifying events only)`
  - If `denied`: `Declined`
  - If `unset`: `Not yet chosen (disabled by default)`
- Modal footer link prefix: `Review our` [followed by `Draft Privacy Notice` link and `.`]

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

### Section: Global Footer & Independent Disclaimer

**Source files:** `/src/components/layout/Footer.tsx`, `/src/components/brand/GameHubLogo.tsx`, `/src/data/locales.ts`

**Current heading:**
- Column 1 heading: `Explore`
- Column 2 heading: `Beta & Support`
- Column 3 heading: `Privacy & Terms`

**Current description:**
- Brand summary paragraph:
  `An early South African preview for parent-managed Minecraft multiplayer. Currently in development. No payments or live cloud hosting are active yet.`

**Buttons / CTAs:**
- Footer button: `Analytics Preferences` (opens Privacy & Analytics Preferences modal)

**Other visible copy:**
- Brand link `aria-label`: `GameHub Home`
- Logo wordmark (`showTagline` enabled): `GameHub`
- Logo tagline (`EN_ZA_COPY.tagline` / hardcoded in `GameHubLogo`): `Their world. Your peace of mind.`
- Language roadmap line:
  `Language: English (South Africa) · 11 spoken SA languages + SASL on our roadmap`
- `Explore` links:
  - `How It Works` (`/how-it-works`)
  - `Features` (`/features`)
  - `Family Safety` (`/family-safety`)
  - `Java vs. Bedrock` (`/crossplay`)
  - `Compatibility` (`/compatibility`)
  - `Worlds Preview` (`/worlds`)
- `Beta & Support` links:
  - `Join Beta Waitlist` (`/beta`)
  - `Contact Us` (`/contact`)
  - `Unsubscribe` (`/unsubscribe`)
- `Privacy & Terms` links/controls:
  - `Privacy Notice (Draft)` (`/privacy`)
  - `Beta Terms (Draft)` (`/terms`)
  - `Analytics Preferences` (button)
- Bottom legal/brand disclaimers:
  - `NOT AN OFFICIAL MINECRAFT PRODUCT OR SERVICE. NOT APPROVED BY OR ASSOCIATED WITH MOJANG OR MICROSOFT.`
  - `Original GameHub brand artwork and preview copy. No third-party Minecraft Marketplace content or official Mojang assets are offered here.`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

### Section: Global Error Boundary Fallback

**Source files:** `/src/components/layout/ErrorBoundary.tsx`

**Current heading:**
`Something went wrong`

**Current description:**
`An unexpected error interrupted this page. Return to the GameHub homepage to continue.`

**Buttons / CTAs:**
- `Return Home` (`/`)

**Other visible copy:**
(Conditional state: rendered only when an uncaught React render error is caught by `ErrorBoundary`.)

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

## PAGE: Homepage (`/`)

### Section: Page SEO Metadata

**Source files:** `/src/pages/HomePage.tsx`

**Current heading:**
(None)

**Current description:**
`GameHub is a South African project building private, parent-managed Minecraft worlds for families, with support for compatible Java and Bedrock players. Join the beta waitlist.`

**Buttons / CTAs:**
(None)

**Other visible copy:**
- `<title>`: `GameHub | Private Family Minecraft Hosting for South Africa`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

### Section: Hero

**Source files:** `/src/components/sections/Hero.tsx`, `/src/data/locales.ts`

**Current heading:**
`Minecraft together. Without the setup headaches.`

**Current description:**
`We’re building GameHub so South African families can play Minecraft together in private, parent-managed worlds without port-forwarding hassle or open public servers. Join the free adult beta waitlist while cloud hosting is in testing.`

**Buttons / CTAs:**
- Primary CTA: `Join the Beta Waitlist` (`/beta`)
- Secondary CTA: `See Compatibility` (`/compatibility`)

**Other visible copy:**
- Eyebrow: `South Africa · In Development · Free Beta Waitlist`
- Tagline below subcopy: `Their world. Your peace of mind.`
- Three trust indicators:
  - `Built in South Africa`
  - `Private & parent-managed`
  - `Free adult beta waitlist`
- Hero family artwork `alt` text (`hero-family.webp`):
  `Illustrated South African family smiling together in a blocky Minecraft-inspired forest landscape`
- Ambient valley background image (`hero-valley.webp`): `alt=""` (`aria-hidden="true"`)
- Artwork caption bar `[SIMULATED PREVIEW NOTICE]`:
  - `Development Preview`
  - `Hosted service not live yet: waitlist open for 18+ parents`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

### Section: Feature Pillars (Three Core Pillars)

**Source files:** `/src/components/sections/FeaturePillars.tsx`, `/src/data/features.ts`

**Current heading:**
`Play, control, and explore together`

**Current description:**
`Built for parents who want private multiplayer without fighting routers or server commands. Each card below shows its real build status.`

**Buttons / CTAs:**
(None)

**Other visible copy:**
- Eyebrow: `Three Core Pillars`
- Card 1 (`play-together`) `[PROVISIONAL CAPABILITY CLAIM]`:
  - Status label: `In Testing (Cross-Play) · Local Core Verified`
  - Title: `Play Together`
  - Subtitle: `Private family hosting so parents don’t have to mess with routers, port forwarding, or open public lobbies.`
  - Bullets:
    - `Invite-only family servers with no random public players.`
    - `Local Paper and Bedrock server setups verified in engineering tests.`
    - `Mixed Java and Bedrock cloud cross-play is in testing. Universal device support is not promised.`
  - Image `alt` (`pillar-play.webp`): `South African children smiling together in a Minecraft-inspired voxel world`
- Card 2 (`stay-in-control`) `[PROVISIONAL CAPABILITY CLAIM]`:
  - Status label: `Verified in Local Development`
  - Title: `Stay in Control`
  - Subtitle: `Practical tools for parents to decide who can join, when the world is open, and when play stops.`
  - Bullets:
    - `Parent-owned family space with approved player allowlists.`
    - `Playtime windows and instant access removal from one place.`
    - `Clear boundary: controls apply to GameHub servers only, alongside Microsoft and device limits.`
  - Image `alt` (`pillar-control.webp`): `Parent and child reviewing GameHub family controls together`
- Card 3 (`explore-worlds`) `[PROVISIONAL CAPABILITY CLAIM]`:
  - Status label: `Local Java Imports Verified · Catalogue Planned`
  - Title: `Explore Worlds`
  - Subtitle: `Ready-to-play worlds on our roadmap, plus local Java world, resource pack, and datapack imports.`
  - Bullets:
    - `Local Java world imports verified; Java resource packs and datapacks locally documented.`
    - `Curated world library planned with options to reset or keep your builds.`
    - `Automatic Bedrock imports and custom skin installation are not available right now.`
  - Image `alt` (`pillar-worlds.webp`): `Sunlit voxel valley with waterfall and glowing portal`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

### Section: How It Works (Compact)

**Source files:** `/src/components/sections/HowItWorks.tsx`, `/src/data/features.ts`

**Current heading:**
`Four steps from parent setup to family play`

**Current description:**
`Cloud hosting is still in development. Here is how setting up and joining a family world will work once beta access opens.`

**Buttons / CTAs:**
(None)

**Other visible copy:**
- Eyebrow: `How GameHub Will Work`
- Step 1:
  - Number: `01`
  - Status note `[PROVISIONAL CAPABILITY CLAIM]`: `Planned cloud onboarding`
  - Title: `Set up your family space`
  - Description: `A parent or guardian opens a private GameHub family account as the owner (coming in upcoming beta rounds).`
- Step 2:
  - Number: `02`
  - Status note `[PROVISIONAL CAPABILITY CLAIM]`: `Java local import verified`
  - Title: `Choose a world`
  - Description: `Pick a planned GameHub world or bring your own Java Edition world, resource pack, or datapack.`
- Step 3:
  - Number: `03`
  - Status note `[PROVISIONAL CAPABILITY CLAIM]`: `Local enforcement verified`
  - Title: `Approve players`
  - Description: `Add only trusted family members and invited friends to your allowlist, with your own playtime rules.`
- Step 4:
  - Number: `04`
  - Status note `[PROVISIONAL CAPABILITY CLAIM]`: `Waitlist registration open`
  - Title: `Connect through Minecraft`
  - Description: `Everyone joins from their supported Minecraft device once hosted beta access opens.`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

### Section: Family Safety Preview

**Source files:** `/src/components/sections/FamilySafetyPreview.tsx`

**Current heading:**
`Practical controls for your GameHub server`

**Current description:**
`Parent session controls work in local development. We state clearly what GameHub manages, and what stays outside our reach.`

**Buttons / CTAs:**
- `Read Full Safety Scope` (`/family-safety`)

**Other visible copy:**
- Eyebrow: `Family Safety & Boundaries`
- Boundary callout box:
  `Server-only boundary: GameHub does not monitor offline single-player worlds, public third-party servers, or device screen time. Microsoft Family Safety and device controls stay separate.`
- Four control cards:
  - Card 1: `Parent account ownership` — `An adult guardian creates and owns the family account, terms, and player approvals.`
  - Card 2: `Approved player identities` — `Only Minecraft accounts on your allowlist can join your family world.`
  - Card 3: `Time & schedule policies` — `Set open hours and daily or weekly play allowances for your GameHub server.`
  - Card 4: `Session & server visibility` — `Check server session history and remove a player’s access right away if needed.`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

### Section: Compatibility & Cross-Play Matrix (Compact Preview)

**Source files:** `/src/components/sections/CrossPlayMatrix.tsx`, `/src/data/capabilities.ts`, `/src/components/ui/StatusBadge.tsx`

**Current heading:**
`What works today, and what is still in testing`

**Current description:**
`Provisional engineering table: local development checks are kept separate from cloud readiness. Hosted beta access is not live yet.`

**Buttons / CTAs:**
- Filter button group (`aria-label="Filter compatibility by device category"`):
  - `All Devices`
  - `Java PC & Cross-Play`
  - `Bedrock PC & Mobile`
  - `Consoles`

**Other visible copy:**
- Eyebrow: `Compatibility & Cross-Play`
- `[PROVISIONAL CAPABILITY CLAIM]` Note on Homepage `compact` mode:
  - Under `All Devices`, the Homepage `compact` view slices to the **first 5 rows on mobile** (`java-desktop` through `crossplay-bridge`) and **first 6 rows on tablet/desktop** (`java-desktop` through `console-xbox`), whereas selecting filter tabs shows all matching rows for that category (`console` reveals all 3 console rows, including PlayStation and Nintendo Switch). The full 8-row dataset is listed verbatim below:
- Desktop table headers:
  - `Device` | `Edition` | `How Players Join` | `Status` | `Notes & Limits`
- Mobile card joining prefix:
  - `Joining:`
- Matrix Rows (8 rows in `COMPATIBILITY_MATRIX`):
  1. **Row `java-desktop`**:
     - Device: `Windows, macOS & Linux PC`
     - Edition: `Java Edition`
     - How Players Join: `Direct Java server address & family allowlist`
     - Provisional label: `Verified in local development (cloud beta pending)`
     - Status badge (`factualState`): `Verified`
     - Notes & Limits: `Supports local Java world imports and locally documented Java resource packs/datapacks. Hosted cloud access opens in beta.`
  2. **Row `bedrock-windows`**:
     - Device: `Windows 10 / 11 PC`
     - Edition: `Bedrock Edition`
     - How Players Join: `Bedrock server address (local server verified; cloud bridge in testing)`
     - Provisional label: `Native Bedrock verified locally; mixed cross-play in testing`
     - Status badge: `Verified`
     - Notes & Limits: `Automatic Bedrock world imports and custom skin installation are not available. Mixed Java/Bedrock bridging is still in testing.`
  3. **Row `bedrock-android`**:
     - Device: `Android Phones & Tablets`
     - Edition: `Bedrock Edition`
     - How Players Join: `Direct IP/Port server entry in Minecraft Bedrock`
     - Provisional label: `Not cloud-certified`
     - Status badge: `In testing`
     - Notes & Limits: `Needs cloud endpoint certification, matching Bedrock version, and Microsoft account multiplayer permissions.`
  4. **Row `bedrock-ios`**:
     - Device: `iPhone & iPad (iOS / iPadOS)`
     - Edition: `Bedrock Edition`
     - How Players Join: `Direct IP/Port server entry in Minecraft Bedrock`
     - Provisional label: `Not cloud-certified`
     - Status badge: `In testing`
     - Notes & Limits: `Tested separately from Android; needs local network permissions and matching Apple App Store Bedrock version.`
  5. **Row `crossplay-bridge`**:
     - Device: `Mixed Java + Bedrock Family Household`
     - Edition: `Cross-Play Bridge`
     - How Players Join: `Paper server with Bedrock compatibility bridge`
     - Provisional label: `In testing / planned certification`
     - Status badge: `In testing`
     - Notes & Limits: `Small differences in redstone, combat, or resource-pack visuals can occur between Java and Bedrock players.`
  6. **Row `console-xbox`** *(omitted on mobile when `compact` + `All Devices`, shown on desktop `compact`)*:
     - Device: `Xbox Series X|S & Xbox One`
     - Edition: `Bedrock Edition`
     - How Players Join: `Console featured server restrictions apply`
     - Provisional label: `Not certified`
     - Status badge: `Unsupported`
     - Notes & Limits: `Xbox consoles restrict adding custom external server IP addresses natively. Not supported for initial beta.`
  7. **Row `console-playstation`** *(shown on Homepage only when `Consoles` filter tab is clicked)*:
     - Device: `PlayStation 4 & PlayStation 5`
     - Edition: `Bedrock Edition`
     - How Players Join: `Console featured server restrictions apply`
     - Provisional label: `Not certified`
     - Status badge: `Unsupported`
     - Notes & Limits: `PlayStation does not support custom third-party server addresses out of the box. Not supported for initial beta.`
  8. **Row `console-switch`** *(shown on Homepage only when `Consoles` filter tab is clicked)*:
     - Device: `Nintendo Switch`
     - Edition: `Bedrock Edition`
     - How Players Join: `Console featured server restrictions apply`
     - Provisional label: `Not certified`
     - Status badge: `Unsupported`
     - Notes & Limits: `Nintendo Switch restricts direct external server connections without third-party DNS workarounds. Not certified.`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

### Section: Planned Worlds Catalogue (Preview Limit 4)

**Source files:** `/src/components/sections/WorldCatalogue.tsx`, `/src/components/sections/WorldCard.tsx`, `/src/data/worldsCatalogue.ts`

**Current heading:**
`Worlds planned for family play`

**Current description:**
`Examples of worlds we are planning for GameHub, alongside local Java world, resource pack, and datapack imports. No third-party Marketplace content is sold here.`

**Buttons / CTAs:**
- Filter button group (`aria-label="Filter planned worlds by gameplay type"`):
  - `All`
  - `Survival`
  - `Creative`
  - `Adventure`
  - `Challenge`
- Section CTA link (rendered when `previewLimit` is set): `Explore Planned Worlds Preview` (`/worlds`)

**Other visible copy:**
- Eyebrow: `Planned Worlds Preview`
- Card metadata labels (repeated per card): `Edition:`, `Game version:`, `World mode:`, `Eligibility:`
- World Cards (all 4 entries shown when `All` is selected with `previewLimit={4}`):
  1. **`drakensberg-homestead`**:
     - Type & availability line: `Survival · Editorial Preview: Planned for Beta`
     - Title: `Highveld Valley Homestead`
     - Description: `A relaxed survival valley built for cooperative building, shared farms, and unhurried evening play.`
     - Edition: `Java Edition (local import verified); Bedrock bridging in testing`
     - Game version: `Java 1.21.x`
     - World mode: `Persistent`
     - Eligibility: `Planned Family Beta Preview (Free during beta)`
     - Attribution: `Original GameHub preview concept · No third-party Marketplace assets`
     - Thumbnail `alt` (`world-survival.webp`): `Voxel timber cottage beside a mountain lake and pine forest`
  2. **`cape-botanical-sanctuary`**:
     - Type & availability line: `Creative · Editorial Preview: Planned for Beta`
     - Title: `Blossom Courtyard Sanctuary`
     - Description: `A roomy creative sandbox where siblings and parents can build gardens, houses, and redstone projects together.`
     - Edition: `Java Edition (local import verified)`
     - Game version: `Java 1.21.x`
     - World mode: `Resettable or Persistent`
     - Eligibility: `Planned Family Beta Preview (Free during beta)`
     - Attribution: `Original GameHub preview concept · No third-party Marketplace assets`
     - Thumbnail `alt` (`world-creative.webp`): `Voxel domed pavilion surrounded by blossom trees and mountain peaks`
  3. **`sandstone-temple-quest`**:
     - Type & availability line: `Adventure · Editorial Preview: Planned for Beta`
     - Title: `Sunstone Ruins Expedition`
     - Description: `A cooperative puzzle and exploration map designed to reset cleanly after a weekend family playthrough.`
     - Edition: `Java Edition with Java datapack support (locally documented)`
     - Game version: `Java 1.21.x`
     - World mode: `Resettable`
     - Eligibility: `Planned Family Beta Preview (Free during beta)`
     - Attribution: `Original GameHub preview concept · No third-party Marketplace assets`
     - Thumbnail `alt` (`world-adventure.webp`): `Golden voxel temple ruins glowing inside a canyon`
  4. **`twilight-portal-trial`**:
     - Type & availability line: `Challenge · Editorial Preview: Planned for Beta`
     - Title: `Twilight Archway Challenge`
     - Description: `Team obstacle stages and timed challenges made for group play without public server griefing.`
     - Edition: `Java Edition with Java datapack support (locally documented)`
     - Game version: `Java 1.21.x`
     - World mode: `Resettable`
     - Eligibility: `Planned Family Beta Preview (Free during beta)`
     - Attribution: `Original GameHub preview concept · No third-party Marketplace assets`
     - Thumbnail `alt` (`world-challenge.webp`): `Lantern-lit stone archway portal beneath twilight mountains`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

### Section: GameHub AI & Learning & Isikolo Roadmap

**Source files:** `/src/components/sections/AiAndIsikoloRoadmap.tsx`, `/src/data/features.ts`

**Current heading:**
- Sub-panel 1 heading: `GameHub AI`
- Sub-panel 2 heading: `Learning & Isikolo Rewards`

**Current description:**
- Sub-panel 1 description: `Authorized server checks with parent-approved changes only.`
- Sub-panel 2 description: `Our longer-term plan is to let verified South African schools and learning partners reward in-world study milestones. No school partnerships or live vouchers exist yet.`

**Buttons / CTAs:**
(None)

**Other visible copy:**
- Sub-panel 1 (`GameHub AI`) `[PROVISIONAL CAPABILITY CLAIM]`:
  - Eyebrow: `Planned Feature`
  - Image `alt` (`ai-helper.webp`): `Friendly green-screened GameHub diagnostic helper character illustration`
  - 5-Step Flow:
    1. `01` | `Question` | `A parent asks why a world stopped or a pack failed to load.`
    2. `02` | `Diagnosis` | `Authorized diagnostics check the server logs for the cause.`
    3. `03` | `Suggested Action` | `GameHub suggests a plain-language fix without server jargon.`
    4. `04` | `Parent Approval` | `Nothing changes unless the guardian explicitly approves.`
    5. `05` | `Verified Outcome` | `The approved change runs and shows a clear result.`
  - Bottom note:
    `No automatic server changes happen without a parent clicking approve. South African language support for GameHub AI will only be listed as live after testing.`
- Sub-panel 2 (`Learning & Isikolo Rewards`) `[PROVISIONAL CAPABILITY CLAIM]`:
  - Eyebrow: `Future Vision · Not Live`
  - Image `alt` (`isikolo-book.webp`): `Open voxel storybook beneath a gold achievement star`
  - List subheading: `Checks required before any learning rewards go live`
  - 6 Governance gates:
    - `Parent or guardian approval before any child takes part`
    - `Strict child privacy protection: no public student leaderboards or data resale`
    - `Identity checks for verified school and reward partners`
    - `Fraud checks on learning triggers before rewards are issued`
    - `Parent-set limits on playtime and how often rewards apply`
    - `Formal licensing and partner sign-off before launch`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

### Section: Common Questions (FAQ)

**Source files:** `/src/components/sections/FAQ.tsx`, `/src/data/features.ts`

**Current heading:**
`Straight answers for South African parents`

**Current description:**
(None)

**Buttons / CTAs:**
- Accordion question buttons (expand/collapse all 5 items).

**Other visible copy:**
- Eyebrow: `Common Questions`
- Question 1 (`faq-live-now`):
  - Q: `Can my family host a Minecraft world on GameHub today?`
  - A: `Not yet. GameHub is still in development. Core server controls, parent allowlists, and Java world imports work in local tests, while cloud hosting and mixed cross-play are still being tested. Joining the beta waitlist registers your interest without any payment.`
- Question 2 (`faq-imports`):
  - Q: `Which Minecraft world and pack imports are currently supported?`
  - A: `Right now our tested scope covers Java Edition world imports and locally documented Java resource packs and datapacks. Automatic Bedrock world imports and custom skin installation are not available.`
- Question 3 (`faq-crossplay`):
  - Q: `Will iPad, Android, and consoles automatically work together?`
  - A: `We do not promise universal cross-play. Java PC and local Bedrock PC servers are verified in local tests. Android and iOS hosted joining are still in testing and not yet cloud-certified, and PlayStation, Xbox, and Nintendo Switch remain unsupported because consoles restrict custom server addresses.`
- Question 4 (`faq-safety-scope`):
  - Q: `Do GameHub parental controls replace Microsoft Family Safety or device screen time?`
  - A: `No. GameHub controls only manage your GameHub server: who can join, when the server is open, and what session activity is shown. We still recommend keeping Microsoft account multiplayer settings and device screen limits in place.`
- Question 5 (`faq-beta-eligibility`):
  - Q: `Why must beta waitlist registrants be 18 or older?`
  - A: `Initial beta access is restricted to adult parents and guardians (18+) so a responsible adult manages account creation, terms, and family approvals. We never collect children’s names or Minecraft usernames on the waitlist form.`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

### Section: Free Adult Beta Waitlist Banner

**Source files:** `/src/components/sections/BetaWaitlistBanner.tsx`

**Current heading:**
`Help test private family Minecraft hosting in South Africa`

**Current description:**
`No card details needed and no live server starts today. Leave an adult email and optional device info to hear when beta testing opens.`

**Buttons / CTAs:**
- `Join the Beta Waitlist` (`/beta`)

**Other visible copy:**
- Eyebrow: `Free Adult Beta Waitlist (18+)`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

## PAGE: How It Works (`/how-it-works`)

### Section: Page SEO Metadata

**Source files:** `/src/pages/HowItWorksPage.tsx`

**Current heading:**
(None)

**Current description:**
`See the planned four-step GameHub family journey from creating a parent-owned environment to approving Minecraft players.`

**Buttons / CTAs:**
(None)

**Other visible copy:**
- `<title>`: `How It Works | GameHub South Africa`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

### Section: Page Header (Family Onboarding Journey)

**Source files:** `/src/pages/HowItWorksPage.tsx`

**Current heading:**
`How private family Minecraft hosting will work`

**Current description:**
`Parents shouldn’t have to set up home routers, manage command-line Java servers, or leave children in unmoderated public lobbies. Cloud hosting is not open yet; below is the setup flow we are building for beta cohorts.`

**Buttons / CTAs:**
- `Join Beta Waitlist` (`/beta`)
- `Check Device Compatibility` (`/compatibility`)

**Other visible copy:**
- Eyebrow: `Family Onboarding Journey · In Development`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

### Section: Four-Step Journey Cards

**Source files:** `/src/components/sections/HowItWorks.tsx`, `/src/data/features.ts`

**Current heading:**
`Four steps from parent setup to family play`

**Current description:**
`Cloud hosting is still in development. Here is how setting up and joining a family world will work once beta access opens.`

**Buttons / CTAs:**
(None)

**Other visible copy:**
- Eyebrow: `How GameHub Will Work`
- Step `01` (`Planned cloud onboarding`): `Set up your family space` — `A parent or guardian opens a private GameHub family account as the owner (coming in upcoming beta rounds).`
- Step `02` (`Java local import verified`): `Choose a world` — `Pick a planned GameHub world or bring your own Java Edition world, resource pack, or datapack.`
- Step `03` (`Local enforcement verified`): `Approve players` — `Add only trusted family members and invited friends to your allowlist, with your own playtime rules.`
- Step `04` (`Waitlist registration open`): `Connect through Minecraft` — `Everyone joins from their supported Minecraft device once hosted beta access opens.`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

### Section: Local Development vs. Cloud Beta Scope

**Source files:** `/src/pages/HowItWorksPage.tsx`

**Current heading:**
- Card 1 heading: `What works in local development`
- Card 2 heading: `What is still waiting for cloud beta`

**Current description:**
- Card 1 body `[PROVISIONAL CAPABILITY CLAIM]`:
  `Local Paper and native Bedrock server lifecycles, parent session rules, rewards ledger tracking, and Java world imports are verified in local tests. Java resource packs and datapacks are documented as locally supported.`
- Card 2 body `[PROVISIONAL CAPABILITY CLAIM]`:
  `Public family cloud hosting, mixed Java/Bedrock cloud cross-play, and Android or iOS hosted joining are still in testing or not yet certified. Joining the waitlist today does not start a live server.`

**Buttons / CTAs:**
(None)

**Other visible copy:**
(None)

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

### Section: Free Adult Beta Waitlist Banner

**Source files:** `/src/components/sections/BetaWaitlistBanner.tsx`

**Current heading:**
`Help test private family Minecraft hosting in South Africa`

**Current description:**
`No card details needed and no live server starts today. Leave an adult email and optional device info to hear when beta testing opens.`

**Buttons / CTAs:**
- `Join the Beta Waitlist` (`/beta`)

**Other visible copy:**
- Eyebrow: `Free Adult Beta Waitlist (18+)`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

## PAGE: Features (`/features`)

### Section: Page SEO Metadata

**Source files:** `/src/pages/FeaturesPage.tsx`

**Current heading:**
(None)

**Current description:**
`Explore GameHub family Minecraft hosting features alongside our transparent provisional engineering status registry.`

**Buttons / CTAs:**
(None)

**Other visible copy:**
- `<title>`: `Features & Provisional Capability Registry | GameHub`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

### Section: Page Header (Features & Build Status)

**Source files:** `/src/pages/FeaturesPage.tsx`

**Current heading:**
`Every feature backed by an explicit engineering status`

**Current description:**
`We keep local development progress separate from live cloud readiness, so you always know what actually works today.`

**Buttons / CTAs:**
(None)

**Other visible copy:**
- Eyebrow: `Features & Build Status`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

### Section: Feature Pillars (Three Core Pillars)

**Source files:** `/src/components/sections/FeaturePillars.tsx`, `/src/data/features.ts`

**Current heading:**
`Play, control, and explore together`

**Current description:**
`Built for parents who want private multiplayer without fighting routers or server commands. Each card below shows its real build status.`

**Buttons / CTAs:**
(None)

**Other visible copy:**
- Eyebrow: `Three Core Pillars`
- Card 1: `In Testing (Cross-Play) · Local Core Verified` | `Play Together` | `Private family hosting so parents don’t have to mess with routers, port forwarding, or open public lobbies.`
  - `Invite-only family servers with no random public players.`
  - `Local Paper and Bedrock server setups verified in engineering tests.`
  - `Mixed Java and Bedrock cloud cross-play is in testing. Universal device support is not promised.`
  - Image `alt`: `South African children smiling together in a Minecraft-inspired voxel world`
- Card 2: `Verified in Local Development` | `Stay in Control` | `Practical tools for parents to decide who can join, when the world is open, and when play stops.`
  - `Parent-owned family space with approved player allowlists.`
  - `Playtime windows and instant access removal from one place.`
  - `Clear boundary: controls apply to GameHub servers only, alongside Microsoft and device limits.`
  - Image `alt`: `Parent and child reviewing GameHub family controls together`
- Card 3: `Local Java Imports Verified · Catalogue Planned` | `Explore Worlds` | `Ready-to-play worlds on our roadmap, plus local Java world, resource pack, and datapack imports.`
  - `Local Java world imports verified; Java resource packs and datapacks locally documented.`
  - `Curated world library planned with options to reset or keep your builds.`
  - `Automatic Bedrock imports and custom skin installation are not available right now.`
  - Image `alt`: `Sunlit voxel valley with waterfall and glowing portal`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

### Section: Provisional Engineering Capability Registry (13 Capabilities)

**Source files:** `/src/pages/FeaturesPage.tsx`, `/src/data/capabilities.ts`, `/src/components/ui/StatusBadge.tsx`

**Current heading:**
`Where each feature stands`

**Current description:**
`Every feature below needs formal engineering sign-off before moving from local tests to live cloud hosting.`

**Buttons / CTAs:**
(None)

**Other visible copy:**
- Eyebrow: `Engineering Sign-Off Status`
- `[PROVISIONAL CAPABILITY CLAIM]` All 13 capability cards:
  1. **`paper-lifecycle`**:
     - Pillar: `Play Together` | Badge: `Verified in local development`
     - Name: `Local Paper server management`
     - Summary: `Automatic start, stop, backup, and clean shutdown tested on local Paper servers.`
     - Boundary note: `Local development milestone only. Managed cloud hosting is not live yet.`
  2. **`parental-sessions`**:
     - Pillar: `Stay in Control` | Badge: `Verified in local development`
     - Name: `Parent session controls`
     - Summary: `Player allowlists, play windows, and instant access removal tested locally.`
     - Boundary note: `Applies to GameHub servers only, separate from Microsoft or device parental controls.`
  3. **`rewards-ledger`**:
     - Pillar: `Stay in Control` | Badge: `Verified in local development`
     - Name: `Rewards ledger`
     - Summary: `Local ledger tracking parent-approved achievement allowances and activity milestones.`
     - Boundary note: `No real-money payments or commercial vouchers are active in beta.`
  4. **`java-world-imports`**:
     - Pillar: `Explore Worlds` | Badge: `Verified in local development`
     - Name: `Java world imports`
     - Summary: `Importing standard Minecraft Java Edition world folders and archives works in local tests.`
     - Boundary note: `Automatic Bedrock world imports are not supported.`
  5. **`java-packs-datapacks`**:
     - Pillar: `Explore Worlds` | Badge: `Documented as locally supported`
     - Name: `Java resource packs and datapacks`
     - Summary: `Compatible Java Edition resource packs and datapacks can be loaded locally.`
     - Boundary note: `Custom skin installation and automatic Bedrock behaviour pack imports are not available.`
  6. **`native-bedrock-server`**:
     - Pillar: `Play Together` | Badge: `Verified in local development`
     - Name: `Native Bedrock server`
     - Summary: `Local Bedrock server startup, backup, and shutdown verified in engineering tests.`
     - Boundary note: `Hosted cloud Bedrock setup still needs certification.`
  7. **`mixed-crossplay`**:
     - Pillar: `Play Together` | Badge: `In testing / planned certification`
     - Name: `Mixed Java/Bedrock cloud cross-play`
     - Summary: `Bridge letting compatible Java and Bedrock players share one world.`
     - Boundary note: `Needs parity testing first; universal cross-play is not promised.`
  8. **`mobile-hosted-joining`**:
     - Pillar: `Play Together` | Badge: `Not cloud-certified`
     - Name: `Android and iOS hosted joining`
     - Summary: `Joining a hosted GameHub world directly by server address from mobile Bedrock.`
     - Boundary note: `Not certified for public cloud hosting yet; tracked separately from Windows Bedrock.`
  9. **`console-joining`**:
     - Pillar: `Play Together` | Badge: `Not certified`
     - Name: `Console joining (PlayStation, Xbox, Switch)`
     - Summary: `Connecting to private external servers from gaming consoles.`
     - Boundary note: `Consoles restrict custom server addresses without partner access or DNS workarounds.`
  10. **`paid-cloud-provisioning`**:
      - Pillar: `Platform & Roadmap` | Badge: `Planned`
      - Name: `Hosted family worlds in South Africa`
      - Summary: `On-demand South African hosted family worlds with managed backups and uptime.`
      - Boundary note: `No pricing, billing, or automatic server setup is active during the free waitlist.`
  11. **`ai-parent-repairs`**:
      - Pillar: `Platform & Roadmap` | Badge: `Planned`
      - Name: `Parent-approved AI troubleshooting`
      - Summary: `Five-step check: Question, Diagnosis, Suggested Action, Parent Approval, and Verified Outcome.`
      - Boundary note: `Never makes automatic server changes without a parent approving first.`
  12. **`isikolo-vouchers`**:
      - Pillar: `Platform & Roadmap` | Badge: `Planned`
      - Name: `Isikolo learning rewards`
      - Summary: `Future learning milestones issued by verified education partners under parent limits.`
      - Boundary note: `Concept only. No school partnerships or live vouchers exist yet.`
  13. **`bedrock-auto-and-skins`**:
      - Pillar: `Explore Worlds` | Badge: `Unsupported in current scope`
      - Name: `Automatic Bedrock imports & skin installation`
      - Summary: `Right now only Java world, resource pack, and datapack imports are supported in local scope.`
      - Boundary note: `GameHub does not offer automatic Bedrock world importing or custom skin installation.`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

### Section: GameHub AI & Learning & Isikolo Roadmap

**Source files:** `/src/components/sections/AiAndIsikoloRoadmap.tsx`, `/src/data/features.ts`

**Current heading:**
- `GameHub AI`
- `Learning & Isikolo Rewards`

**Current description:**
- `Authorized server checks with parent-approved changes only.`
- `Our longer-term plan is to let verified South African schools and learning partners reward in-world study milestones. No school partnerships or live vouchers exist yet.`

**Buttons / CTAs:**
(None)

**Other visible copy:**
- Eyebrows: `Planned Feature` | `Future Vision · Not Live`
- Image `alt`s:
  - `Friendly green-screened GameHub diagnostic helper character illustration`
  - `Open voxel storybook beneath a gold achievement star`
- `GameHub AI` steps (`01 Question` – `05 Verified Outcome`) and disclaimer:
  - `01` `Question`: `A parent asks why a world stopped or a pack failed to load.`
  - `02` `Diagnosis`: `Authorized diagnostics check the server logs for the cause.`
  - `03` `Suggested Action`: `GameHub suggests a plain-language fix without server jargon.`
  - `04` `Parent Approval`: `Nothing changes unless the guardian explicitly approves.`
  - `05` `Verified Outcome`: `The approved change runs and shows a clear result.`
  - `No automatic server changes happen without a parent clicking approve. South African language support for GameHub AI will only be listed as live after testing.`
- `Learning & Isikolo Rewards` gates (`Checks required before any learning rewards go live`):
  - `Parent or guardian approval before any child takes part`
  - `Strict child privacy protection: no public student leaderboards or data resale`
  - `Identity checks for verified school and reward partners`
  - `Fraud checks on learning triggers before rewards are issued`
  - `Parent-set limits on playtime and how often rewards apply`
  - `Formal licensing and partner sign-off before launch`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

### Section: Free Adult Beta Waitlist Banner

**Source files:** `/src/components/sections/BetaWaitlistBanner.tsx`

**Current heading:**
`Help test private family Minecraft hosting in South Africa`

**Current description:**
`No card details needed and no live server starts today. Leave an adult email and optional device info to hear when beta testing opens.`

**Buttons / CTAs:**
- `Join the Beta Waitlist` (`/beta`)

**Other visible copy:**
- Eyebrow: `Free Adult Beta Waitlist (18+)`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

## PAGE: Family Safety (`/family-safety`)

### Section: Page SEO Metadata

**Source files:** `/src/pages/FamilySafetyPage.tsx`

**Current heading:**
(None)

**Current description:**
`Understand how GameHub server-scoped parent ownership, player allowlists, schedules, and access revocation work alongside Microsoft device controls.`

**Buttons / CTAs:**
(None)

**Other visible copy:**
- `<title>`: `Family Safety & Parent Controls | GameHub`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

### Section: Page Header (Parent Ownership & Server Controls)

**Source files:** `/src/pages/FamilySafetyPage.tsx`

**Current heading:**
`Parent controls with clear, honest boundaries`

**Current description:**
`GameHub puts a parent or guardian in charge of the family Minecraft server, without claiming to monitor every app or public server on a child’s device.`

**Buttons / CTAs:**
(None)

**Other visible copy:**
- Eyebrow: `Parent Ownership · Server Controls`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

### Section: Family Safety Preview

**Source files:** `/src/components/sections/FamilySafetyPreview.tsx`

**Current heading:**
`Practical controls for your GameHub server`

**Current description:**
`Parent session controls work in local development. We state clearly what GameHub manages, and what stays outside our reach.`

**Buttons / CTAs:**
- `Read Full Safety Scope` (`/family-safety`)

**Other visible copy:**
- Eyebrow: `Family Safety & Boundaries`
- Boundary box:
  `Server-only boundary: GameHub does not monitor offline single-player worlds, public third-party servers, or device screen time. Microsoft Family Safety and device controls stay separate.`
- Four control cards:
  - `Parent account ownership`: `An adult guardian creates and owns the family account, terms, and player approvals.`
  - `Approved player identities`: `Only Minecraft accounts on your allowlist can join your family world.`
  - `Time & schedule policies`: `Set open hours and daily or weekly play allowances for your GameHub server.`
  - `Session & server visibility`: `Check server session history and remove a player’s access right away if needed.`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

### Section: What GameHub Controls vs. What Stays Separate

**Source files:** `/src/pages/FamilySafetyPage.tsx`

**Current heading:**
- Card 1 heading: `What GameHub controls`
- Card 2 heading: `What stays separate`

**Current description:**
(None)

**Buttons / CTAs:**
(None)

**Other visible copy:**
- Card 1 (`What GameHub controls`):
  - `• Adult-owned family accounts and beta waitlist registration (18+).`
  - `• Explicit allowlists controlling which Minecraft accounts may connect.`
  - `• Server play-window schedules and session allowance limits.`
  - `• Immediate server-side access removal by the parent or guardian.`
  - `• Clear visibility into GameHub server join times and active sessions.`
- Card 2 (`What stays separate`):
  - `• Single-player offline Minecraft worlds saved locally on a device.`
  - `• Any external public Minecraft servers outside GameHub.`
  - `• Microsoft Family Safety multiplayer and chat permissions.`
  - `• Device-level screen time (Apple Screen Time, Google Family Link, Windows).`
  - `• No platform guarantees total child safety without guardian supervision.`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

### Section: Free Adult Beta Waitlist Banner

**Source files:** `/src/components/sections/BetaWaitlistBanner.tsx`

**Current heading:**
`Help test private family Minecraft hosting in South Africa`

**Current description:**
`No card details needed and no live server starts today. Leave an adult email and optional device info to hear when beta testing opens.`

**Buttons / CTAs:**
- `Join the Beta Waitlist` (`/beta`)

**Other visible copy:**
- Eyebrow: `Free Adult Beta Waitlist (18+)`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

## PAGE: Java vs. Bedrock Cross-Play (`/crossplay`)

### Section: Page SEO Metadata

**Source files:** `/src/pages/CrossPlayPage.tsx`

**Current heading:**
(None)

**Current description:**
`Clear explanation for South African parents on Minecraft Java Edition vs. Bedrock Edition, local verification vs. cloud cross-play testing, and import limits.`

**Buttons / CTAs:**
(None)

**Other visible copy:**
- `<title>`: `Java vs. Bedrock Cross-Play Explained | GameHub`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

### Section: Page Header (Java vs. Bedrock Explained)

**Source files:** `/src/pages/CrossPlayPage.tsx`

**Current heading:**
`Java vs. Bedrock explained without technical jargon`

**Current description:**
`Many South African families have one player on a Java PC laptop and another on Windows Bedrock or a tablet. Here is how Minecraft editions differ and what GameHub currently supports.`

**Buttons / CTAs:**
(None)

**Other visible copy:**
- Eyebrow: `Parent Guide · Editions & Imports`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

### Section: Editions & Import Limits Overview

**Source files:** `/src/pages/CrossPlayPage.tsx`

**Current heading:**
- Card 1: `Minecraft: Java Edition`
- Card 2: `Minecraft: Bedrock Edition`
- Card 3: `Imports & Skin Limits`

**Current description:**
- Card 1 `[PROVISIONAL CAPABILITY CLAIM]`:
  `Runs on Windows, macOS, and Linux computers. Local Paper server management, Java world imports, and locally documented Java resource packs and datapacks are farthest along.`
- Card 2 `[PROVISIONAL CAPABILITY CLAIM]`:
  `Runs on Windows PC, Android, iPhone/iPad, and consoles. Native Bedrock servers work in local tests, while Android/iOS hosted joining is not yet cloud-certified and consoles are not certified.`
- Card 3 `[PROVISIONAL CAPABILITY CLAIM]`:
  `Only Java world imports, Java resource packs, and Java datapacks are supported in our tested scope. Automatic Bedrock world imports and custom skin installation are not available.`

**Buttons / CTAs:**
- `Inspect Full Compatibility Matrix` (`/compatibility`)

**Other visible copy:**
(None)

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

### Section: Compatibility & Cross-Play Matrix (Full 8 Rows)

**Source files:** `/src/components/sections/CrossPlayMatrix.tsx`, `/src/data/capabilities.ts`, `/src/components/ui/StatusBadge.tsx`

**Current heading:**
`What works today, and what is still in testing`

**Current description:**
`Provisional engineering table: local development checks are kept separate from cloud readiness. Hosted beta access is not live yet.`

**Buttons / CTAs:**
- `All Devices`
- `Java PC & Cross-Play`
- `Bedrock PC & Mobile`
- `Consoles`

**Other visible copy:**
- Eyebrow: `Compatibility & Cross-Play`
- Table headers: `Device` | `Edition` | `How Players Join` | `Status` | `Notes & Limits`
- Mobile label: `Joining:`
- All 8 rows rendered in both mobile cards and desktop table (identical row copy to Homepage `Compatibility & Cross-Play Matrix` rows 1–8 above):
  1. `Windows, macOS & Linux PC` | `Java Edition` | `Direct Java server address & family allowlist` | `Verified in local development (cloud beta pending)` | `Verified` | `Supports local Java world imports and locally documented Java resource packs/datapacks. Hosted cloud access opens in beta.`
  2. `Windows 10 / 11 PC` | `Bedrock Edition` | `Bedrock server address (local server verified; cloud bridge in testing)` | `Native Bedrock verified locally; mixed cross-play in testing` | `Verified` | `Automatic Bedrock world imports and custom skin installation are not available. Mixed Java/Bedrock bridging is still in testing.`
  3. `Android Phones & Tablets` | `Bedrock Edition` | `Direct IP/Port server entry in Minecraft Bedrock` | `Not cloud-certified` | `In testing` | `Needs cloud endpoint certification, matching Bedrock version, and Microsoft account multiplayer permissions.`
  4. `iPhone & iPad (iOS / iPadOS)` | `Bedrock Edition` | `Direct IP/Port server entry in Minecraft Bedrock` | `Not cloud-certified` | `In testing` | `Tested separately from Android; needs local network permissions and matching Apple App Store Bedrock version.`
  5. `Mixed Java + Bedrock Family Household` | `Cross-Play Bridge` | `Paper server with Bedrock compatibility bridge` | `In testing / planned certification` | `In testing` | `Small differences in redstone, combat, or resource-pack visuals can occur between Java and Bedrock players.`
  6. `Xbox Series X|S & Xbox One` | `Bedrock Edition` | `Console featured server restrictions apply` | `Not certified` | `Unsupported` | `Xbox consoles restrict adding custom external server IP addresses natively. Not supported for initial beta.`
  7. `PlayStation 4 & PlayStation 5` | `Bedrock Edition` | `Console featured server restrictions apply` | `Not certified` | `Unsupported` | `PlayStation does not support custom third-party server addresses out of the box. Not supported for initial beta.`
  8. `Nintendo Switch` | `Bedrock Edition` | `Console featured server restrictions apply` | `Not certified` | `Unsupported` | `Nintendo Switch restricts direct external server connections without third-party DNS workarounds. Not certified.`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

### Section: Free Adult Beta Waitlist Banner

**Source files:** `/src/components/sections/BetaWaitlistBanner.tsx`

**Current heading:**
`Help test private family Minecraft hosting in South Africa`

**Current description:**
`No card details needed and no live server starts today. Leave an adult email and optional device info to hear when beta testing opens.`

**Buttons / CTAs:**
- `Join the Beta Waitlist` (`/beta`)

**Other visible copy:**
- Eyebrow: `Free Adult Beta Waitlist (18+)`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

## PAGE: Device Compatibility (`/compatibility`)

### Section: Page SEO Metadata

**Source files:** `/src/pages/CompatibilityPage.tsx`

**Current heading:**
(None)

**Current description:**
`Check factual device support states across Java PC, Windows Bedrock, Android, iPad, and gaming consoles.`

**Buttons / CTAs:**
(None)

**Other visible copy:**
- `<title>`: `Device Compatibility Matrix | GameHub South Africa`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

### Section: Page Header (Verified Device & Edition Compatibility)

**Source files:** `/src/pages/CompatibilityPage.tsx`

**Current heading:**
`Verified device & edition compatibility`

**Current description:**
`Each device type is tested on its own. Console support is separate from Android or iOS mobile support, and local tests do not mean cloud hosting is live yet.`

**Buttons / CTAs:**
(None)

**Other visible copy:**
- Eyebrow: `Device Support · Engineering Status`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

### Section: Compatibility & Cross-Play Matrix (Full 8 Rows)

**Source files:** `/src/components/sections/CrossPlayMatrix.tsx`, `/src/data/capabilities.ts`, `/src/components/ui/StatusBadge.tsx`

**Current heading:**
`What works today, and what is still in testing`

**Current description:**
`Provisional engineering table: local development checks are kept separate from cloud readiness. Hosted beta access is not live yet.`

**Buttons / CTAs:**
- `All Devices`
- `Java PC & Cross-Play`
- `Bedrock PC & Mobile`
- `Consoles`

**Other visible copy:**
- Eyebrow: `Compatibility & Cross-Play`
- Table headers: `Device` | `Edition` | `How Players Join` | `Status` | `Notes & Limits`
- Mobile label: `Joining:`
- All 8 rows rendered verbatim:
  1. `Windows, macOS & Linux PC` | `Java Edition` | `Direct Java server address & family allowlist` | `Verified in local development (cloud beta pending)` | `Verified` | `Supports local Java world imports and locally documented Java resource packs/datapacks. Hosted cloud access opens in beta.`
  2. `Windows 10 / 11 PC` | `Bedrock Edition` | `Bedrock server address (local server verified; cloud bridge in testing)` | `Native Bedrock verified locally; mixed cross-play in testing` | `Verified` | `Automatic Bedrock world imports and custom skin installation are not available. Mixed Java/Bedrock bridging is still in testing.`
  3. `Android Phones & Tablets` | `Bedrock Edition` | `Direct IP/Port server entry in Minecraft Bedrock` | `Not cloud-certified` | `In testing` | `Needs cloud endpoint certification, matching Bedrock version, and Microsoft account multiplayer permissions.`
  4. `iPhone & iPad (iOS / iPadOS)` | `Bedrock Edition` | `Direct IP/Port server entry in Minecraft Bedrock` | `Not cloud-certified` | `In testing` | `Tested separately from Android; needs local network permissions and matching Apple App Store Bedrock version.`
  5. `Mixed Java + Bedrock Family Household` | `Cross-Play Bridge` | `Paper server with Bedrock compatibility bridge` | `In testing / planned certification` | `In testing` | `Small differences in redstone, combat, or resource-pack visuals can occur between Java and Bedrock players.`
  6. `Xbox Series X|S & Xbox One` | `Bedrock Edition` | `Console featured server restrictions apply` | `Not certified` | `Unsupported` | `Xbox consoles restrict adding custom external server IP addresses natively. Not supported for initial beta.`
  7. `PlayStation 4 & PlayStation 5` | `Bedrock Edition` | `Console featured server restrictions apply` | `Not certified` | `Unsupported` | `PlayStation does not support custom third-party server addresses out of the box. Not supported for initial beta.`
  8. `Nintendo Switch` | `Bedrock Edition` | `Console featured server restrictions apply` | `Not certified` | `Unsupported` | `Nintendo Switch restricts direct external server connections without third-party DNS workarounds. Not certified.`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

### Section: Content & World Import Support

**Source files:** `/src/pages/CompatibilityPage.tsx`

**Current heading:**
`Content & World Import Support`

**Current description:**
`Verified locally: Java world imports. Documented locally: Java resource packs and datapacks. Not available: automatic Bedrock world imports or custom skin installation.`

**Buttons / CTAs:**
(None)

**Other visible copy:**
`[PROVISIONAL CAPABILITY CLAIM]`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

### Section: Free Adult Beta Waitlist Banner

**Source files:** `/src/components/sections/BetaWaitlistBanner.tsx`

**Current heading:**
`Help test private family Minecraft hosting in South Africa`

**Current description:**
`No card details needed and no live server starts today. Leave an adult email and optional device info to hear when beta testing opens.`

**Buttons / CTAs:**
- `Join the Beta Waitlist` (`/beta`)

**Other visible copy:**
- Eyebrow: `Free Adult Beta Waitlist (18+)`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

## PAGE: Curated Worlds Preview (`/worlds`)

### Section: Page SEO Metadata

**Source files:** `/src/pages/WorldsPage.tsx`

**Current heading:**
(None)

**Current description:**
`See planned Minecraft Survival, Creative, Adventure, and Challenge world concepts for GameHub.`

**Buttons / CTAs:**
(None)

**Other visible copy:**
- `<title>`: `Curated Worlds Preview | GameHub South Africa`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

### Section: Page Header (Curated Family Worlds & Personal Java Imports)

**Source files:** `/src/pages/WorldsPage.tsx`

**Current heading:**
`Curated family worlds & personal Java imports`

**Current description:**
`These catalogue entries are concepts for worlds planned for GameHub. Right now, Java world imports are verified locally and Java resource packs/datapacks are locally documented. Automatic Bedrock world imports and custom skin installation are not available.`

**Buttons / CTAs:**
(None)

**Other visible copy:**
- Eyebrow: `Editorial Preview · Planned Content`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

### Section: Planned Worlds Catalogue (Full)

**Source files:** `/src/components/sections/WorldCatalogue.tsx`, `/src/components/sections/WorldCard.tsx`, `/src/data/worldsCatalogue.ts`

**Current heading:**
`Worlds planned for family play`

**Current description:**
`Examples of worlds we are planning for GameHub, alongside local Java world, resource pack, and datapack imports. No third-party Marketplace content is sold here.`

**Buttons / CTAs:**
- Filter buttons (`aria-label="Filter planned worlds by gameplay type"`):
  - `All`
  - `Survival`
  - `Creative`
  - `Adventure`
  - `Challenge`

**Other visible copy:**
- Eyebrow: `Planned Worlds Preview`
- Card metadata labels: `Edition:`, `Game version:`, `World mode:`, `Eligibility:`
- All 4 world entries (`WORLDS_CATALOGUE`, same fields as Homepage World Catalogue section):
  1. `Survival · Editorial Preview: Planned for Beta` | `Highveld Valley Homestead` — `A relaxed survival valley built for cooperative building, shared farms, and unhurried evening play.` | `Java Edition (local import verified); Bedrock bridging in testing` | `Java 1.21.x` | `Persistent` | `Planned Family Beta Preview (Free during beta)` | `Original GameHub preview concept · No third-party Marketplace assets` | Alt: `Voxel timber cottage beside a mountain lake and pine forest`
  2. `Creative · Editorial Preview: Planned for Beta` | `Blossom Courtyard Sanctuary` — `A roomy creative sandbox where siblings and parents can build gardens, houses, and redstone projects together.` | `Java Edition (local import verified)` | `Java 1.21.x` | `Resettable or Persistent` | `Planned Family Beta Preview (Free during beta)` | `Original GameHub preview concept · No third-party Marketplace assets` | Alt: `Voxel domed pavilion surrounded by blossom trees and mountain peaks`
  3. `Adventure · Editorial Preview: Planned for Beta` | `Sunstone Ruins Expedition` — `A cooperative puzzle and exploration map designed to reset cleanly after a weekend family playthrough.` | `Java Edition with Java datapack support (locally documented)` | `Java 1.21.x` | `Resettable` | `Planned Family Beta Preview (Free during beta)` | `Original GameHub preview concept · No third-party Marketplace assets` | Alt: `Golden voxel temple ruins glowing inside a canyon`
  4. `Challenge · Editorial Preview: Planned for Beta` | `Twilight Archway Challenge` — `Team obstacle stages and timed challenges made for group play without public server griefing.` | `Java Edition with Java datapack support (locally documented)` | `Java 1.21.x` | `Resettable` | `Planned Family Beta Preview (Free during beta)` | `Original GameHub preview concept · No third-party Marketplace assets` | Alt: `Lantern-lit stone archway portal beneath twilight mountains`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

### Section: Free Adult Beta Waitlist Banner

**Source files:** `/src/components/sections/BetaWaitlistBanner.tsx`

**Current heading:**
`Help test private family Minecraft hosting in South Africa`

**Current description:**
`No card details needed and no live server starts today. Leave an adult email and optional device info to hear when beta testing opens.`

**Buttons / CTAs:**
- `Join the Beta Waitlist` (`/beta`)

**Other visible copy:**
- Eyebrow: `Free Adult Beta Waitlist (18+)`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

## PAGE: Join the Beta Waitlist (`/beta`)

### Section: Page SEO Metadata

**Source files:** `/src/pages/BetaSignupPage.tsx`

**Current heading:**
(None)

**Current description:**
`Register as an adult parent or guardian (18+) for the free GameHub South Africa beta waitlist.`

**Buttons / CTAs:**
(None)

**Other visible copy:**
- `<title>`: `Join the Beta Waitlist | GameHub South Africa`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

### Section: Waitlist Intro & What Happens When You Join

**Source files:** `/src/pages/BetaSignupPage.tsx`

**Current heading:**
- Page H1: `Join the GameHub Beta Waitlist`
- Info box H2: `What happens when you join`

**Current description:**
`We are inviting South African parents and guardians (18+) to register interest for upcoming beta testing rounds.`

**Buttons / CTAs:**
(None)

**Other visible copy:**
- Eyebrow: `Free Adult Waitlist (18+) · In Development`
- Info box bullets:
  - `• No payment or card details are needed during the beta.`
  - `• No live Minecraft server is created today.`
  - `• We never ask for children’s names or Minecraft gamer tags here.`
  - `• Marketing updates need separate optional consent and start unchecked.`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

### Section: Adult Beta Signup Form (Labels, Options, Validation & Simulation Notice)

**Source files:** `/src/components/forms/BetaSignupForm.tsx`, `/src/utils/betaSimulation.ts`

**Current heading:**
(None)

**Current description:**
(None)

**Buttons / CTAs:**
- Submit button: `Join the Beta Waitlist`

**Other visible copy:**
- Simulated preview banner `[SIMULATED PREVIEW NOTICE]`:
  - Title: `Development Preview: Simulated Waitlist Only`
  - Body: `This local preview simulates email verification in your browser without sending real emails, taking payments, or starting a live Minecraft server.`
- Validation summary alert (dynamic when `errorCount > 0`):
  - Singular (`errorCount === 1`): `Please complete the 1 highlighted required field below.`
  - Plural (`errorCount > 1`): `Please complete the ${errorCount} highlighted required fields below.`
- Field 1 — Adult Email:
  - Label: `1. Adult email address *`
  - Help text: `Parent or guardian email only. We never ask for children’s names or Minecraft usernames.`
  - Placeholder: `parent@example.co.za`
  - Validation error: `Please enter a valid adult email address.`
- Field 2 — Optional Device Selection:
  - Legend: `2. Which devices does your family play Minecraft on? (Optional)`
  - Help text: `Helps us prioritise beta testing by device. Ticking a device does not mean cloud support is certified yet.`
  - Device checkbox options (`BETA_DEVICE_OPTIONS`):
    - `Java PC`
    - `Windows Bedrock`
    - `Android`
    - `iPhone / iPad`
    - `PlayStation`
    - `Xbox`
    - `Nintendo Switch`
- Field 3 — Eligibility & Consent:
  - Legend: `3. Eligibility & consent`
  - Checkbox 1 label: `I confirm that I am 18 years or older. *`
  - Checkbox 1 validation error: `You must confirm that you are 18 years or older to join the beta waitlist.`
  - Checkbox 2 label: `I have read and accept the beta terms (draft) and acknowledge the privacy notice (draft). *`
    - Inline link 1: `beta terms (draft)` (`/terms`)
    - Inline link 2: `privacy notice (draft)` (`/privacy`)
  - Checkbox 2 validation error: `Please accept the draft beta terms and acknowledge the privacy notice.`
  - Checkbox 3 label (optional marketing, unchecked by default):
    `Send me occasional GameHub product and marketing updates. Optional: not required for waitlist registration, and you can unsubscribe at any time.`
    - Inline link: `unsubscribe` (`/unsubscribe`)
  - Checkbox 4 label (`[SIMULATED PREVIEW NOTICE]`):
    `Simulated anti-bot check (replaces Cloudflare Turnstile in this local preview) *`
  - Checkbox 4 validation error: `Please complete the preview verification check.`
- Submit footer note:
  `Public registration will use a secure backend, real email verification, server-side validation, and approved company details.`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

## PAGE: Check Your Email (`/beta/check-email`)

### Section: Page SEO Metadata

**Source files:** `/src/pages/BetaCheckEmailPage.tsx`

**Current heading:**
(None)

**Current description:**
`Waitlist registration acknowledgement and simulated verification link for the GameHub development preview.`

**Buttons / CTAs:**
(None)

**Other visible copy:**
- `<title>`: `Check Your Email | GameHub Beta Waitlist`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

### Section: Privacy-Preserving Waitlist Acknowledgement

**Source files:** `/src/pages/BetaCheckEmailPage.tsx`, `/src/utils/betaSimulation.ts`

**Current heading:**
`Check your email to confirm`

**Current description:**
`If that email address is eligible, a simulated verification link is ready below. Joining the waitlist does not create a paid subscription or start a live Minecraft server.`

**Buttons / CTAs:**
(None)

**Other visible copy:**
- Eyebrow: `Privacy-Preserving Waitlist Acknowledgement`
- Privacy note:
  `For privacy, this confirmation is identical whether or not that email address was already on the list.`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

### Section: Simulated Email Inbox & Conditional Token States

**Source files:** `/src/pages/BetaCheckEmailPage.tsx`

**Current heading:**
- Token present state H2: `Simulated single-use verification link (24-hour expiry)`

**Current description:**
- Token present state body `[SIMULATED PREVIEW NOTICE]`:
  `Because email delivery is simulated in this preview, use the button below to test verification or test an expired link.`

**Buttons / CTAs:**
- Token present state links/buttons:
  - `Open Simulated Verification Link` (`/beta/verified?token=...`)
  - `Simulate 24h Expiry` (changes label after click to `Token Marked Expired`)
  - Expiry simulation inline action button (after click): `Open link now to verify expired error handling`
- No-token state link:
  - `Return to the Beta Waitlist form` (`/beta`)

**Other visible copy:**
- Token present eyebrow `[SIMULATED PREVIEW NOTICE]`: `Development Preview Only: Simulated Email Inbox`
- Post-expiry simulation message:
  `Simulated token marked expired. Open link now to verify expired error handling.`
- No-token fallback card (shown if page is visited directly without navigation state):
  `No active simulated token is attached to this navigation state. Return to the Beta Waitlist form to generate a simulated verification link.`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

## PAGE: Email Verification Status (`/beta/verified`)

### Section: Page SEO Metadata

**Source files:** `/src/pages/BetaVerifiedPage.tsx`

**Current heading:**
(None)

**Current description:**
`Verification outcome for your GameHub South Africa beta waitlist registration.`

**Buttons / CTAs:**
(None)

**Other visible copy:**
- `<title>`: `Email Verification Status | GameHub Beta`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

### Section: Verification Outcome Header

**Source files:** `/src/pages/BetaVerifiedPage.tsx`

**Current heading:**
`Verification Outcome`

**Current description:**
(None)

**Buttons / CTAs:**
(None)

**Other visible copy:**
- Eyebrow: `Beta Waitlist Verification`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

### Section: Email Verification State Outcomes (Loading, Verified, Expired, Invalid/Used)

**Source files:** `/src/components/forms/EmailVerificationState.tsx`, `/src/utils/betaSimulation.ts`

**Current heading:**
- Conditional H2 (`outcome === 'verified'`): `Simulated Waitlist Entry Verified`
- Conditional H2 (`outcome === 'expired'`): `Verification Link Expired`
- Conditional H2 (`outcome === 'invalid_or_used'`): `Verification Link Used or Invalid`

**Current description:**
- Outcome message (`outcome === 'verified'`) `[SIMULATED PREVIEW NOTICE]`:
  `Simulated email verification complete. Your adult beta waitlist entry is marked verified in this local preview.`
- Outcome message (`outcome === 'expired'`) `[SIMULATED PREVIEW NOTICE]`:
  `This simulated verification link has expired (24-hour window). Please submit the waitlist form again to generate a new link.`
- Outcome message (`outcome === 'invalid_or_used'` with empty token) `[SIMULATED PREVIEW NOTICE]`:
  `No verification token was provided. Please request a fresh verification link from the beta waitlist form.`
- Outcome message (`outcome === 'invalid_or_used'` with invalid/replayed token) `[SIMULATED PREVIEW NOTICE]`:
  `This simulated verification link has already been used or is invalid.`

**Buttons / CTAs:**
- Primary CTA when verified: `Review Compatibility Matrix` (`/compatibility`)
- Primary CTA when expired or invalid/used: `Request New Simulated Link` (`/beta`)
- Secondary CTA (all settled outcomes): `Return Home` (`/`)

**Other visible copy:**
- Loading state before evaluation completes: `Checking simulated verification token...`
- Eyebrow (all settled outcomes) `[SIMULATED PREVIEW NOTICE]`: `Development Preview: Simulated Verification Result`
- Verified-only extra details box:
  - Marketing status label: `Marketing updates preference:`
  - When opted in: `Opted in (optional, and you can unsubscribe anytime).`
  - When not opted in: `Not opted in (waitlist-only verification).`
  - Preview reminder:
    `No paid subscription has been created and no Minecraft server has been provisioned. Refreshing this page will test single-use replay rejection.`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

## PAGE: Privacy Notice (Draft) (`/privacy`)

### Section: Page SEO Metadata

**Source files:** `/src/pages/PrivacyPage.tsx`

**Current heading:**
(None)

**Current description:**
`Draft POPIA privacy notice for the GameHub South Africa preview, showing what waitlist details we collect and how to ask for updates or deletion.`

**Buttons / CTAs:**
(None)

**Other visible copy:**
- `<title>`: `Privacy Notice (Draft) | GameHub South Africa`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

### Section: Draft Legal Warning Banner & Notice Header `[DRAFT LEGAL TEXT]`

**Source files:** `/src/pages/PrivacyPage.tsx`, `/src/data/locales.ts`

**Current heading:**
`GameHub South Africa Privacy Notice (Draft)`

**Current description:**
`Prepared in alignment with South Africa’s Protection of Personal Information Act (POPIA).`

**Buttons / CTAs:**
(None)

**Other visible copy:**
- Draft legal banner title (`EN_ZA_COPY.draftLegalBanner`):
  `DRAFT: LEGAL REVIEW REQUIRED`
- Draft legal banner text:
  `This privacy notice is a development preview draft. Registered South African legal entity particulars, Information Officer contact details (registered with the SA Information Regulator), final retention periods, and cross-border sub-processor disclosures must be approved before public beta launch.`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

### Section: Privacy Policy Sections 1–4 `[DRAFT LEGAL TEXT]`

**Source files:** `/src/pages/PrivacyPage.tsx`

**Current heading:**
- Section 1: `1. Responsible Party & Information Officer`
- Section 2: `2. What Waitlist Details We Collect`
- Section 3: `3. Hosting Region & Cross-Border Review`
- Section 4: `4. Analytics Consent & Marketing Opt-Out`

**Current description:**
- Section 1:
  - `Operating Entity: [Pending verified company registration details (DRAFT)]`
  - `Information Officer: [Pending official designation & SA Information Regulator registration (DRAFT)]`
- Section 2:
  - `The waitlist only asks for a parent or guardian’s email address, optional device choices, 18+ and terms confirmations, and a separate optional marketing opt-in.`
  - `We never ask for children’s names, birthdates, or Minecraft usernames on the waitlist.`
- Section 3:
  - `Our preferred production marketing database region is Google Cloud Johannesburg (africa-south1), kept separate from GameHub game servers. Transactional email, anti-bot verification (Cloudflare Turnstile), and backups will each be checked for POPIA Section 72 cross-border compliance before launch.`
- Section 4:
  - `Optional analytics stay off until you allow them, and they never store email addresses or child details. Marketing emails require a separate unchecked opt-in and can be switched off anytime via the unsubscribe page.`

**Buttons / CTAs:**
- Inline link in Section 4: `the unsubscribe page` (`/unsubscribe`)

**Other visible copy:**
(None)

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

### Section: Section 5 — Language Accessibility Roadmap (12 Locales) `[DRAFT LEGAL TEXT]`

**Source files:** `/src/pages/PrivacyPage.tsx`, `/src/data/locales.ts`

**Current heading:**
`5. Language Accessibility Roadmap`

**Current description:**
`Only reviewed translations are published. South African Sign Language (SASL) support requires specialist-validated signed-video content rather than automated text substitution.`

**Buttons / CTAs:**
(None)

**Other visible copy:**
- All 12 `SOUTH_AFRICAN_LOCALE_ROADMAP` entries:
  1. `English (South Africa)` — `Reviewed & Active`
  2. `Afrikaans` — `Planned Translation`
  3. `isiZulu` — `Planned Translation`
  4. `isiXhosa` — `Planned Translation`
  5. `Sepedi` — `Planned Translation`
  6. `Setswana` — `Planned Translation`
  7. `Sesotho` — `Planned Translation`
  8. `Xitsonga` — `Planned Translation`
  9. `siSwati` — `Planned Translation`
  10. `Tshivenda` — `Planned Translation`
  11. `isiNdebele` — `Planned Translation`
  12. `South African Sign Language (SASL)` — `Specialist SASL Video Required`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

### Section: Privacy Update or Deletion Request Form `[SIMULATED PREVIEW NOTICE]`

**Source files:** `/src/components/forms/PrivacyRequestForm.tsx`, `/src/utils/betaSimulation.ts`

**Current heading:**
`Request a Privacy Update or Deletion (Preview)`

**Current description:**
`Preview form to ask for access, correction, deletion, or to object to processing. Live requests will confirm email ownership first.`

**Buttons / CTAs:**
- Submit button: `Submit Simulated Privacy Request`

**Other visible copy:**
- Email field label: `Registered email address *`
- Request type label: `Request type`
- Request type `<option>` values:
  - `Delete my beta waitlist record` (`deletion`)
  - `Access stored record summary` (`access`)
  - `Correct device preferences / details` (`correction`)
  - `Object to processing` (`objection`)
- Details field label: `Extra details (optional)`
- Validation error (`submitPrivacyRequest`): `Please provide a valid email address for verification.`
- UI fallback error (if `res.error` omitted): `Invalid request.`
- Simulated confirmation message (dynamic template): `Simulated POPIA request logged (${requestId}).` (example ID format: `POPIA-...`)

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

## PAGE: Website & Beta Terms (Draft) (`/terms`)

### Section: Page SEO Metadata

**Source files:** `/src/pages/TermsPage.tsx`

**Current heading:**
(None)

**Current description:**
`Draft website and free adult beta waitlist terms for the GameHub South Africa preview.`

**Buttons / CTAs:**
(None)

**Other visible copy:**
- `<title>`: `Website & Beta Terms (Draft) | GameHub South Africa`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

### Section: Draft Legal Warning Banner & Terms Header `[DRAFT LEGAL TEXT]`

**Source files:** `/src/pages/TermsPage.tsx`, `/src/data/locales.ts`

**Current heading:**
`Website & Beta Waitlist Terms (Draft)`

**Current description:**
(None)

**Buttons / CTAs:**
(None)

**Other visible copy:**
- Draft legal banner title: `DRAFT: LEGAL REVIEW REQUIRED`
- Draft legal banner text:
  `These terms are a development preview draft and must be approved alongside verified company particulars prior to public beta launch.`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

### Section: Terms Sections 1–4 & Independent Minecraft Disclaimer `[DRAFT LEGAL TEXT]`

**Source files:** `/src/pages/TermsPage.tsx`, `/src/data/locales.ts`

**Current heading:**
- Section 1: `1. Adult Eligibility (18+)`
- Section 2: `2. Free Waitlist Only, No Live Server Yet`
- Section 3: `3. Independent Minecraft Service Disclaimer`
- Section 4: `4. Privacy & Contact`

**Current description:**
- Section 1:
  `Beta waitlist registration is open strictly to adults aged 18 years or older acting as a parent, guardian, or authorized adult representative.`
- Section 2:
  `Joining the waitlist is free and needs no payment card. It doesn’t start a paid subscription or create a Minecraft server. We’ll send beta invites in stages as testing progresses.`
- Section 3:
  - `NOT AN OFFICIAL MINECRAFT PRODUCT OR SERVICE. NOT APPROVED BY OR ASSOCIATED WITH MOJANG OR MICROSOFT.`
  - `Families must hold valid, licensed copies of Minecraft on compatible devices to connect once beta hosting becomes available.`
- Section 4:
  - `Please review our Draft Privacy Notice or reach us via Contact & Support.`

**Buttons / CTAs:**
- Inline link 1 in Section 4: `Draft Privacy Notice` (`/privacy`)
- Inline link 2 in Section 4: `Contact & Support` (`/contact`)

**Other visible copy:**
(None)

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

## PAGE: Contact & Support (`/contact`)

### Section: Page SEO Metadata

**Source files:** `/src/pages/ContactPage.tsx`

**Current heading:**
(None)

**Current description:**
`Reach the GameHub South Africa team regarding family beta testing, compatibility, privacy, or partnership inquiries.`

**Buttons / CTAs:**
(None)

**Other visible copy:**
- `<title>`: `Contact & Support | GameHub South Africa`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

### Section: Support Intro & Official Contact Notice (Draft) `[DRAFT LEGAL TEXT]`

**Source files:** `/src/pages/ContactPage.tsx`

**Current heading:**
`Contact GameHub South Africa`

**Current description:**
`Have a question about Java vs. Bedrock compatibility, parent controls, or our upcoming beta? Send a test message in this preview.`

**Buttons / CTAs:**
(None)

**Other visible copy:**
- Eyebrow: `Support & Inquiries`
- Draft notice box:
  - Heading: `Official Contact Notice (Draft)`
  - Body: `Verified registered entity address and Information Officer email will be published here prior to public launch.`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

### Section: Contact Form (Topics, Validation & Simulated Confirmation) `[SIMULATED PREVIEW NOTICE]`

**Source files:** `/src/components/forms/ContactForm.tsx`, `/src/utils/betaSimulation.ts`

**Current heading:**
(None)

**Current description:**
(None)

**Buttons / CTAs:**
- Submit button: `Send Simulated Message`

**Other visible copy:**
- Preview notice box:
  `Development Preview: Submissions on this page are simulated locally in your browser and do not send external support emails yet.`
- Field labels:
  - `Your name *`
  - `Reply email address *`
  - `Topic`
  - `Message *`
- Topic `<option>` values:
  - `Family Beta Question` (default)
  - `Compatibility & Cross-Play`
  - `Privacy & POPIA Question`
  - `Education / Partner Inquiry`
- Validation error messages:
  - Name error: `Please enter your name.`
  - Email error: `Please enter a valid email address.`
  - Message error: `Please enter at least 10 characters.`
- Simulated success status box (dynamic template):
  - Title: `Simulated Inquiry Recorded (${referenceId})` (example ID format: `GH-MSG-...`)
  - Body: `In production, this form routes to our support desk. No real message was transmitted.`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

## PAGE: Unsubscribe from Marketing Updates (`/unsubscribe`)

### Section: Page SEO Metadata

**Source files:** `/src/pages/UnsubscribePage.tsx`

**Current heading:**
(None)

**Current description:**
`Withdraw optional marketing email consent for GameHub South Africa.`

**Buttons / CTAs:**
(None)

**Other visible copy:**
- `<title>`: `Unsubscribe from Marketing Updates | GameHub`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

### Section: Unsubscribe Intro

**Source files:** `/src/pages/UnsubscribePage.tsx`

**Current heading:**
`Unsubscribe from updates`

**Current description:**
`Opting out of marketing emails does not remove your verified beta waitlist spot. To ask for full record deletion, visit our Privacy Notice page.`

**Buttons / CTAs:**
(None)

**Other visible copy:**
- Eyebrow: `Optional Marketing Consent`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

### Section: Unsubscribe Form & Simulated Opt-Out Outcome `[SIMULATED PREVIEW NOTICE]`

**Source files:** `/src/components/forms/UnsubscribeForm.tsx`, `/src/utils/betaSimulation.ts`

**Current heading:**
(None)

**Current description:**
(None)

**Buttons / CTAs:**
- Submit button: `Opt Out of Marketing Updates`

**Other visible copy:**
- Form eyebrow: `Development Preview: Simulated Marketing Opt-Out`
- Field label: `Email address to opt out of marketing updates *`
- Placeholder: `parent@example.co.za`
- Validation error (`unsubscribeMarketing`): `Please enter a valid email address.`
- UI fallback error (if `res.error` omitted): `Invalid email`
- Simulated success message (`unsubscribeMarketing`):
  `Simulated opt-out recorded. If that email was opted into marketing updates in this preview, optional updates are now disabled.`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

## PAGE: Page Not Found (`/404` and `*`)

### Section: Page SEO Metadata

**Source files:** `/src/pages/NotFoundPage.tsx`, `/src/App.tsx`

**Current heading:**
(None)

**Current description:**
`The page you requested could not be found on GameHub South Africa.`

**Buttons / CTAs:**
(None)

**Other visible copy:**
- `<title>`: `Page Not Found (404) | GameHub`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

### Section: 404 Not Found Content

**Source files:** `/src/pages/NotFoundPage.tsx`

**Current heading:**
`Page not found`

**Current description:**
`We couldn’t find that page on the GameHub South Africa website.`

**Buttons / CTAs:**
- `Back to Homepage` (`/`)
- `Join Beta Waitlist` (`/beta`)

**Other visible copy:**
- Eyebrow/Code: `404`

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---

## PAGE: Unmounted, Unreachable & Developer-Only Code Copy (Not Rendered on Live Routes)

### Section: Unused Logo Variants & Unmounted / Developer-Only Strings

**Source files:** `/src/components/brand/GameHubLogo.tsx`, `/src/components/ui/StatusBadge.tsx`, `/src/components/layout/ConsentContext.tsx`, `/src/utils/betaSimulation.ts`

**Current heading:**
(None)

**Current description:**
(None)

**Buttons / CTAs:**
(None)

**Other visible copy:**
- `GameHubLogo` unmounted variants (live Header, MobileNav, and Footer only instantiate `variant="horizontal"`):
  - `variant="stacked"` renders `GameHub` and optional tagline `Their world. Your peace of mind.` (not currently mounted anywhere).
  - `variant="light"` and `variant="mono"` and `variant="icon"` exist in `GameHubLogo.tsx` (not currently mounted anywhere).
- `MatrixStateBadge` (`StatusBadge.tsx`) `'Planned'` key (`Planned` badge label): defined in `MatrixState` union and `codeMap`, currently unrendered because all 8 rows in `COMPATIBILITY_MATRIX` use `'Verified'`, `'In testing'`, or `'Unsupported'`.
- `ConsentContext.tsx` developer guard error (thrown only if `useConsent()` is called outside `<ConsentProvider>`):
  `useConsent must be used within ConsentProvider`
- `betaSimulation.ts` default fallback topic when `topic.trim()` is empty: `'General'` (UI `<select>` only offers the 4 explicit topic options).

**My notes:**

**Suggested rewrite:**

**Final approved copy:**

---
