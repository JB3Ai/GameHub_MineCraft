import React, { useEffect } from 'react';
import { MarketingLayout } from '../components/layout/MarketingLayout';
import { WorldCatalogue } from '../components/sections/WorldCatalogue';
import { BetaWaitlistBanner } from '../components/sections/BetaWaitlistBanner';
import { useConsent } from '../components/layout/ConsentContext';

export const WorldsPage: React.FC = () => {
  const { trackEvent } = useConsent();

  useEffect(() => {
    trackEvent('world_catalogue_view', '/worlds');
  }, [trackEvent]);

  return (
    <MarketingLayout
      title="Curated Worlds Preview | GameHub South Africa"
      description="See planned Minecraft Survival, Creative, Adventure, and Challenge world concepts for GameHub."
    >
      <section className="bg-[#111C16] border-b border-[#2F4F3D] py-12 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-5 md:px-8 lg:px-10">
          <p className="text-xs sm:text-sm font-semibold text-[#E7BD70]">
            Editorial Preview · Planned Content
          </p>
          <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F4F8F5] text-balance max-w-3xl">
            Curated family worlds &amp; personal Java imports
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#C5D6CB] max-w-[65ch] leading-relaxed">
            These catalogue entries are concepts for worlds planned for GameHub. Right now, Java
            world imports are verified locally and Java resource packs/datapacks are locally
            documented. Automatic Bedrock world imports and custom skin installation are not
            available.
          </p>
        </div>
      </section>

      <WorldCatalogue />
      <BetaWaitlistBanner />
    </MarketingLayout>
  );
};
