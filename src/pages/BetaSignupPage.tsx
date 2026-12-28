import React from 'react';
import { MarketingLayout } from '../components/layout/MarketingLayout';
import { BetaSignupForm } from '../components/forms/BetaSignupForm';

export const BetaSignupPage: React.FC = () => {
  return (
    <MarketingLayout
      title="Join the Waitlist | GameHub South Africa"
      description="Register as a parent or guardian (18+) for the free GameHub South Africa beta waitlist and hear when your family's Minecraft cloud opens."
    >
      <section className="bg-[#111C16] py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-5 md:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs sm:text-sm font-semibold text-[#E7BD70]">
              Free Adult Waitlist (18+) · Beta Coming Soon
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#F4F8F5] text-balance">
              Join the GameHub Waitlist
            </h1>
            <p className="text-base text-[#C5D6CB] leading-relaxed">
              Register as a South African parent or guardian (18+) to hear as soon as beta spaces
              open for your family’s own Minecraft cloud.
            </p>

            <div className="rounded-xl bg-[#20372A] border border-[#2F4F3D] p-5 space-y-2.5 text-sm text-[#C5D6CB]">
              <h2 className="text-base font-bold text-[#F4F8F5]">What happens when you join</h2>
              <p>• Your waitlist spot is saved securely with zero payment or card details.</p>
              <p>• No live Minecraft world is created today while testing wraps up.</p>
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
