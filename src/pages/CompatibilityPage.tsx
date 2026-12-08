import React, { useEffect } from 'react';
import { MarketingLayout } from '../components/layout/MarketingLayout';
import { CrossPlayMatrix } from '../components/sections/CrossPlayMatrix';
import { BetaWaitlistBanner } from '../components/sections/BetaWaitlistBanner';
import { useConsent } from '../components/layout/ConsentContext';

export const CompatibilityPage: React.FC = () => {
  const { trackEvent } = useConsent();

  useEffect(() => {
    trackEvent('compatibility_view', '/compatibility');
  }, [trackEvent]);

  return (
    <MarketingLayout
      title="Device Compatibility Matrix | GameHub South Africa"
      description="Check factual device support states across Java PC, Windows Bedrock, Android, iPad, and gaming consoles."
    >
      <section className="bg-[#111C16] border-b border-[#2F4F3D] py-12 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-5 md:px-8 lg:px-10">
          <p className="text-xs sm:text-sm font-semibold text-[#E7BD70]">
            Device Support · Engineering Status
          </p>
          <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F4F8F5] text-balance max-w-3xl">
            Verified device &amp; edition compatibility
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#C5D6CB] max-w-[65ch] leading-relaxed">
            Each device type is tested on its own. Console support is separate from Android or iOS
            mobile support, and local tests do not mean cloud hosting is live yet.
          </p>
        </div>
      </section>

      <CrossPlayMatrix />

      <section className="bg-[#111C16] text-[#F4F8F5] py-12 border-b border-[#2F4F3D]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-5 md:px-8 lg:px-10">
          <div className="rounded-xl bg-[#20372A] border border-[#2F4F3D] p-6">
            <h2 className="text-lg font-bold">Content &amp; World Import Support</h2>
            <p className="mt-2 text-sm text-[#C5D6CB] leading-relaxed">
              Verified locally: <strong className="text-[#F4F8F5]">Java world imports</strong>.
              Documented locally: <strong className="text-[#F4F8F5]">Java resource packs and datapacks</strong>.
              Not available: automatic Bedrock world imports or custom skin installation.
            </p>
          </div>
        </div>
      </section>

      <BetaWaitlistBanner />
    </MarketingLayout>
  );
};
