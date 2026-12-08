import test from 'node:test';
import assert from 'node:assert/strict';
import { FAQ_ITEMS } from '../data/features';
import { buildFaqPageSchema, serializeJsonLd } from './seoSchema';

test('buildFaqPageSchema creates valid Schema.org FAQPage structured data for all FAQ items', () => {
  const schema = buildFaqPageSchema(FAQ_ITEMS, {
    url: 'https://gamehub.co.za/faq',
    inLanguage: 'en-ZA',
  });

  assert.equal(schema['@context'], 'https://schema.org');
  assert.equal(schema['@type'], 'FAQPage');
  assert.equal(schema.url, 'https://gamehub.co.za/faq');
  assert.equal(schema.inLanguage, 'en-ZA');
  assert.equal(schema.mainEntity.length, FAQ_ITEMS.length);

  FAQ_ITEMS.forEach((item, index) => {
    const entity = schema.mainEntity[index];
    assert.equal(entity['@type'], 'Question');
    assert.equal(entity.name, item.question);
    assert.equal(entity.acceptedAnswer['@type'], 'Answer');
    assert.equal(entity.acceptedAnswer.text, item.answer);
  });
});

test('serializeJsonLd escapes script-breaking tags while remaining valid JSON', () => {
  const payload = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Test <script>alert(1)</script>?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Safe answer.',
        },
      },
    ],
  };

  const serialized = serializeJsonLd(payload);
  assert.equal(serialized.includes('<script>'), false);
  assert.equal(serialized.includes('</script>'), false);
  assert.deepEqual(JSON.parse(serialized), payload);
});
