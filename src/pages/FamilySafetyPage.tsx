import React from 'react';
import { MarketingLayout } from '../components/layout/MarketingLayout';
import { FamilySafetyPreview } from '../components/sections/FamilySafetyPreview';
import { BetaWaitlistBanner } from '../components/sections/BetaWaitlistBanner';

export const FamilySafetyPage: React.FC = () => {
  return (
    <MarketingLayout
      title="Family Safety & Parent Controls | GameHub South Africa"
      description="Learn how GameHub parent-managed invitations, approved players, playtime rules and activity updates work alongside Microsoft Family Safety."
    >
      <section className="bg-[#111C16] border-b border-[#2F4F3D] py-12 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-5 md:px-8 lg:px-10">
          <p className="text-xs sm:text-sm font-semibold text-[#E7BD70]">
            Parents Stay in Control · Planned for Beta
          </p>
          <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F4F8F5] text-balance max-w-3xl">
            Let them explore. You set the boundaries.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#C5D6CB] max-w-[65ch] leading-relaxed">
            GameHub gives parents simple tools to manage who enters your family Minecraft world,
            without claiming to replace device screen-time controls or parental supervision.
          </p>
        </div>
      </section>

      <FamilySafetyPreview />

      <section className="bg-[#E9F1EB] text-[#101A14] py-14 sm:py-18 border-b border-[#C4D6CA]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-5 md:px-8 lg:px-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-xl bg-[#F5F9F6] border border-[#C4D6CA] p-6">
            <h2 className="text-xl font-bold text-[#101A14]">What GameHub manages</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#2F4538]">
              <li>• Adult-owned family accounts and waitlist registration (18+).</li>
              <li>• Parent-managed invitations and approved player lists for your world.</li>
              <li>• Playtime schedules and daily or weekly play rules inside GameHub.</li>
              <li>• Instant player removal from your GameHub world whenever needed.</li>
              <li>• Everyday activity updates showing when family play took place.</li>
            </ul>
          </div>

          <div className="rounded-xl bg-[#F5F9F6] border border-[#C4D6CA] p-6">
            <h2 className="text-xl font-bold text-[#101A14]">What stays separate</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#2F4538]">
              <li>• Offline single-player Minecraft worlds saved directly on a device.</li>
              <li>• Any external public Minecraft servers outside GameHub.</li>
              <li>• Microsoft Family Safety multiplayer and chat permissions.</li>
              <li>• Device-level screen time (Apple Screen Time, Google Family Link, Windows).</li>
              <li>• Active parental guidance and supervision remain essential.</li>
            </ul>
          </div>
        </div>
      </section>

      <BetaWaitlistBanner />
    </MarketingLayout>
  );
};
