import React from 'react';
import { Link } from 'react-router-dom';
import { MarketingLayout } from '../components/layout/MarketingLayout';
import { CrossPlayMatrix } from '../components/sections/CrossPlayMatrix';
import { BetaWaitlistBanner } from '../components/sections/BetaWaitlistBanner';

export const CrossPlayPage: React.FC = () => {
  return (
    <MarketingLayout
      title="Java vs. Bedrock Explained for Parents | GameHub South Africa"
      description="Plain-language guide for South African families on Minecraft Java vs. Bedrock, device compatibility testing and supported worlds."
    >
      <section className="bg-[#111C16] border-b border-[#2F4F3D] py-12 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-5 md:px-8 lg:px-10">
          <p className="text-xs sm:text-sm font-semibold text-[#E7BD70]">
            Parent Guide · Compatibility Testing Underway
          </p>
          <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F4F8F5] text-balance max-w-3xl">
            Different homes. One Minecraft adventure.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#C5D6CB] max-w-[65ch] leading-relaxed">
            Many South African families have one player on a PC or Mac and another on an iPad or
            Android tablet. Here is how Minecraft Java and Bedrock work together on GameHub without
            technical jargon.
          </p>
        </div>
      </section>

      <section className="bg-[#20372A] text-[#F4F8F5] py-14 border-b border-[#2F4F3D]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-5 md:px-8 lg:px-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-xl bg-[#111C16] border border-[#2F4F3D] p-6">
            <h2 className="text-lg font-bold">Minecraft: Java Edition</h2>
            <p className="mt-2 text-sm text-[#C5D6CB] leading-relaxed">
              Played on Windows PCs, Macs and Linux computers. Families will be able to choose from
              planned worlds or upload compatible Minecraft Java worlds and supported packs they
              already own.
            </p>
          </div>
          <div className="rounded-xl bg-[#111C16] border border-[#2F4F3D] p-6">
            <h2 className="text-lg font-bold">Minecraft: Bedrock Edition</h2>
            <p className="mt-2 text-sm text-[#C5D6CB] leading-relaxed">
              Played on Windows PCs, iPads, iPhones, Android tablets and consoles. GameHub is
              working towards compatible Bedrock play on Windows, iPad and Android, while Xbox,
              PlayStation and Nintendo Switch are not confirmed for the initial beta.
            </p>
          </div>
          <div className="rounded-xl bg-[#111C16] border border-[#2F4F3D] p-6">
            <h2 className="text-lg font-bold">Worlds, Skins &amp; Limits</h2>
            <p className="mt-2 text-sm text-[#C5D6CB] leading-relaxed">
              We do not promise universal cross-play. Automatic Bedrock world imports are not
              supported, and any future skins, outfits or accessories are not confirmed or included
              at launch.
            </p>
          </div>
        </div>
        <div className="mx-auto max-w-[1200px] px-4 sm:px-5 md:px-8 lg:px-10 mt-6">
          <Link
            to="/compatibility"
            className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg bg-[#2DAE6D] hover:bg-[#38C27D] text-[#0B1D13] font-semibold text-sm"
          >
            Compare All Devices
          </Link>
        </div>
      </section>

      <CrossPlayMatrix />
      <BetaWaitlistBanner />
    </MarketingLayout>
  );
};
