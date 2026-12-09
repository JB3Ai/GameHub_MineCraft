import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Users, Clock, Activity, Ban } from 'lucide-react';

const SAFETY_CONTROLS = [
  {
    icon: Shield,
    title: 'Parent-managed account',
    detail: 'An adult parent or guardian creates the family account and manages all invitations.',
  },
  {
    icon: Users,
    title: 'Approved players only',
    detail: 'Only friends and family members you approve can join your private Minecraft world.',
  },
  {
    icon: Clock,
    title: 'Simple playtime rules',
    detail: 'Set open hours and daily or weekly play limits tailored for your GameHub world.',
  },
  {
    icon: Activity,
    title: 'Clear GameHub activity',
    detail: 'See straightforward activity updates for your GameHub world and remove access anytime.',
  },
] as const;

export const FamilySafetyPreview: React.FC = () => {
  return (
    <section className="bg-[#20372A] text-[#F4F8F5] py-14 sm:py-18 lg:py-24 border-b border-[#2F4F3D]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-5 md:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs sm:text-sm font-semibold text-[#E7BD70]">
              Parents Stay in Control · Planned for Beta
            </p>
            <h2 className="mt-2 text-[28px] sm:text-[34px] lg:text-[42px] font-bold tracking-tight leading-tight text-balance">
              Let them explore. You set the boundaries.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#C5D6CB]">
              Manage invitations, approved players, playtime rules and GameHub activity information
              in everyday language, without technical jargon.
            </p>

            <div className="mt-6 rounded-xl bg-[#111C16] border border-[#2F4F3D] p-4 text-sm text-[#C5D6CB]">
              <div className="flex items-start gap-2.5">
                <Ban className="w-4 h-4 text-[#E7BD70] shrink-0 mt-0.5" aria-hidden="true" />
                <p>
                  <strong className="text-[#F4F8F5]">GameHub worlds only:</strong> GameHub parental
                  controls apply to GameHub-managed worlds only. They do not replace Microsoft
                  Family Safety, device screen-time settings or parental supervision.
                </p>
              </div>
            </div>

            <Link
              to="/family-safety"
              className="mt-6 inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg border border-[#2F4F3D] bg-[#111C16] hover:bg-[#17291F] text-[#F4F8F5] text-sm font-semibold transition-colors"
            >
              See Family Safety Details
            </Link>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SAFETY_CONTROLS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-xl bg-[#111C16] border border-[#2F4F3D] p-5"
                >
                  <Icon className="w-5 h-5 text-[#2DAE6D]" aria-hidden="true" />
                  <h3 className="mt-3 text-base font-bold text-[#F4F8F5]">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#C5D6CB]">{item.detail}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
