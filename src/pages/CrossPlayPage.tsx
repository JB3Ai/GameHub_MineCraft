import React from 'react';
import { Link } from 'react-router-dom';
import { MarketingLayout } from '../components/layout/MarketingLayout';
import { CrossPlayMatrix } from '../components/sections/CrossPlayMatrix';
import { BetaWaitlistBanner } from '../components/sections/BetaWaitlistBanner';

export const CrossPlayPage: React.FC = () => {
  return (
    <MarketingLayout
      title="Java vs. Bedrock Cross-Play Explained | GameHub"
      description="Clear explanation for South African parents on Minecraft Java Edition vs. Bedrock Edition, local verification vs. cloud cross-play testing, and import limits."
    >
      <section className="bg-[#111C16] border-b border-[#2F4F3D] py-12 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-5 md:px-8 lg:px-10">
          <p className="text-xs sm:text-sm font-semibold text-[#E7BD70]">
            Parent Guide · Editions &amp; Imports
          </p>
          <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F4F8F5] text-balance max-w-3xl">
            Java vs. Bedrock explained without technical jargon
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#C5D6CB] max-w-[65ch] leading-relaxed">
            Many South African families have one player on a Java PC laptop and another on Windows
            Bedrock or a tablet. Here is how Minecraft editions differ and what GameHub currently
            supports.
          </p>
        </div>
      </section>

      <section className="bg-[#20372A] text-[#F4F8F5] py-14 border-b border-[#2F4F3D]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-5 md:px-8 lg:px-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-xl bg-[#111C16] border border-[#2F4F3D] p-6">
            <h2 className="text-lg font-bold">Minecraft: Java Edition</h2>
            <p className="mt-2 text-sm text-[#C5D6CB] leading-relaxed">
              Runs on Windows, macOS, and Linux computers. Local Paper server management, Java world
              imports, and locally documented Java resource packs and datapacks are farthest along.
            </p>
          </div>
          <div className="rounded-xl bg-[#111C16] border border-[#2F4F3D] p-6">
            <h2 className="text-lg font-bold">Minecraft: Bedrock Edition</h2>
            <p className="mt-2 text-sm text-[#C5D6CB] leading-relaxed">
              Runs on Windows PC, Android, iPhone/iPad, and consoles. Native Bedrock servers work in
              local tests, while Android/iOS hosted joining is not yet cloud-certified and consoles
              are not certified.
            </p>
          </div>
          <div className="rounded-xl bg-[#111C16] border border-[#2F4F3D] p-6">
            <h2 className="text-lg font-bold">Imports &amp; Skin Limits</h2>
            <p className="mt-2 text-sm text-[#C5D6CB] leading-relaxed">
              Only Java world imports, Java resource packs, and Java datapacks are supported in our
              tested scope. Automatic Bedrock world imports and custom skin installation are not
              available.
            </p>
          </div>
        </div>
        <div className="mx-auto max-w-[1200px] px-4 sm:px-5 md:px-8 lg:px-10 mt-6">
          <Link
            to="/compatibility"
            className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg bg-[#2DAE6D] hover:bg-[#38C27D] text-[#0B1D13] font-semibold text-sm"
          >
            Inspect Full Compatibility Matrix
          </Link>
        </div>
      </section>

      <CrossPlayMatrix />
      <BetaWaitlistBanner />
    </MarketingLayout>
  );
};
