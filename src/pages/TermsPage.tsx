import React from 'react';
import { Link } from 'react-router-dom';
import { MarketingLayout } from '../components/layout/MarketingLayout';
import { EN_ZA_COPY } from '../data/locales';

export const TermsPage: React.FC = () => {
  return (
    <MarketingLayout
      title="Website & Beta Terms (Draft) | GameHub South Africa"
      description="Draft website and free adult beta waitlist terms for the GameHub South Africa preview."
    >
      <section className="bg-[#111C16] py-12 sm:py-16">
        <div className="mx-auto max-w-[900px] px-4 sm:px-5 md:px-8 space-y-8">
          <div className="rounded-xl bg-[#352C18] border border-[#E7BD70] p-4 text-sm text-[#F4F8F5]">
            <p className="font-bold text-[#E7BD70]">{EN_ZA_COPY.draftLegalBanner}</p>
            <p className="mt-1 text-[#F4F8F5]/90">
              These terms are a development preview draft and must be approved alongside verified
              company particulars prior to public beta launch.
            </p>
          </div>

          <header>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#F4F8F5]">
              Website &amp; Beta Waitlist Terms (Draft)
            </h1>
          </header>

          <div className="space-y-5 text-sm sm:text-base leading-relaxed text-[#C5D6CB]">
            <section className="rounded-xl bg-[#20372A] border border-[#2F4F3D] p-6 space-y-2">
              <h2 className="text-lg font-bold text-[#F4F8F5]">1. Adult Eligibility (18+)</h2>
              <p>
                Beta waitlist registration is open strictly to adults aged 18 years or older acting
                as a parent, guardian, or authorized adult representative.
              </p>
            </section>

            <section className="rounded-xl bg-[#20372A] border border-[#2F4F3D] p-6 space-y-2">
              <h2 className="text-lg font-bold text-[#F4F8F5]">
                2. Free Waitlist Only, No Live Server Yet
              </h2>
              <p>
                Joining the waitlist is free and needs no payment card. It doesn’t start a paid
                subscription or create a Minecraft server. We’ll send beta invites in stages as
                testing progresses.
              </p>
            </section>

            <section className="rounded-xl bg-[#20372A] border border-[#2F4F3D] p-6 space-y-2">
              <h2 className="text-lg font-bold text-[#F4F8F5]">
                3. Independent Minecraft Service Disclaimer
              </h2>
              <p className="font-semibold text-[#F4F8F5]">{EN_ZA_COPY.disclaimerUppercase}</p>
              <p>
                Families must hold valid, licensed copies of Minecraft on compatible devices to
                connect once beta hosting becomes available.
              </p>
            </section>

            <section className="rounded-xl bg-[#20372A] border border-[#2F4F3D] p-6 space-y-2">
              <h2 className="text-lg font-bold text-[#F4F8F5]">4. Privacy &amp; Contact</h2>
              <p>
                Please review our{' '}
                <Link to="/privacy" className="underline text-[#2DAE6D]">
                  Draft Privacy Notice
                </Link>{' '}
                or reach us via{' '}
                <Link to="/contact" className="underline text-[#2DAE6D]">
                  Contact &amp; Support
                </Link>
                .
              </p>
            </section>
          </div>
        </div>
      </section>
    </MarketingLayout>
  );
};
