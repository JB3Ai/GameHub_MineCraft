import React from 'react';
import { MarketingLayout } from '../components/layout/MarketingLayout';
import { FeaturePillars } from '../components/sections/FeaturePillars';
import { AiAndIsikoloRoadmap } from '../components/sections/AiAndIsikoloRoadmap';
import { BetaWaitlistBanner } from '../components/sections/BetaWaitlistBanner';
import { PROVISIONAL_CAPABILITIES } from '../data/capabilities';
import { CapabilityStatusBadge } from '../components/ui/StatusBadge';

export const FeaturesPage: React.FC = () => {
  return (
    <MarketingLayout
      title="Features & Beta Readiness | GameHub South Africa"
      description="Explore planned GameHub features for South African families alongside an honest look at what is ready for beta testing."
    >
      <section className="bg-[#111C16] border-b border-[#2F4F3D] py-12 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-5 md:px-8 lg:px-10">
          <p className="text-xs sm:text-sm font-semibold text-[#E7BD70]">
            Features · Beta Coming Soon
          </p>
          <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F4F8F5] text-balance max-w-3xl">
            Everything built for family play, explained honestly
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#C5D6CB] max-w-[65ch] leading-relaxed">
            GameHub combines private multiplayer worlds, parent controls and creative exploration,
            with clear labels showing what is planned for beta and what is still being tested.
          </p>
        </div>
      </section>

      <FeaturePillars />

      {/* Provisional Engineering Capability Matrix */}
      <section className="bg-[#111C16] text-[#F4F8F5] py-14 sm:py-18 lg:py-24 border-b border-[#2F4F3D]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-5 md:px-8 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-[#E7BD70]">
              Feature Status Breakdown
            </p>
            <h2 className="mt-2 text-2xl sm:text-4xl font-bold tracking-tight text-balance">
              What is planned for beta and beyond
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#C5D6CB]">
              For parents who want the full detail behind our roadmap, each feature below shows what
              has passed early testing and what still needs confirmation before cloud beta opens.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
            {PROVISIONAL_CAPABILITIES.map((cap) => (
              <article
                key={cap.id}
                className="rounded-xl bg-[#20372A] border border-[#2F4F3D] p-5 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[#C5D6CB]">{cap.pillar}</span>
                    <CapabilityStatusBadge statusCode={cap.statusCode} label={cap.statusLabel} />
                  </div>
                  <h3 className="mt-2.5 text-lg font-bold text-[#F4F8F5]">{cap.name}</h3>
                  <p className="mt-1.5 text-sm text-[#C5D6CB] leading-relaxed">{cap.summary}</p>
                </div>
                <p className="pt-3 border-t border-[#2F4F3D] text-xs text-[#E7BD70]">
                  {cap.boundaryNote}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <AiAndIsikoloRoadmap />
      <BetaWaitlistBanner />
    </MarketingLayout>
  );
};
