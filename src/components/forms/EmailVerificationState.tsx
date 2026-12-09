import React, { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle2, AlertTriangle, Clock } from 'lucide-react';
import {
  getBrowserStorage,
  verifyBetaToken,
  type VerifyTokenResult,
} from '../../utils/betaSimulation';
import { useConsent } from '../layout/ConsentContext';

export const EmailVerificationState: React.FC = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token') ?? '';
  const { trackEvent } = useConsent();

  // Cache per-token evaluation inside the component lifecycle so React StrictMode
  // double-invocation does not consume the single-use simulated token twice.
  const evaluatedCacheRef = useRef<Record<string, VerifyTokenResult>>({});
  const [result, setResult] = useState<VerifyTokenResult | null>(null);

  useEffect(() => {
    let outcomeResult = evaluatedCacheRef.current[token];
    if (!outcomeResult) {
      outcomeResult = verifyBetaToken(token, getBrowserStorage());
      evaluatedCacheRef.current[token] = outcomeResult;
      if (outcomeResult.outcome === 'verified') {
        trackEvent('beta_signup_verified', '/beta/verified');
      }
    }
    setResult(outcomeResult);
  }, [token, trackEvent]);

  if (!result) {
    return (
      <div className="rounded-2xl bg-[#20372A] border border-[#2F4F3D] p-8 text-center">
        <p className="text-base text-[#C5D6CB]">Checking simulated verification token...</p>
      </div>
    );
  }

  const isSuccess = result.outcome === 'verified';
  const isExpired = result.outcome === 'expired';

  return (
    <div className="rounded-2xl bg-[#20372A] border border-[#2F4F3D] p-6 sm:p-8 space-y-5">
      <div className="flex items-start gap-3">
        {isSuccess ? (
          <CheckCircle2 className="w-7 h-7 text-[#2DAE6D] shrink-0 mt-0.5" aria-hidden="true" />
        ) : isExpired ? (
          <Clock className="w-7 h-7 text-[#E7BD70] shrink-0 mt-0.5" aria-hidden="true" />
        ) : (
          <AlertTriangle className="w-7 h-7 text-[#F5B5B8] shrink-0 mt-0.5" aria-hidden="true" />
        )}
        <div>
          <p className="text-xs font-semibold text-[#E7BD70]">
            Development Preview: Simulated Verification Result
          </p>
          <h2 className="mt-1 text-2xl font-bold text-[#F4F8F5]">
            {isSuccess
              ? 'Simulated Waitlist Entry Verified'
              : isExpired
                ? 'Verification Link Expired'
                : 'Verification Link Used or Invalid'}
          </h2>
        </div>
      </div>

      <p className="text-base leading-relaxed text-[#C5D6CB]">{result.message}</p>

      {isSuccess && (
        <div className="rounded-xl bg-[#111C16] border border-[#2F4F3D] p-4 text-sm text-[#C5D6CB] space-y-2">
          <p>
            <strong className="text-[#F4F8F5]">Marketing updates preference:</strong>{' '}
            {result.marketingOptIn
              ? 'Opted in (optional, and you can unsubscribe anytime).'
              : 'Not opted in (waitlist-only verification).'}
          </p>
          <p>
            No paid subscription has been created and no Minecraft server has been provisioned.
            Refreshing this page will test single-use replay rejection.
          </p>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-3 pt-2">
        <Link
          to={isSuccess ? '/compatibility' : '/beta'}
          className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg bg-[#2DAE6D] hover:bg-[#38C27D] text-[#0B1D13] font-semibold text-sm transition-colors"
        >
          {isSuccess ? 'See Device Compatibility Guide' : 'Request New Simulated Link'}
        </Link>
        <Link
          to="/"
          className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg border border-[#2F4F3D] bg-[#111C16] hover:bg-[#17291F] text-[#F4F8F5] font-semibold text-sm transition-colors"
        >
          Return to Homepage
        </Link>
      </div>
    </div>
  );
};
