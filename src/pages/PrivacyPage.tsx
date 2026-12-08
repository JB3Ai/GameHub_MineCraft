import React from 'react';
import { Link } from 'react-router-dom';
import { MarketingLayout } from '../components/layout/MarketingLayout';
import { PrivacyRequestForm } from '../components/forms/PrivacyRequestForm';
import { EN_ZA_COPY, SOUTH_AFRICAN_LOCALE_ROADMAP } from '../data/locales';

export const PrivacyPage: React.FC = () => {
  return (
    <MarketingLayout
      title="Privacy Notice (Draft) | GameHub South Africa"
      description="Draft POPIA privacy notice for the GameHub South Africa preview, showing what waitlist details we collect and how to ask for updates or deletion."
    >
      <section className="bg-[#111C16] py-12 sm:py-16">
        <div className="mx-auto max-w-[900px] px-4 sm:px-5 md:px-8 space-y-8">
          <div className="rounded-xl bg-[#352C18] border border-[#E7BD70] p-4 text-sm text-[#F4F8F5]">
            <p className="font-bold text-[#E7BD70]">{EN_ZA_COPY.draftLegalBanner}</p>
            <p className="mt-1 text-[#F4F8F5]/90">
              This privacy notice is a development preview draft. Registered South African legal
              entity particulars, Information Officer contact details (registered with the SA
              Information Regulator), final retention periods, and cross-border sub-processor
              disclosures must be approved before public beta launch.
            </p>
          </div>

          <header>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#F4F8F5]">
              GameHub South Africa Privacy Notice (Draft)
            </h1>
            <p className="mt-2 text-sm text-[#C5D6CB]">
              Prepared in alignment with South Africa’s Protection of Personal Information Act
              (POPIA).
            </p>
          </header>

          <div className="space-y-6 text-sm sm:text-base leading-relaxed text-[#C5D6CB]">
            <section className="rounded-xl bg-[#20372A] border border-[#2F4F3D] p-6 space-y-2">
              <h2 className="text-lg font-bold text-[#F4F8F5]">
                1. Responsible Party &amp; Information Officer
              </h2>
              <p>
                <strong className="text-[#F4F8F5]">Operating Entity:</strong> [Pending verified
                company registration details (DRAFT)]
              </p>
              <p>
                <strong className="text-[#F4F8F5]">Information Officer:</strong> [Pending official
                designation &amp; SA Information Regulator registration (DRAFT)]
              </p>
            </section>

            <section className="rounded-xl bg-[#20372A] border border-[#2F4F3D] p-6 space-y-2">
              <h2 className="text-lg font-bold text-[#F4F8F5]">
                2. What Waitlist Details We Collect
              </h2>
              <p>
                The waitlist only asks for a parent or guardian’s email address, optional device
                choices, 18+ and terms confirmations, and a separate optional marketing opt-in.
              </p>
              <p className="text-[#F4F8F5] font-medium">
                We never ask for children’s names, birthdates, or Minecraft usernames on the
                waitlist.
              </p>
            </section>

            <section className="rounded-xl bg-[#20372A] border border-[#2F4F3D] p-6 space-y-2">
              <h2 className="text-lg font-bold text-[#F4F8F5]">
                3. Hosting Region &amp; Cross-Border Review
              </h2>
              <p>
                Our preferred production marketing database region is Google Cloud Johannesburg
                (<code className="text-[#E7BD70]">africa-south1</code>), kept separate from
                GameHub game servers. Transactional email, anti-bot verification (Cloudflare
                Turnstile), and backups will each be checked for POPIA Section 72 cross-border
                compliance before launch.
              </p>
            </section>

            <section className="rounded-xl bg-[#20372A] border border-[#2F4F3D] p-6 space-y-2">
              <h2 className="text-lg font-bold text-[#F4F8F5]">
                4. Analytics Consent &amp; Marketing Opt-Out
              </h2>
              <p>
                Optional analytics stay off until you allow them, and they never store email
                addresses or child details. Marketing emails require a separate unchecked opt-in and
                can be switched off anytime via{' '}
                <Link to="/unsubscribe" className="underline text-[#2DAE6D]">
                  the unsubscribe page
                </Link>
                .
              </p>
            </section>

            <section className="rounded-xl bg-[#20372A] border border-[#2F4F3D] p-6 space-y-3">
              <h2 className="text-lg font-bold text-[#F4F8F5]">
                5. Language Accessibility Roadmap
              </h2>
              <p>
                Only reviewed translations are published. South African Sign Language (SASL)
                support requires specialist-validated signed-video content rather than automated
                text substitution.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {SOUTH_AFRICAN_LOCALE_ROADMAP.map((loc) => (
                  <li
                    key={loc.code}
                    className="rounded-md bg-[#111C16] border border-[#2F4F3D] px-3 py-2 flex justify-between gap-2"
                  >
                    <span className="text-[#F4F8F5] font-medium">{loc.label}</span>
                    <span className="text-[#E7BD70]">{loc.status}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <PrivacyRequestForm />
        </div>
      </section>
    </MarketingLayout>
  );
};
