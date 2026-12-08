import type { FaqItem } from '../data/features';

export interface FaqAnswerSchema {
  '@type': 'Answer';
  text: string;
}

export interface FaqQuestionSchema {
  '@type': 'Question';
  name: string;
  acceptedAnswer: FaqAnswerSchema;
}

export interface FaqPageSchema {
  '@context': 'https://schema.org';
  '@type': 'FAQPage';
  url?: string;
  inLanguage?: string;
  mainEntity: FaqQuestionSchema[];
}

export function buildFaqPageSchema(
  items: readonly FaqItem[],
  options?: { url?: string; inLanguage?: string }
): FaqPageSchema {
  const schema: FaqPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  if (options?.url) {
    schema.url = options.url;
  }
  if (options?.inLanguage) {
    schema.inLanguage = options.inLanguage;
  }

  return schema;
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data, null, 2).replace(/</g, '\\u003c');
}
