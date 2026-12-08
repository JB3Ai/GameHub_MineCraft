import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export const BetaWaitlistBanner: React.FC = () => {
  return (
    <section className="bg-[#20372A] text-[#F4F8F5] py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-5 md:px-8 lg:px-10">
        <div className="rounded-2xl bg-[#111C16] border border-[#2F4F3D] p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-[#E7BD70]">
              Free Adult Beta Waitlist (18+)
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-balance">
              Help test private family Minecraft hosting in South Africa
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#C5D6CB] leading-relaxed">
              No card details needed and no live server starts today. Leave an adult email and
              optional device info to hear when beta testing opens.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Link
              to="/beta"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-lg bg-[#2DAE6D] hover:bg-[#38C27D] text-[#0B1D13] font-bold text-base whitespace-nowrap transition-colors"
            >
              <span>Join the Beta Waitlist</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
