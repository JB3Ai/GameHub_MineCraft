import React from 'react';
import { HOW_IT_WORKS_STEPS } from '../../data/features';

export const HowItWorks: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  return (
    <section
      className={`bg-[#111C16] text-[#F4F8F5] border-b border-[#2F4F3D] ${
        compact ? 'py-14 sm:py-16 lg:py-20' : 'py-14 sm:py-18 lg:py-24'
      }`}
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-5 md:px-8 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-[#E7BD70]">
              How GameHub Will Work
            </p>
            <h2 className="mt-2 text-[28px] sm:text-[34px] lg:text-[42px] font-bold tracking-tight leading-tight text-balance">
              Four steps from parent setup to family play
            </h2>
          </div>
          <p className="text-sm text-[#C5D6CB] max-w-md">
            Cloud hosting is still in development. Here is how setting up and joining a family
            world will work once beta access opens.
          </p>
        </div>

        <ol className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {HOW_IT_WORKS_STEPS.map((step) => (
            <li
              key={step.stepNumber}
              className="rounded-xl bg-[#20372A] border border-[#2F4F3D] p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold tabular-nums text-[#E7BD70]">
                    {step.stepNumber}
                  </span>
                  <span className="text-xs text-[#C5D6CB]">{step.statusNote}</span>
                </div>
                <h3 className="mt-3 text-lg font-bold text-[#F4F8F5]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#C5D6CB]">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
