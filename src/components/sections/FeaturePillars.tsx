import React from 'react';
import { FEATURE_PILLARS } from '../../data/features';

export const FeaturePillars: React.FC = () => {
  return (
    <section className="bg-[#E9F1EB] text-[#101A14] py-12 sm:py-16 lg:py-20 border-b border-[#C4D6CA]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-5 md:px-8 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-xs sm:text-sm font-semibold text-[#1A6B42]">
            Your Family&apos;s Minecraft Cloud · Planned for Beta
          </p>
          <h2 className="mt-2 text-[28px] sm:text-[34px] lg:text-[42px] font-bold tracking-tight leading-tight text-balance">
            Different homes. One Minecraft adventure.
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#2F4538] leading-relaxed">
            Children can explore, build and play together in one private family Minecraft world
            instead of playing separately. We are working towards compatible Java and Bedrock play
            across Windows PCs, Macs, iPads and Android tablets, while Xbox, PlayStation and
            Nintendo Switch are not confirmed for the initial beta.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURE_PILLARS.map((pillar) => (
            <article
              key={pillar.id}
              className="rounded-xl overflow-hidden bg-[#F5F9F6] border border-[#C4D6CA] flex flex-col"
            >
              <div className="aspect-[238/92] w-full bg-[#20372A]">
                <img
                  src={pillar.image}
                  alt={pillar.imageAlt}
                  width={238}
                  height={92}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <p className="text-xs font-semibold text-[#1A6B42]">
                  {pillar.releaseStatus}
                </p>
                <h3 className="mt-1.5 text-xl font-bold text-[#101A14]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#2F4538]">
                  {pillar.subtitle}
                </p>

                <ul className="mt-4 pt-4 border-t border-[#C4D6CA] space-y-2 text-sm text-[#101A14]">
                  {pillar.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#1A6B42] shrink-0" aria-hidden="true" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
