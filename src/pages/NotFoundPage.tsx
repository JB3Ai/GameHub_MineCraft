import React from 'react';
import { Link } from 'react-router-dom';
import { MarketingLayout } from '../components/layout/MarketingLayout';

export const NotFoundPage: React.FC = () => {
  return (
    <MarketingLayout
      title="Page Not Found (404) | GameHub"
      description="The page you requested could not be found on GameHub South Africa."
    >
      <section className="bg-[#111C16] py-20 sm:py-28">
        <div className="mx-auto max-w-[680px] px-4 sm:px-5 text-center space-y-5">
          <p className="text-sm font-bold tabular-nums text-[#E7BD70]">404</p>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#F4F8F5]">
            Page not found
          </h1>
          <p className="text-base text-[#C5D6CB]">
            We couldn’t find that page on the GameHub South Africa website.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-lg bg-[#2DAE6D] hover:bg-[#38C27D] text-[#0B1D13] font-semibold text-sm"
            >
              Back to Homepage
            </Link>
            <Link
              to="/beta"
              className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-lg border border-[#2F4F3D] bg-[#20372A] text-[#F4F8F5] font-semibold text-sm"
            >
              Join Beta Waitlist
            </Link>
          </div>
        </div>
      </section>
    </MarketingLayout>
  );
};
