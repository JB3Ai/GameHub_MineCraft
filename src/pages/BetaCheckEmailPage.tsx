import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { MailCheck, ExternalLink, Clock } from 'lucide-react';
import { MarketingLayout } from '../components/layout/MarketingLayout';
import {
  UNIFORM_WAITLIST_ACK,
  expirePreviewTokenForTesting,
  getBrowserStorage,
} from '../utils/betaSimulation';

interface CheckEmailState {
  mode?: 'firestore' | 'simulated';
  entryId?: string;
  ackMessage?: string;
  simulatedPreviewToken?: string;
  simulatedExpiryIso?: string;
}

export const BetaCheckEmailPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const state = (location.state as CheckEmailState | null) ?? {};
  const [expiredSimulated, setExpiredSimulated] = useState(false);

  const token = state.simulatedPreviewToken;
  const isFirestoreSaved = state.mode === 'firestore';

  const handleSimulateExpiry = () => {
    if (!token) return;
    expirePreviewTokenForTesting(token, getBrowserStorage());
    setExpiredSimulated(true);
  };

  return (
    <MarketingLayout
      title={
        isFirestoreSaved
          ? "You're on the Waitlist | GameHub South Africa"
          : 'Check Your Email | GameHub Beta Waitlist'
      }
      description="Waitlist registration acknowledgement for GameHub South Africa."
    >
      <section className="bg-[#111C16] py-14 sm:py-20">
        <div className="mx-auto max-w-[760px] px-4 sm:px-5 md:px-8 space-y-6">
          <div className="rounded-2xl bg-[#20372A] border border-[#2F4F3D] p-6 sm:p-8 space-y-4">
            <div className="flex items-start gap-3">
              <MailCheck className="w-7 h-7 text-[#2DAE6D] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-[#E7BD70]">
                  {isFirestoreSaved
                    ? 'Waitlist Entry Saved'
                    : 'Privacy-Preserving Waitlist Acknowledgement'}
                </p>
                <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-[#F4F8F5]">
                  {isFirestoreSaved
                    ? "You're on the GameHub waitlist"
                    : 'Check your email to confirm'}
                </h1>
              </div>
            </div>

            <p className="text-base text-[#C5D6CB] leading-relaxed">
              {state.ackMessage ?? UNIFORM_WAITLIST_ACK}
            </p>
            {isFirestoreSaved && state.entryId && (
              <p className="text-xs text-[#A8ECC8] tabular-nums">
                Reference: <span className="font-mono">{state.entryId}</span>
              </p>
            )}
            <p className="text-xs text-[#C5D6CB]">
              For privacy, waitlist records are write-only and cannot be looked up publicly from
              this browser.
            </p>
          </div>

          {isFirestoreSaved ? (
            <div className="rounded-2xl bg-[#17291F] border border-[#2F4F3D] p-6 sm:p-8 space-y-4">
              <h2 className="text-lg font-bold text-[#F4F8F5]">What happens next</h2>
              <p className="text-sm text-[#C5D6CB] leading-relaxed">
                We&apos;ll send invitations in stages once GameHub beta hosting opens. You can
                explore planned worlds or check device compatibility while you wait.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  to="/worlds"
                  className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg bg-[#2DAE6D] hover:bg-[#38C27D] text-[#0B1D13] font-semibold text-sm transition-colors"
                >
                  Explore Planned Worlds
                </Link>
                <Link
                  to="/compatibility"
                  className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg border border-[#2F4F3D] bg-[#111C16] hover:bg-[#20372A] text-[#F4F8F5] text-sm font-semibold transition-colors"
                >
                  Check Device Compatibility
                </Link>
              </div>
            </div>
          ) : token ? (
            <div className="rounded-2xl bg-[#17291F] border border-[#E7BD70]/50 p-6 sm:p-8 space-y-4">
              <p className="text-xs font-semibold text-[#E7BD70]">
                Development Preview Only: Simulated Email Inbox
              </p>
              <h2 className="text-lg font-bold text-[#F4F8F5]">
                Simulated single-use verification link (24-hour expiry)
              </h2>
              <p className="text-sm text-[#C5D6CB]">
                Because email delivery is simulated in this preview, use the button below to test
                verification or test an expired link.
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  to={`/beta/verified?token=${encodeURIComponent(token)}`}
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-lg bg-[#2DAE6D] hover:bg-[#38C27D] text-[#0B1D13] font-semibold text-sm transition-colors"
                >
                  <span>Open Simulated Verification Link</span>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>

                <button
                  type="button"
                  onClick={handleSimulateExpiry}
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-2.5 rounded-lg border border-[#2F4F3D] bg-[#111C16] hover:bg-[#20372A] text-[#F4F8F5] text-sm font-medium transition-colors cursor-pointer"
                >
                  <Clock className="w-4 h-4 text-[#E7BD70]" aria-hidden="true" />
                  <span>{expiredSimulated ? 'Token Marked Expired' : 'Simulate 24h Expiry'}</span>
                </button>
              </div>

              {expiredSimulated && (
                <p className="text-xs text-[#E7BD70]">
                  Simulated token marked expired.{' '}
                  <button
                    type="button"
                    onClick={() => navigate(`/beta/verified?token=${encodeURIComponent(token)}`)}
                    className="underline font-semibold cursor-pointer"
                  >
                    Open link now to verify expired error handling
                  </button>
                  .
                </p>
              )}
            </div>
          ) : (
            <div className="rounded-xl bg-[#20372A] border border-[#2F4F3D] p-5 text-sm text-[#C5D6CB]">
              No active waitlist submission is attached to this page.{' '}
              <Link to="/beta" className="underline text-[#2DAE6D] font-semibold">
                Return to the Waitlist form
              </Link>{' '}
              to register your interest.
            </div>
          )}
        </div>
      </section>
    </MarketingLayout>
  );
};
