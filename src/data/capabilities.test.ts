import test from 'node:test';
import assert from 'node:assert/strict';
import {
  COMPATIBILITY_MATRIX,
  PROVISIONAL_CAPABILITIES,
  filterCompatibilityRows,
} from './capabilities';
import { EN_ZA_COPY } from './locales';
import { FAQ_ITEMS, FEATURE_PILLARS, HOW_IT_WORKS_STEPS, ISIKOLO_GOVERNANCE_GATES } from './features';
import { WORLDS_CATALOGUE } from './worldsCatalogue';

test('provisional capabilities never mark any item cloudReady before engineering sign-off', () => {
  for (const cap of PROVISIONAL_CAPABILITIES) {
    assert.equal(cap.cloudReady, false, `${cap.id} must remain cloudReady=false in provisional stage`);
  }
});

test('compatibility matrix separates Android/iOS from consoles and never marks mobile/console Verified', () => {
  const android = COMPATIBILITY_MATRIX.find((r) => r.id === 'bedrock-android');
  const ios = COMPATIBILITY_MATRIX.find((r) => r.id === 'bedrock-ios');
  const consoles = filterCompatibilityRows(COMPATIBILITY_MATRIX, 'console');

  assert.ok(android);
  assert.ok(ios);
  assert.notEqual(android.factualState, 'Verified');
  assert.notEqual(ios.factualState, 'Verified');
  assert.equal(consoles.length, 3);
  for (const consoleRow of consoles) {
    assert.equal(consoleRow.factualState, 'Unsupported');
  }
});

test('product truth confirms Java-only import scope without claiming auto Bedrock imports or skins', () => {
  const javaImport = PROVISIONAL_CAPABILITIES.find((c) => c.id === 'java-world-imports');
  const javaPacks = PROVISIONAL_CAPABILITIES.find((c) => c.id === 'java-packs-datapacks');
  const unsupported = PROVISIONAL_CAPABILITIES.find((c) => c.id === 'bedrock-auto-and-skins');

  assert.equal(javaImport?.statusCode, 'verified_local');
  assert.equal(javaPacks?.statusCode, 'documented_local');
  assert.equal(unsupported?.statusCode, 'unsupported');
});

test('user-facing data modules contain zero em/en dashes, zero AI-slop clichés, and preserve approved copy', () => {
  const texts = [
    ...Object.values(EN_ZA_COPY),
    ...FEATURE_PILLARS.flatMap((p) => [p.title, p.subtitle, ...p.bullets]),
    ...HOW_IT_WORKS_STEPS.flatMap((s) => [s.title, s.description, s.statusNote]),
    ...ISIKOLO_GOVERNANCE_GATES,
    ...FAQ_ITEMS.flatMap((f) => [f.question, f.answer]),
    ...WORLDS_CATALOGUE.flatMap((w) => [w.title, w.availability, w.description]),
    ...PROVISIONAL_CAPABILITIES.flatMap((c) => [c.name, c.statusLabel, c.summary, c.boundaryNote]),
    ...COMPATIBILITY_MATRIX.flatMap((r) => [r.device, r.joiningMethod, r.provisionalLabel, r.knownLimitations]),
  ];

  for (const text of texts) {
    assert.equal(/[—–]/.test(text), false, `Found forbidden em/en dash in: ${text}`);
    assert.equal(
      /(unlock the power|seamless|revolutionis|revolutioniz|embark on a journey|elevate your|endless possibilities|next-generation|cutting-edge|empowering|transforming|innovative|game-changing)/i.test(
        text
      ),
      false,
      `Found generic AI wording in: ${text}`
    );
  }

  assert.equal(EN_ZA_COPY.heroHeadline, 'Minecraft together. Without the setup headaches.');
  assert.equal(EN_ZA_COPY.tagline, 'Their world. Your peace of mind.');
  assert.equal(
    EN_ZA_COPY.disclaimerUppercase,
    'NOT AN OFFICIAL MINECRAFT PRODUCT OR SERVICE. NOT APPROVED BY OR ASSOCIATED WITH MOJANG OR MICROSOFT.'
  );
});
