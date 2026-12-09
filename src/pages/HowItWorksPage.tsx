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
      title="How GameHub Works | Your Family's Own Minecraft Cloud"
      description="See how GameHub aims to bring South African families together in private Minecraft worlds with easy setup and parent controls. Beta coming soon."
    >
      <section className="bg-[#111C16] border-b border-[#2F4F3D] py-12 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-5 md:px-8 lg:px-10">
          <p className="text-xs sm:text-sm font-semibold text-[#E7BD70]">
            Beta Coming Soon · Easy Family Setup
          </p>
          <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F4F8F5] text-balance max-w-3xl">
            Less setup. More time for Minecraft.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#C5D6CB] max-w-[65ch] leading-relaxed">
            Parents shouldn&apos;t have to configure home routers, leave a computer running all day
            or learn server commands. GameHub hosting is coming soon; here is the simple family
            experience we are building for the upcoming beta.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/beta"
              className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg bg-[#2DAE6D] hover:bg-[#38C27D] text-[#0B1D13] font-semibold text-sm"
            >
              Join the Waitlist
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
            <h2 className="text-xl font-bold">Designed for everyday families</h2>
            <p className="mt-2 text-sm text-[#2F4538] leading-relaxed">
              GameHub is built around simple, parent-owned family worlds with clear invitations,
              playtime rules and compatible Minecraft Java world uploads so parents can focus on
              family time instead of technical setup.
            </p>
          </div>
          <div className="rounded-xl bg-[#F5F9F6] border border-[#C4D6CA] p-6">
            <h2 className="text-xl font-bold">What is still coming for beta</h2>
            <p className="mt-2 text-sm text-[#2F4538] leading-relaxed">
              Cloud hosting is not live yet, and compatibility testing is underway for Java and
              Bedrock play across Windows PCs, Macs, iPads and Android tablets. Joining the
              waitlist does not start a live world or charge a fee.
            </p>
          </div>
        </div>
      </section>

      <BetaWaitlistBanner />
    </MarketingLayout>
  );
};
