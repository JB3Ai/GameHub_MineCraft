import React from 'react';
import { Link } from 'react-router-dom';
import { MarketingLayout } from '../components/layout/MarketingLayout';
import { FAQ } from '../components/sections/FAQ';
import { BetaWaitlistBanner } from '../components/sections/BetaWaitlistBanner';

export const FaqPage: React.FC = () => {
  return (
    <MarketingLayout
      title="Frequently Asked Questions | GameHub South Africa"
      description="Answers for South African parents on GameHub Minecraft hosting, Java and Bedrock compatibility, parent controls, and the free adult beta waitlist."
    >
      <section className="bg-[#111C16] border-b border-[#2F4F3D] py-12 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-5 md:px-8 lg:px-10">
          <p className="text-xs sm:text-sm font-semibold text-[#E7BD70]">
            Common Questions · Parent Guide
          </p>
          <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F4F8F5] text-balance max-w-3xl">
            Frequently asked questions
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#C5D6CB] max-w-[65ch] leading-relaxed">
            Straight answers for South African parents about GameHub development status,
            Minecraft edition compatibility, world imports, and beta waitlist rules.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/beta"
              className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg bg-[#2DAE6D] hover:bg-[#38C27D] text-[#0B1D13] font-semibold text-sm transition-colors"
            >
              Join Beta Waitlist
            </Link>
            <Link
              to="/compatibility"
              className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg border border-[#2F4F3D] bg-[#20372A] hover:bg-[#284434] text-[#F4F8F5] font-semibold text-sm transition-colors"
            >
              See Compatibility Matrix
            </Link>
          </div>
        </div>
      </section>

      <FAQ showHeader={false} />
      <BetaWaitlistBanner />
    </MarketingLayout>
  );
};
