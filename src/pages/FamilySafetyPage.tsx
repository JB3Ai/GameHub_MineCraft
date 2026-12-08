import React from 'react';
import { MarketingLayout } from '../components/layout/MarketingLayout';
import { FamilySafetyPreview } from '../components/sections/FamilySafetyPreview';
import { BetaWaitlistBanner } from '../components/sections/BetaWaitlistBanner';

export const FamilySafetyPage: React.FC = () => {
  return (
    <MarketingLayout
      title="Family Safety & Parent Controls | GameHub"
      description="Understand how GameHub server-scoped parent ownership, player allowlists, schedules, and access revocation work alongside Microsoft device controls."
    >
      <section className="bg-[#111C16] border-b border-[#2F4F3D] py-12 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-5 md:px-8 lg:px-10">
          <p className="text-xs sm:text-sm font-semibold text-[#E7BD70]">
            Parent Ownership · Server Controls
          </p>
          <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F4F8F5] text-balance max-w-3xl">
            Parent controls with clear, honest boundaries
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#C5D6CB] max-w-[65ch] leading-relaxed">
            GameHub puts a parent or guardian in charge of the family Minecraft server, without
            claiming to monitor every app or public server on a child’s device.
          </p>
        </div>
      </section>

      <FamilySafetyPreview />

      <section className="bg-[#E9F1EB] text-[#101A14] py-14 sm:py-18 border-b border-[#C4D6CA]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-5 md:px-8 lg:px-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-xl bg-[#F5F9F6] border border-[#C4D6CA] p-6">
            <h2 className="text-xl font-bold text-[#101A14]">What GameHub controls</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#2F4538]">
              <li>• Adult-owned family accounts and beta waitlist registration (18+).</li>
              <li>• Explicit allowlists controlling which Minecraft accounts may connect.</li>
              <li>• Server play-window schedules and session allowance limits.</li>
              <li>• Immediate server-side access removal by the parent or guardian.</li>
              <li>• Clear visibility into GameHub server join times and active sessions.</li>
            </ul>
          </div>

          <div className="rounded-xl bg-[#F5F9F6] border border-[#C4D6CA] p-6">
            <h2 className="text-xl font-bold text-[#101A14]">What stays separate</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#2F4538]">
              <li>• Single-player offline Minecraft worlds saved locally on a device.</li>
              <li>• Any external public Minecraft servers outside GameHub.</li>
              <li>• Microsoft Family Safety multiplayer and chat permissions.</li>
              <li>• Device-level screen time (Apple Screen Time, Google Family Link, Windows).</li>
              <li>• No platform guarantees total child safety without guardian supervision.</li>
            </ul>
          </div>
        </div>
      </section>

      <BetaWaitlistBanner />
    </MarketingLayout>
  );
};
