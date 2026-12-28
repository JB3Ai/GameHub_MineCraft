import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  COMPATIBILITY_MATRIX,
  filterCompatibilityRows,
  type MatrixState,
} from '../../data/capabilities';
import { CapabilityStatusBadge, MatrixStateBadge } from '../ui/StatusBadge';

type FilterTab = 'all' | 'java' | 'bedrock_desktop_mobile' | 'console';

const FILTER_TABS: readonly { id: FilterTab; label: string }[] = [
  { id: 'all', label: 'All Devices' },
  { id: 'java', label: 'Java PC & Cross-Play' },
  { id: 'bedrock_desktop_mobile', label: 'Bedrock PC & Tablets' },
  { id: 'console', label: 'Consoles' },
];

const COMPACT_PARENT_BADGES: Record<
  MatrixState,
  { statusCode: 'planned' | 'in_testing' | 'unsupported'; label: string }
> = {
  Verified: { statusCode: 'planned', label: 'Planned for Beta' },
  'In testing': { statusCode: 'in_testing', label: 'Compatibility testing underway' },
  Planned: { statusCode: 'planned', label: 'Planned' },
  Unsupported: { statusCode: 'unsupported', label: 'Not confirmed for beta' },
};

const COMPACT_PARENT_NOTES: Record<string, { label: string; joining: string; note: string }> = {
  'java-desktop': {
    label: 'Planned for Beta',
    joining: 'Join directly from Minecraft Java Edition on Windows, Mac or Linux.',
    note: 'Supports uploading compatible Java worlds your family already owns once beta opens.',
  },
  'bedrock-windows': {
    label: 'Planned for Beta · Cross-play in testing',
    joining: 'Join from Minecraft Bedrock on Windows 10/11 PCs.',
    note: 'Automatic Bedrock world imports and custom skins are not supported.',
  },
  'bedrock-android': {
    label: 'Compatibility testing underway',
    joining: 'Minecraft Bedrock on Android tablets and phones.',
    note: 'Requires matching Minecraft versions and Microsoft account multiplayer permissions.',
  },
  'bedrock-ios': {
    label: 'Compatibility testing underway',
    joining: 'Minecraft Bedrock on iPad and iPhone.',
    note: 'Tested separately from Android; requires matching App Store version and local permissions.',
  },
  'crossplay-bridge': {
    label: 'Compatibility testing underway',
    joining: 'Shared worlds for compatible Java and Bedrock households.',
    note: 'Universal cross-play is not promised; small gameplay differences may apply.',
  },
  'console-xbox': {
    label: 'Not confirmed for initial beta',
    joining: 'Xbox consoles restrict custom server addresses.',
    note: 'Xbox Series X|S and Xbox One are not confirmed for the initial beta.',
  },
  'console-playstation': {
    label: 'Not confirmed for initial beta',
    joining: 'PlayStation restricts custom third-party server addresses.',
    note: 'PS4 and PS5 are not confirmed for the initial beta.',
  },
  'console-switch': {
    label: 'Not confirmed for initial beta',
    joining: 'Nintendo Switch restricts direct custom server connections.',
    note: 'Nintendo Switch is not confirmed for the initial beta.',
  },
};

export const CrossPlayMatrix: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const [activeFilter, setActiveFilter] = useState<FilterTab>('all');
  const rows = filterCompatibilityRows(COMPATIBILITY_MATRIX, activeFilter);

  return (
    <section className="bg-[#E9F1EB] text-[#101A14] py-14 sm:py-18 lg:py-24 border-b border-[#C4D6CA]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-5 md:px-8 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-[#1A6B42]">
              Compatibility Testing Underway
            </p>
            <h2 className="mt-2 text-[28px] sm:text-[34px] lg:text-[42px] font-bold tracking-tight leading-tight text-balance">
              {compact ? 'Which devices can play together?' : 'Choosing between Java and Bedrock devices'}
            </h2>
            <p className="mt-3 text-base text-[#2F4538] leading-relaxed">
              {compact
                ? 'GameHub is working towards compatible Java and Bedrock play across Windows PCs, Macs, iPads and Android tablets. Universal cross-play is not promised, and Xbox, PlayStation and Nintendo Switch are not confirmed for the initial beta.'
                : 'Each device behaves slightly differently in Minecraft. Use this guide to see which computers, tablets and consoles are planned for beta testing and where device restrictions apply.'}
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter compatibility by device category"
            className="flex flex-wrap lg:flex-nowrap shrink-0 gap-1.5 p-1 rounded-lg bg-[#D6E6DC] border border-[#C4D6CA]"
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
          {rows.slice(0, compact ? 5 : rows.length).map((row) => {
            const parentNote = compact ? COMPACT_PARENT_NOTES[row.id] : undefined;
            const compactBadge = COMPACT_PARENT_BADGES[row.factualState];
            return (
              <article
                key={row.id}
                className="rounded-xl bg-[#F5F9F6] border border-[#C4D6CA] p-4 space-y-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-[#101A14]">{row.device}</h3>
                  {compact ? (
                    <CapabilityStatusBadge
                      statusCode={compactBadge.statusCode}
                      label={compactBadge.label}
                      onLightSurface
                    />
                  ) : (
                    <MatrixStateBadge state={row.factualState} onLightSurface />
                  )}
                </div>
                <p className="text-xs font-semibold text-[#1A6B42]">
                  {row.edition} · {parentNote ? parentNote.label : row.provisionalLabel}
                </p>
                <p className="text-sm text-[#2F4538] leading-relaxed">
                  <strong className="text-[#101A14]">How players join:</strong>{' '}
                  {parentNote ? parentNote.joining : row.joiningMethod}
                </p>
                <p className="text-xs text-[#2F4538] leading-relaxed">
                  {parentNote ? parentNote.note : row.knownLimitations}
                </p>
              </article>
            );
          })}
        </div>

        {/* Tablet/Desktop structured table */}
        <div className="mt-8 hidden md:block rounded-xl overflow-hidden border border-[#C4D6CA] bg-[#F5F9F6]">
          <table className="w-full text-left border-collapse">
            <thead>
              {compact ? (
                <tr className="border-b border-[#C4D6CA] bg-[#DDEAE1] text-xs font-semibold text-[#101A14]">
                  <th className="py-3.5 px-4">Device</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4">Key Note</th>
                </tr>
              ) : (
                <tr className="border-b border-[#C4D6CA] bg-[#DDEAE1] text-xs font-semibold text-[#101A14]">
                  <th className="py-3.5 px-4">Device</th>
                  <th className="py-3.5 px-4">Edition</th>
                  <th className="py-3.5 px-4">How Players Join</th>
                  <th className="py-3.5 px-4">Beta Status</th>
                  <th className="py-3.5 px-4">Good to Know</th>
                </tr>
              )}
            </thead>
            <tbody className="divide-y divide-[#C4D6CA] text-sm">
              {rows.slice(0, compact ? 6 : rows.length).map((row) => {
                const parentNote = compact ? COMPACT_PARENT_NOTES[row.id] : undefined;
                const compactBadge = COMPACT_PARENT_BADGES[row.factualState];
                if (compact) {
                  return (
                    <tr key={row.id} className="align-top">
                      <td className="py-4 px-4">
                        <p className="font-semibold text-[#101A14]">{row.device}</p>
                        <p className="mt-0.5 text-xs text-[#2F4538]">{row.edition}</p>
                      </td>
                      <td className="py-4 px-4 whitespace-nowrap text-xs font-semibold">
                        <span
                          className={
                            compactBadge.statusCode === 'in_testing'
                              ? 'text-[#6B4A08]'
                              : compactBadge.statusCode === 'unsupported'
                                ? 'text-[#7D1F25]'
                                : 'text-[#1A6B42]'
                          }
                        >
                          {compactBadge.label}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-sm leading-relaxed text-[#2F4538]">
                        {parentNote ? parentNote.note : row.knownLimitations}
                      </td>
                    </tr>
                  );
                }
                return (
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
                );
              })}
            </tbody>
          </table>
        </div>

        {compact && (
          <div className="mt-6 flex justify-start">
            <Link
              to="/compatibility"
              className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg border border-[#C4D6CA] bg-[#F5F9F6] hover:bg-[#DDEAE1] text-sm font-semibold text-[#101A14] transition-colors"
            >
              See Full Device Compatibility Guide
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};
