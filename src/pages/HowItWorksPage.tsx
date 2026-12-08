import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MarketingLayout } from '../components/layout/MarketingLayout';
import { HowItWorks } from '../components/sections/HowItWorks';
import { BetaWaitlistBanner } from '../components/sections/BetaWaitlistBanner';
import { useConsent } from '../components/layout/ConsentContext';

export const HowItWorksPage: React.FC = () => {
  const { trackEvent } = useConsent();

  useEffect(() => {
    trackEvent('how_it_works_view', '/how-it-works');
  }, [trackEvent]);

  return (
    <MarketingLayout
      title="How It Works | GameHub South Africa"
      description="See the planned four-step GameHub family journey from creating a parent-owned environment to approving Minecraft players."
    >
      <section className="bg-[#111C16] border-b border-[#2F4F3D] py-12 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-5 md:px-8 lg:px-10">
          <p className="text-xs sm:text-sm font-semibold text-[#E7BD70]">
            Family Onboarding Journey · In Development
          </p>
          <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F4F8F5] text-balance max-w-3xl">
            How private family Minecraft hosting will work
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#C5D6CB] max-w-[65ch] leading-relaxed">
            Parents shouldn’t have to set up home routers, manage command-line Java servers, or
            leave children in unmoderated public lobbies. Cloud hosting is not open yet; below is
            the setup flow we are building for beta cohorts.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/beta"
              className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg bg-[#2DAE6D] hover:bg-[#38C27D] text-[#0B1D13] font-semibold text-sm"
            >
              Join Beta Waitlist
            </Link>
            <Link
              to="/compatibility"
              className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg border border-[#2F4F3D] bg-[#20372A] text-[#F4F8F5] font-semibold text-sm"
            >
              Check Device Compatibility
            </Link>
          </div>
        </div>
      </section>

      <HowItWorks />

      <section className="bg-[#E9F1EB] text-[#101A14] py-14 sm:py-16 border-b border-[#C4D6CA]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-5 md:px-8 lg:px-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-xl bg-[#F5F9F6] border border-[#C4D6CA] p-6">
            <h2 className="text-xl font-bold">What works in local development</h2>
            <p className="mt-2 text-sm text-[#2F4538] leading-relaxed">
              Local Paper and native Bedrock server lifecycles, parent session rules, rewards
              ledger tracking, and Java world imports are verified in local tests. Java resource
              packs and datapacks are documented as locally supported.
            </p>
          </div>
          <div className="rounded-xl bg-[#F5F9F6] border border-[#C4D6CA] p-6">
            <h2 className="text-xl font-bold">What is still waiting for cloud beta</h2>
            <p className="mt-2 text-sm text-[#2F4538] leading-relaxed">
              Public family cloud hosting, mixed Java/Bedrock cloud cross-play, and Android or iOS
              hosted joining are still in testing or not yet certified. Joining the waitlist today
              does not start a live server.
            </p>
          </div>
        </div>
      </section>

      <BetaWaitlistBanner />
    </MarketingLayout>
  );
};
