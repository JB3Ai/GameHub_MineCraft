import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { persistUnsubscribeRequest } from '../../services/waitlistService';
import { useConsent } from '../layout/ConsentContext';

export const UnsubscribeForm: React.FC = () => {
  const { trackEvent } = useConsent();
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [confirmedMsg, setConfirmedMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (isSubmitting) return;

    setError(null);
    setConfirmedMsg(null);
    setIsSubmitting(true);

    try {
      const res = await persistUnsubscribeRequest(email);
      if (!res.ok) {
        setError(res.error ?? 'Invalid email');
        return;
      }
      setConfirmedMsg(res.message ?? null);
      setEmail('');
      trackEvent('marketing_consent_changed', '/unsubscribe', { optedIn: false });
    } catch {
      setError('We could not save your opt-out request right now. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl bg-[#20372A] border border-[#2F4F3D] p-6 sm:p-8 space-y-5"
    >
      <p className="text-xs font-semibold text-[#A8ECC8]">
        Secure Opt-Out Storage Active
      </p>

      {confirmedMsg && (
        <div
          role="status"
          className="rounded-xl bg-[#111C16] border border-[#2DAE6D] p-4 text-sm text-[#F4F8F5] flex items-start gap-2.5"
        >
          <CheckCircle2 className="w-5 h-5 text-[#2DAE6D] shrink-0 mt-0.5" aria-hidden="true" />
          <span>{confirmedMsg}</span>
        </div>
      )}

      <div>
        <label htmlFor="unsub-email" className="block text-sm font-semibold text-[#F4F8F5]">
          Email address to opt out of marketing updates <span className="text-[#E7BD70]">*</span>
        </label>
        <input
          id="unsub-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'unsub-error' : undefined}
          placeholder="parent@example.co.za"
          className="mt-2 w-full min-h-[46px] px-3.5 py-2.5 rounded-lg bg-[#111C16] border border-[#2F4F3D] text-[#F4F8F5] text-base"
        />
        {error && (
          <p id="unsub-error" role="alert" className="mt-1.5 text-xs font-medium text-[#F5B5B8]">
            {error}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="min-h-[46px] px-6 py-2.5 rounded-lg bg-[#2DAE6D] hover:bg-[#38C27D] disabled:opacity-70 text-[#0B1D13] font-bold text-sm transition-colors cursor-pointer disabled:cursor-wait"
      >
        {isSubmitting ? 'Saving request...' : 'Opt Out of Marketing Updates'}
      </button>
    </form>
  );
};
