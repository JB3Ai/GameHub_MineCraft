import React from 'react';
import { AI_FLOW_STEPS, ISIKOLO_GOVERNANCE_GATES } from '../../data/features';

export const AiAndIsikoloRoadmap: React.FC<{ concise?: boolean }> = ({ concise = false }) => {
  return (
    <section className="bg-[#E9F1EB] text-[#101A14] py-14 sm:py-18 lg:py-24 border-b border-[#C4D6CA]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-5 md:px-8 lg:px-10 space-y-10">
        {/* GameHub Helper Planned Feature */}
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
                <p className="text-xs font-semibold text-[#6B4A08]">Planned</p>
                <h2 className="mt-1 text-2xl font-bold text-[#101A14]">
                  {concise ? 'Plain-Language Parent Help' : 'GameHub AI'}
                </h2>
                <p className="mt-1 text-sm text-[#2F4538]">
                  Helpful answers when something stops working, with parent approval before anything changes.
                </p>
              </div>
            </div>

            <div className="lg:col-span-8">
              {concise ? (
                <div className="rounded-xl bg-[#E9F1EB] border border-[#C4D6CA] p-5 space-y-2">
                  <h3 className="text-sm font-bold text-[#101A14]">
                    Parent-approved assistance (Coming Soon)
                  </h3>
                  <p className="text-sm text-[#2F4538] leading-relaxed">
                    If a world or pack ever gets stuck, GameHub plans to explain what happened in
                    everyday language and suggest a fix for a parent to approve. Nothing changes
                    automatically, and no extra South African languages are listed until tested.
                  </p>
                </div>
              ) : (
                <>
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
                    No automatic changes happen without a parent clicking approve. Additional South
                    African languages for GameHub will only be listed as live after review.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Learning & Rewards Future Vision */}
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
                  <p className="text-xs font-semibold text-[#E7BD70]">Planned</p>
                  <h2 className="mt-1 text-2xl font-bold">Learning &amp; Rewards Vision</h2>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#C5D6CB]">
                In future, GameHub hopes to connect creative play with verified learning milestones
                and parent-approved rewards. No school partnerships or rewards are live for beta yet.
              </p>
            </div>

            <div className="lg:col-span-7">
              {concise ? (
                <div className="rounded-xl bg-[#111C16] border border-[#2F4F3D] p-5 space-y-2">
                  <h3 className="text-sm font-semibold text-[#E7BD70]">
                    Parent approval always comes first
                  </h3>
                  <p className="text-sm text-[#C5D6CB] leading-relaxed">
                    Any future learning experiences will stay optional, respect strict child privacy
                    with no public student leaderboards, and remain under parent limits.
                  </p>
                </div>
              ) : (
                <>
                  <h3 className="text-sm font-semibold text-[#E7BD70]">
                    Safeguards required before any learning rewards go live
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
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
