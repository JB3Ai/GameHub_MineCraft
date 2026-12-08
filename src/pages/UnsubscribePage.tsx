import React from 'react';
import { MarketingLayout } from '../components/layout/MarketingLayout';
import { UnsubscribeForm } from '../components/forms/UnsubscribeForm';

export const UnsubscribePage: React.FC = () => {
  return (
    <MarketingLayout
      title="Unsubscribe from Marketing Updates | GameHub"
      description="Withdraw optional marketing email consent for GameHub South Africa."
    >
      <section className="bg-[#111C16] py-14 sm:py-20">
        <div className="mx-auto max-w-[680px] px-4 sm:px-5 md:px-8 space-y-6">
          <div>
            <p className="text-xs sm:text-sm font-semibold text-[#E7BD70]">
              Optional Marketing Consent
            </p>
            <h1 className="mt-1 text-3xl sm:text-4xl font-extrabold text-[#F4F8F5]">
              Unsubscribe from updates
            </h1>
            <p className="mt-2 text-base text-[#C5D6CB]">
              Opting out of marketing emails does not remove your verified beta waitlist spot. To ask
              for full record deletion, visit our Privacy Notice page.
            </p>
          </div>

          <UnsubscribeForm />
        </div>
      </section>
    </MarketingLayout>
  );
};
