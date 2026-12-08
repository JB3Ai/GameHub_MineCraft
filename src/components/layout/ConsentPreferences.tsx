import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, X } from 'lucide-react';
import { useConsent } from './ConsentContext';

export const ConsentPreferences: React.FC = () => {
  const {
    consentStatus,
    preferencesOpen,
    closePreferences,
    acceptAnalytics,
    declineAnalytics,
  } = useConsent();

  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!preferencesOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closePreferences();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    dialogRef.current?.focus();
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [preferencesOpen, closePreferences]);

  if (preferencesOpen) {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
        onClick={(e) => {
          if (e.target === e.currentTarget) closePreferences();
        }}
      >
        <div
          ref={dialogRef}
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          aria-labelledby="consent-dialog-title"
          className="w-full max-w-lg rounded-xl bg-[#20372A] border border-[#2F4F3D] p-6 text-[#F4F8F5] shadow-2xl"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-[#2DAE6D] shrink-0" aria-hidden="true" />
              <h2 id="consent-dialog-title" className="text-lg font-bold">
                Privacy &amp; Analytics Preferences
              </h2>
            </div>
            <button
              type="button"
              onClick={closePreferences}
              aria-label="Close privacy preferences"
              className="inline-flex items-center justify-center min-w-[40px] min-h-[40px] rounded-lg text-[#C5D6CB] hover:text-[#F4F8F5] hover:bg-[#17291F] cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-[#C5D6CB]">
            Essential browser storage keeps this preview working. Optional analytics only count page
            visits and feature clicks. We never collect email addresses, children’s names, or
            Minecraft gamer tags.
          </p>

          <div className="mt-4 rounded-lg bg-[#111C16] border border-[#2F4F3D] p-3.5 text-sm">
            <span className="font-medium text-[#F4F8F5]">Current analytics status: </span>
            <span className="text-[#E7BD70] font-semibold">
              {consentStatus === 'granted'
                ? 'Enabled (non-identifying events only)'
                : consentStatus === 'denied'
                  ? 'Declined'
                  : 'Not yet chosen (disabled by default)'}
            </span>
          </div>

          <div className="mt-5 flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={acceptAnalytics}
              className="flex-1 min-h-[44px] px-4 py-2.5 rounded-lg bg-[#2DAE6D] hover:bg-[#38C27D] text-[#0B1D13] font-semibold text-sm transition-colors cursor-pointer"
            >
              Allow Privacy-Safe Analytics
            </button>
            <button
              type="button"
              onClick={declineAnalytics}
              className="flex-1 min-h-[44px] px-4 py-2.5 rounded-lg bg-[#111C16] hover:bg-[#17291F] text-[#F4F8F5] border border-[#2F4F3D] font-semibold text-sm transition-colors cursor-pointer"
            >
              Keep Analytics Off
            </button>
          </div>
          <p className="mt-3 text-xs text-[#C5D6CB]">
            Review our{' '}
            <Link to="/privacy" onClick={closePreferences} className="underline hover:text-[#F4F8F5]">
              Draft Privacy Notice
            </Link>
            .
          </p>
        </div>
      </div>
    );
  }

  if (consentStatus !== 'unset') {
    return null;
  }

  // In-flow on mobile (zero overlap over hero imagery or buttons at 320-390px)
  // and compact floating corner card on tablet/desktop.
  return (
    <aside
      aria-label="Analytics consent notice"
      data-testid="consent-banner"
      className="relative z-30 bg-[#17291F] border-t md:border border-[#2F4F3D] px-4 py-3 md:fixed md:bottom-4 md:right-4 md:max-w-sm md:rounded-xl md:shadow-2xl md:p-4"
    >
      <div className="mx-auto max-w-[1200px] flex flex-col gap-2.5">
        <p className="text-xs leading-relaxed text-[#C5D6CB]">
          Optional analytics are off by default and never collect child identities.{' '}
          <Link to="/privacy" className="underline text-[#F4F8F5] hover:text-[#2DAE6D]">
            Privacy notice
          </Link>
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={declineAnalytics}
            className="min-h-[38px] px-3.5 py-1.5 rounded-md border border-[#2F4F3D] bg-[#111C16] text-xs font-medium text-[#F4F8F5] hover:bg-[#20372A] transition-colors whitespace-nowrap cursor-pointer"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={acceptAnalytics}
            className="min-h-[38px] px-3.5 py-1.5 rounded-md bg-[#2DAE6D] hover:bg-[#38C27D] text-xs font-semibold text-[#0B1D13] transition-colors whitespace-nowrap cursor-pointer"
          >
            Allow Analytics
          </button>
        </div>
      </div>
    </aside>
  );
};
