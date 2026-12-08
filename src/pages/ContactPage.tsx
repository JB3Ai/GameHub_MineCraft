import React from 'react';
import { MarketingLayout } from '../components/layout/MarketingLayout';
import { ContactForm } from '../components/forms/ContactForm';

export const ContactPage: React.FC = () => {
  return (
    <MarketingLayout
      title="Contact & Support | GameHub South Africa"
      description="Reach the GameHub South Africa team regarding family beta testing, compatibility, privacy, or partnership inquiries."
    >
      <section className="bg-[#111C16] py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-5 md:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs sm:text-sm font-semibold text-[#E7BD70]">
              Support &amp; Inquiries
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F4F8F5]">
              Contact GameHub South Africa
            </h1>
            <p className="text-base text-[#C5D6CB] leading-relaxed">
              Have a question about Java vs. Bedrock compatibility, parent controls, or our
              upcoming beta? Send a test message in this preview.
            </p>
            <div className="rounded-xl bg-[#20372A] border border-[#2F4F3D] p-5 text-sm text-[#C5D6CB] space-y-2">
              <p className="font-semibold text-[#F4F8F5]">Official Contact Notice (Draft)</p>
              <p>
                Verified registered entity address and Information Officer email will be published
                here prior to public launch.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </MarketingLayout>
  );
};
