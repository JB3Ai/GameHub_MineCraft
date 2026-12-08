import React, { useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../../data/features';
import { useConsent } from '../layout/ConsentContext';
import { JsonLdScript } from '../seo/JsonLdScript';
import { buildFaqPageSchema } from '../../utils/seoSchema';

interface FAQProps {
  showHeader?: boolean;
}

export const FAQ: React.FC<FAQProps> = ({ showHeader = true }) => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);
  const { trackEvent } = useConsent();
  const location = useLocation();

  const faqSchema = useMemo(() => {
    const pageUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}${location.pathname}`
        : undefined;
    return buildFaqPageSchema(FAQ_ITEMS, {
      url: pageUrl,
      inLanguage: 'en-ZA',
    });
  }, [location.pathname]);

  const toggleItem = (id: string) => {
    const next = openId === id ? null : id;
    setOpenId(next);
    if (next) {
      trackEvent('faq_expand', location.pathname, { questionId: id });
    }
  };

  return (
    <section className="bg-[#111C16] text-[#F4F8F5] py-14 sm:py-18 lg:py-24 border-b border-[#2F4F3D]">
      <JsonLdScript id="faq-page" data={faqSchema} />
      <div className="mx-auto max-w-[900px] px-4 sm:px-5 md:px-8 lg:px-10">
        {showHeader && (
          <>
            <p className="text-xs sm:text-sm font-semibold text-[#E7BD70]">Common Questions</p>
            <h2 className="mt-2 text-[28px] sm:text-[34px] lg:text-[42px] font-bold tracking-tight leading-tight text-balance">
              Straight answers for South African parents
            </h2>
          </>
        )}

        <div className={`${showHeader ? 'mt-8' : ''} divide-y divide-[#2F4F3D] border-y border-[#2F4F3D]`}>
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <h3 className="m-0">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${item.id}-panel`}
                    onClick={() => toggleItem(item.id)}
                    className="w-full min-h-[56px] py-4 text-left flex items-center justify-between gap-4 text-base sm:text-lg font-semibold text-[#F4F8F5] hover:text-[#2DAE6D] transition-colors cursor-pointer"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 text-[#C5D6CB] transition-transform ${
                        isOpen ? 'rotate-180 text-[#2DAE6D]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={`${item.id}-panel`}
                    className="pb-5 pr-8 text-sm sm:text-base leading-relaxed text-[#C5D6CB]"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
