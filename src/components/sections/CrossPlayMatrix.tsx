import React, { useState } from 'react';
import {
  COMPATIBILITY_MATRIX,
  filterCompatibilityRows,
  getProvisionalBannerNotice,
} from '../../data/capabilities';
import { MatrixStateBadge } from '../ui/StatusBadge';

type FilterTab = 'all' | 'java' | 'bedrock_desktop_mobile' | 'console';

const FILTER_TABS: readonly { id: FilterTab; label: string }[] = [
  { id: 'all', label: 'All Devices' },
  { id: 'java', label: 'Java PC & Cross-Play' },
  { id: 'bedrock_desktop_mobile', label: 'Bedrock PC & Mobile' },
  { id: 'console', label: 'Consoles' },
];

export const CrossPlayMatrix: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const [activeFilter, setActiveFilter] = useState<FilterTab>('all');
  const rows = filterCompatibilityRows(COMPATIBILITY_MATRIX, activeFilter);

  return (
    <section className="bg-[#E9F1EB] text-[#101A14] py-14 sm:py-18 lg:py-24 border-b border-[#C4D6CA]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-5 md:px-8 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-[#1A6B42]">
              Compatibility &amp; Cross-Play
            </p>
            <h2 className="mt-2 text-[28px] sm:text-[34px] lg:text-[42px] font-bold tracking-tight leading-tight text-balance">
              What works today, and what is still in testing
            </h2>
            <p className="mt-3 text-base text-[#2F4538] leading-relaxed">
              {getProvisionalBannerNotice()}
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter compatibility by device category"
            className="flex flex-wrap gap-1.5 p-1 rounded-lg bg-[#D6E6DC] border border-[#C4D6CA]"
          >
            {FILTER_TABS.map((tab) => {
              const selected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  aria-pressed={selected}
                  className={`min-h-[38px] px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#20372A] text-[#F4F8F5]'
                      : 'text-[#101A14] hover:bg-[#E9F1EB]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile stacked cards (prevents 320px horizontal overflow) */}
        <div className="mt-8 space-y-4 md:hidden">
          {rows.slice(0, compact ? 5 : rows.length).map((row) => (
            <article
              key={row.id}
              className="rounded-xl bg-[#F5F9F6] border border-[#C4D6CA] p-4 space-y-2.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-bold text-[#101A14]">{row.device}</h3>
                <MatrixStateBadge state={row.factualState} onLightSurface />
              </div>
              <p className="text-xs font-semibold text-[#1A6B42]">
                {row.edition} · {row.provisionalLabel}
              </p>
              <p className="text-sm text-[#2F4538] leading-relaxed">
                <strong className="text-[#101A14]">Joining:</strong> {row.joiningMethod}
              </p>
              <p className="text-xs text-[#2F4538] leading-relaxed">{row.knownLimitations}</p>
            </article>
          ))}
        </div>

        {/* Tablet/Desktop structured table */}
        <div className="mt-8 hidden md:block rounded-xl overflow-hidden border border-[#C4D6CA] bg-[#F5F9F6]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#C4D6CA] bg-[#DDEAE1] text-xs font-semibold text-[#101A14]">
                <th className="py-3.5 px-4">Device</th>
                <th className="py-3.5 px-4">Edition</th>
                <th className="py-3.5 px-4">How Players Join</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Notes &amp; Limits</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#C4D6CA] text-sm">
              {rows.slice(0, compact ? 6 : rows.length).map((row) => (
                <tr key={row.id} className="align-top">
                  <td className="py-4 px-4 font-semibold text-[#101A14]">{row.device}</td>
                  <td className="py-4 px-4 text-[#2F4538] whitespace-nowrap">{row.edition}</td>
                  <td className="py-4 px-4 text-[#2F4538]">
                    <p className="text-[#101A14] font-medium">{row.joiningMethod}</p>
                    <p className="mt-1 text-xs text-[#1A6B42]">{row.provisionalLabel}</p>
                  </td>
                  <td className="py-4 px-4">
                    <MatrixStateBadge state={row.factualState} onLightSurface />
                  </td>
                  <td className="py-4 px-4 text-xs leading-relaxed text-[#2F4538]">
                    {row.knownLimitations}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
