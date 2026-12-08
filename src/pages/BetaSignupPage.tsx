import React from 'react';
import { MarketingLayout } from '../components/layout/MarketingLayout';
import { BetaSignupForm } from '../components/forms/BetaSignupForm';

export const BetaSignupPage: React.FC = () => {
  return (
    <MarketingLayout
      title="Join the Beta Waitlist | GameHub South Africa"
      description="Register as an adult parent or guardian (18+) for the free GameHub South Africa beta waitlist."
    >
      <section className="bg-[#111C16] py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-5 md:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs sm:text-sm font-semibold text-[#E7BD70]">
              Free Adult Waitlist (18+) · In Development
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#F4F8F5] text-balance">
              Join the GameHub Beta Waitlist
            </h1>
            <p className="text-base text-[#C5D6CB] leading-relaxed">
              We are inviting South African parents and guardians (18+) to register interest for
              upcoming beta testing rounds.
            </p>

            <div className="rounded-xl bg-[#20372A] border border-[#2F4F3D] p-5 space-y-2.5 text-sm text-[#C5D6CB]">
              <h2 className="text-base font-bold text-[#F4F8F5]">What happens when you join</h2>
              <p>• No payment or card details are needed during the beta.</p>
              <p>• No live Minecraft server is created today.</p>
              <p>• We never ask for children’s names or Minecraft gamer tags here.</p>
              <p>• Marketing updates need separate optional consent and start unchecked.</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <BetaSignupForm />
          </div>
        </div>
      </section>
    </MarketingLayout>
  );
};
