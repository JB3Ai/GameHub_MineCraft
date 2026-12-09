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
              Beta Coming Soon · Join the Waitlist
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-balance">
              Built in South Africa. Made for families everywhere.
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#C5D6CB] leading-relaxed">
              GameHub is being designed with South African families in mind, prioritising simple
              setup, understandable instructions and accessible parent controls. English (South
              Africa) is active now, with additional South African language options planned. Be
              first to hear when GameHub launches.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Link
              to="/beta"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-lg bg-[#2DAE6D] hover:bg-[#38C27D] text-[#0B1D13] font-bold text-base whitespace-nowrap transition-colors"
            >
              <span>Join the Waitlist</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
