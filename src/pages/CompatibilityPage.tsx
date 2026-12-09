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
      title="Device Compatibility Guide | GameHub South Africa"
      description="Compare Minecraft Java and Bedrock devices for GameHub beta testing, including Windows PCs, Macs, iPads, Android tablets and consoles."
    >
      <section className="bg-[#111C16] border-b border-[#2F4F3D] py-12 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-5 md:px-8 lg:px-10">
          <p className="text-xs sm:text-sm font-semibold text-[#E7BD70]">
            Device Guide · Compatibility Testing Underway
          </p>
          <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F4F8F5] text-balance max-w-3xl">
            Check which family devices fit Java or Bedrock
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#C5D6CB] max-w-[65ch] leading-relaxed">
            GameHub is working towards compatible Java and Bedrock multiplayer across Windows PCs,
            Macs, iPads and Android tablets. Universal cross-play is not promised, and Xbox,
            PlayStation and Nintendo Switch are not confirmed for the initial beta.
          </p>
        </div>
      </section>

      <CrossPlayMatrix />

      <section className="bg-[#111C16] text-[#F4F8F5] py-12 border-b border-[#2F4F3D]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-5 md:px-8 lg:px-10">
          <div className="rounded-xl bg-[#20372A] border border-[#2F4F3D] p-6">
            <h2 className="text-lg font-bold">Your Worlds &amp; Content</h2>
            <p className="mt-2 text-sm text-[#C5D6CB] leading-relaxed">
              Families will be able to upload compatible{' '}
              <strong className="text-[#F4F8F5]">Minecraft Java worlds</strong> and use supported
              content they already own, subject to compatibility and licensing. Automatic Bedrock
              world imports are not supported, and Minecraft itself must be owned separately on each
              device.
            </p>
          </div>
        </div>
      </section>

      <BetaWaitlistBanner />
    </MarketingLayout>
  );
};
