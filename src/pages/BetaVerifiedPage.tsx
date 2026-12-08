import React from 'react';
import { MarketingLayout } from '../components/layout/MarketingLayout';
import { EmailVerificationState } from '../components/forms/EmailVerificationState';

export const BetaVerifiedPage: React.FC = () => {
  return (
    <MarketingLayout
      title="Email Verification Status | GameHub Beta"
      description="Verification outcome for your GameHub South Africa beta waitlist registration."
    >
      <section className="bg-[#111C16] py-14 sm:py-20">
        <div className="mx-auto max-w-[760px] px-4 sm:px-5 md:px-8 space-y-6">
          <div>
            <p className="text-xs sm:text-sm font-semibold text-[#E7BD70]">
              Beta Waitlist Verification
            </p>
            <h1 className="mt-1 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F4F8F5]">
              Verification Outcome
            </h1>
          </div>

          <EmailVerificationState />
        </div>
      </section>
    </MarketingLayout>
  );
};
