import React from 'react';
import { AI_FLOW_STEPS, ISIKOLO_GOVERNANCE_GATES } from '../../data/features';

export const AiAndIsikoloRoadmap: React.FC = () => {
  return (
    <section className="bg-[#E9F1EB] text-[#101A14] py-14 sm:py-18 lg:py-24 border-b border-[#C4D6CA]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-5 md:px-8 lg:px-10 space-y-10">
        {/* GameHub AI Planned Flow */}
        <div className="rounded-2xl bg-[#F5F9F6] border border-[#C4D6CA] p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 flex items-center gap-4">
              <img
                src="/assets/gamehub/ai-helper.webp"
                alt="Friendly green-screened GameHub diagnostic helper character illustration"
                width={156}
                height={110}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-28 h-20 object-cover rounded-xl border border-[#C4D6CA] shrink-0"
              />
              <div>
                <p className="text-xs font-semibold text-[#6B4A08]">Planned Feature</p>
                <h2 className="mt-1 text-2xl font-bold text-[#101A14]">GameHub AI</h2>
                <p className="mt-1 text-sm text-[#2F4538]">
                  Authorized server checks with parent-approved changes only.
                </p>
              </div>
            </div>

            <div className="lg:col-span-8">
              <ol className="grid grid-cols-1 sm:grid-cols-5 gap-3">
                {AI_FLOW_STEPS.map((step) => (
                  <li
                    key={step.step}
                    className="rounded-lg bg-[#E9F1EB] border border-[#C4D6CA] p-3.5"
                  >
                    <p className="text-xs font-bold tabular-nums text-[#1A6B42]">{step.step}</p>
                    <h3 className="mt-1 text-sm font-bold text-[#101A14]">{step.title}</h3>
                    <p className="mt-1 text-xs text-[#2F4538] leading-snug">{step.detail}</p>
                  </li>
                ))}
              </ol>
              <p className="mt-3 text-xs text-[#2F4538]">
                No automatic server changes happen without a parent clicking approve. South African
                language support for GameHub AI will only be listed as live after testing.
              </p>
            </div>
          </div>
        </div>

        {/* Isikolo Education Vision */}
        <div className="rounded-2xl bg-[#20372A] text-[#F4F8F5] border border-[#2F4F3D] p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-4">
                <img
                  src="/assets/gamehub/isikolo-book.webp"
                  alt="Open voxel storybook beneath a gold achievement star"
                  width={156}
                  height={66}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-28 h-16 object-cover rounded-lg border border-[#2F4F3D] shrink-0"
                />
                <div>
                  <p className="text-xs font-semibold text-[#E7BD70]">
                    Future Vision · Not Live
                  </p>
                  <h2 className="mt-1 text-2xl font-bold">Learning &amp; Isikolo Rewards</h2>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#C5D6CB]">
                Our longer-term plan is to let verified South African schools and learning partners
                reward in-world study milestones. No school partnerships or live vouchers exist yet.
              </p>
            </div>

            <div className="lg:col-span-7">
              <h3 className="text-sm font-semibold text-[#E7BD70]">
                Checks required before any learning rewards go live
              </h3>
              <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#F4F8F5]">
                {ISIKOLO_GOVERNANCE_GATES.map((gate) => (
                  <li
                    key={gate}
                    className="rounded-lg bg-[#111C16] border border-[#2F4F3D] px-3.5 py-2.5 text-xs sm:text-sm leading-snug"
                  >
                    {gate}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
