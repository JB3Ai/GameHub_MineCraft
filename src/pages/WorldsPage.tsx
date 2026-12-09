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
      title="Planned Worlds & Your Style | GameHub South Africa"
      description="Preview planned Survival, Creative, Adventure and Challenge Minecraft worlds coming for GameHub beta, plus compatible Java world uploads."
    >
      <section className="bg-[#111C16] border-b border-[#2F4F3D] py-12 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-5 md:px-8 lg:px-10">
          <p className="text-xs sm:text-sm font-semibold text-[#E7BD70]">
            Planned for Beta · Not Playable Yet
          </p>
          <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F4F8F5] text-balance max-w-3xl">
            Castles, cities, villages. Where will you explore?
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#C5D6CB] max-w-[65ch] leading-relaxed">
            These Survival, Creative, Adventure and Challenge worlds are planned previews and are
            not downloadable or playable yet. Families will also be able to upload compatible
            Minecraft Java worlds they already own, and in future we hope to add original and
            licensed skins, outfits and creative accessories (subject to compatibility and
            licensing; not included at launch). Automatic Bedrock world imports are not supported.
          </p>
        </div>
      </section>

      <WorldCatalogue />
      <BetaWaitlistBanner />
    </MarketingLayout>
  );
};
