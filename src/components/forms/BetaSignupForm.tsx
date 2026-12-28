import React, { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, ShieldCheck } from 'lucide-react';
import {
  BETA_DEVICE_OPTIONS,
  clearSatisfiedBetaErrors,
  type BetaDeviceId,
  type BetaFormInput,
  type BetaValidationErrors,
} from '../../utils/betaSimulation';
import { persistBetaWaitlistEntry } from '../../services/waitlistService';
import { useConsent } from '../layout/ConsentContext';

export const BetaSignupForm: React.FC = () => {
  const navigate = useNavigate();
  const { trackEvent } = useConsent();
  const startedRef = useRef(false);

  const [email, setEmail] = useState('');
  const [selectedDevices, setSelectedDevices] = useState<BetaDeviceId[]>([]);
  const [isAdultConfirmed, setIsAdultConfirmed] = useState(false);
  const [acceptedTermsAndPrivacy, setAcceptedTermsAndPrivacy] = useState(false);
  const [marketingOptIn, setMarketingOptIn] = useState(false);
  const [humanCheckConfirmed, setHumanCheckConfirmed] = useState(false);
  const [errors, setErrors] = useState<BetaValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const markStarted = () => {
    if (!startedRef.current) {
      startedRef.current = true;
      trackEvent('beta_signup_start', '/beta');
    }
  };

  const buildInput = (overrides: Partial<BetaFormInput> = {}): BetaFormInput => ({
    email,
    selectedDevices,
    isAdultConfirmed,
    acceptedTermsAndPrivacy,
    marketingOptIn,
    humanCheckConfirmed,
    ...overrides,
  });

  const syncErrors = (overrides: Partial<BetaFormInput>) => {
    setErrors((prev) => clearSatisfiedBetaErrors(prev, buildInput(overrides)));
  };

  const toggleDevice = (id: BetaDeviceId) => {
    markStarted();
    setSelectedDevices((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (isSubmitting) return;

    setSubmitError(null);
    setIsSubmitting(true);

    try {
      const result = await persistBetaWaitlistEntry(buildInput());

      if (!result.ok) {
        setErrors(result.errors ?? {});
        return;
      }

      setErrors({});
      trackEvent('beta_signup_submit', '/beta', {
        deviceCount: String(selectedDevices.length),
        marketingOptIn,
      });
      if (marketingOptIn) {
        trackEvent('marketing_consent_changed', '/beta', { optedIn: true });
      }

      navigate('/beta/check-email', {
        state: {
          mode: 'firestore',
          entryId: result.entryId,
          ackMessage: result.acknowledgementMessage,
        },
      });
    } catch {
      setSubmitError(
        'We could not save your waitlist request right now. Please check your connection and try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const errorCount = Object.keys(errors).length;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl bg-[#20372A] border border-[#2F4F3D] p-5 sm:p-8 space-y-6"
    >
      <div className="rounded-xl bg-[#111C16] border border-[#2DAE6D]/40 p-4 text-xs sm:text-sm text-[#F4F8F5] flex items-start gap-3">
        <ShieldCheck className="w-5 h-5 text-[#2DAE6D] shrink-0 mt-0.5" aria-hidden="true" />
        <div>
          <p className="font-semibold text-[#A8ECC8]">
            Secure Waitlist Storage Active
          </p>
          <p className="mt-1 text-[#C5D6CB] leading-relaxed">
            Your adult waitlist entry is saved securely in GameHub&apos;s database. Automated
            confirmation emails and live Minecraft servers are not active yet, and no payment is
            taken.
          </p>
        </div>
      </div>

      {submitError && (
        <div
          role="alert"
          className="rounded-xl bg-[#2B1F20] border border-[#D6898D]/60 p-3.5 text-xs sm:text-sm text-[#FCEAEA] flex items-start gap-2.5"
        >
          <AlertCircle className="w-4 h-4 text-[#F5B5B8] shrink-0 mt-0.5" aria-hidden="true" />
          <span>{submitError}</span>
        </div>
      )}

      {errorCount > 0 && (
        <div
          role="alert"
          className="rounded-xl bg-[#2B1F20] border border-[#D6898D]/60 p-3.5 text-xs sm:text-sm text-[#FCEAEA] flex items-start gap-2.5"
        >
          <AlertCircle className="w-4 h-4 text-[#F5B5B8] shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            Please complete the {errorCount} highlighted required{' '}
            {errorCount === 1 ? 'field' : 'fields'} below.
          </span>
        </div>
      )}

      {/* Section 1: Adult Email */}
      <div className="space-y-2">
        <label htmlFor="beta-email" className="block text-sm font-semibold text-[#F4F8F5]">
          1. Adult email address <span className="text-[#E7BD70]">*</span>
        </label>
        <p id="beta-email-help" className="text-xs text-[#C5D6CB] leading-relaxed">
          Parent or guardian email only. We never ask for children’s names or Minecraft usernames.
        </p>
        <input
          id="beta-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => {
            markStarted();
            const nextEmail = e.target.value;
            setEmail(nextEmail);
            syncErrors({ email: nextEmail });
          }}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'beta-email-error beta-email-help' : 'beta-email-help'}
          className={`w-full min-h-[46px] px-3.5 py-2.5 rounded-lg bg-[#111C16] border text-[#F4F8F5] placeholder:text-[#8BA395] text-base transition-colors ${
            errors.email ? 'border-[#D6898D]' : 'border-[#2F4F3D] focus:border-[#2DAE6D]'
          }`}
          placeholder="parent@example.co.za"
        />
        {errors.email && (
          <p
            id="beta-email-error"
            role="alert"
            className="text-xs font-medium text-[#F5B5B8] flex items-center gap-1.5"
          >
            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{errors.email}</span>
          </p>
        )}
      </div>

      {/* Section 2: Optional Device Selection */}
      <fieldset className="pt-5 border-t border-[#2F4F3D] space-y-3">
        <legend className="text-sm font-semibold text-[#F4F8F5]">
          2. Which devices does your family play Minecraft on? (Optional)
        </legend>
        <p className="text-xs text-[#C5D6CB] leading-relaxed">
          Helps us plan which Minecraft devices to prioritise for beta testing. Ticking a device
          does not confirm launch support yet.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {BETA_DEVICE_OPTIONS.map((device) => {
            const checked = selectedDevices.includes(device.id);
            return (
              <label
                key={device.id}
                className={`min-h-[44px] px-3.5 py-2.5 rounded-lg border flex items-center gap-3 cursor-pointer transition-colors ${
                  checked
                    ? 'bg-[#17291F] border-[#2DAE6D] text-[#F4F8F5]'
                    : 'bg-[#111C16] border-[#2F4F3D] text-[#C5D6CB] hover:border-[#2DAE6D]/60'
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleDevice(device.id)}
                  className="w-4 h-4 accent-[#2DAE6D] shrink-0"
                />
                <span className="text-sm font-medium">{device.label}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Section 3: Eligibility, Terms, Optional Marketing & Anti-bot */}
      <fieldset className="pt-5 border-t border-[#2F4F3D] space-y-3.5">
        <legend className="text-sm font-semibold text-[#F4F8F5]">
          3. Eligibility &amp; consent
        </legend>

        <div
          className={`rounded-xl p-3.5 border transition-colors ${
            errors.isAdultConfirmed
              ? 'bg-[#2B1F20]/70 border-[#D6898D]/70'
              : 'bg-[#111C16] border-[#2F4F3D]'
          }`}
        >
          <label className="flex items-start gap-3 cursor-pointer min-h-[28px]">
            <input
              id="beta-adult"
              type="checkbox"
              checked={isAdultConfirmed}
              onChange={(e) => {
                markStarted();
                const checked = e.target.checked;
                setIsAdultConfirmed(checked);
                syncErrors({ isAdultConfirmed: checked });
              }}
              aria-invalid={Boolean(errors.isAdultConfirmed)}
              aria-describedby={errors.isAdultConfirmed ? 'beta-adult-error' : undefined}
              className="mt-0.5 w-5 h-5 accent-[#2DAE6D] shrink-0"
            />
            <span className="text-sm text-[#F4F8F5] leading-snug">
              I confirm that I am 18 years or older. <span className="text-[#E7BD70]">*</span>
            </span>
          </label>
          {errors.isAdultConfirmed && (
            <p
              id="beta-adult-error"
              role="alert"
              className="mt-2 pl-8 text-xs font-medium text-[#F5B5B8] flex items-center gap-1.5"
            >
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.isAdultConfirmed}</span>
            </p>
          )}
        </div>

        <div
          className={`rounded-xl p-3.5 border transition-colors ${
            errors.acceptedTermsAndPrivacy
              ? 'bg-[#2B1F20]/70 border-[#D6898D]/70'
              : 'bg-[#111C16] border-[#2F4F3D]'
          }`}
        >
          <label className="flex items-start gap-3 cursor-pointer min-h-[28px]">
            <input
              id="beta-terms"
              type="checkbox"
              checked={acceptedTermsAndPrivacy}
              onChange={(e) => {
                markStarted();
                const checked = e.target.checked;
                setAcceptedTermsAndPrivacy(checked);
                syncErrors({ acceptedTermsAndPrivacy: checked });
              }}
              aria-invalid={Boolean(errors.acceptedTermsAndPrivacy)}
              aria-describedby={errors.acceptedTermsAndPrivacy ? 'beta-terms-error' : undefined}
              className="mt-0.5 w-5 h-5 accent-[#2DAE6D] shrink-0"
            />
            <span className="text-sm text-[#F4F8F5] leading-snug">
              I have read and accept the{' '}
              <Link to="/terms" className="underline text-[#2DAE6D] hover:text-[#38C27D]">
                beta terms (draft)
              </Link>{' '}
              and acknowledge the{' '}
              <Link to="/privacy" className="underline text-[#2DAE6D] hover:text-[#38C27D]">
                privacy notice (draft)
              </Link>
              . <span className="text-[#E7BD70]">*</span>
            </span>
          </label>
          {errors.acceptedTermsAndPrivacy && (
            <p
              id="beta-terms-error"
              role="alert"
              className="mt-2 pl-8 text-xs font-medium text-[#F5B5B8] flex items-center gap-1.5"
            >
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.acceptedTermsAndPrivacy}</span>
            </p>
          )}
        </div>

        <div className="rounded-xl p-3.5 bg-[#111C16] border border-[#2F4F3D]">
          <label className="flex items-start gap-3 cursor-pointer min-h-[28px]">
            <input
              id="beta-marketing"
              type="checkbox"
              checked={marketingOptIn}
              onChange={(e) => {
                markStarted();
                setMarketingOptIn(e.target.checked);
              }}
              className="mt-0.5 w-5 h-5 accent-[#2DAE6D] shrink-0"
            />
            <span className="text-sm text-[#C5D6CB] leading-snug">
              Send me occasional GameHub product and marketing updates. Optional: not required for
              waitlist registration, and you can{' '}
              <Link to="/unsubscribe" className="underline text-[#F4F8F5] hover:text-[#2DAE6D]">
                unsubscribe
              </Link>{' '}
              at any time.
            </span>
          </label>
        </div>

        <div
          className={`rounded-xl p-3.5 border transition-colors ${
            errors.humanCheckConfirmed
              ? 'bg-[#2B1F20]/70 border-[#D6898D]/70'
              : 'bg-[#111C16] border-[#2F4F3D]'
          }`}
        >
          <label className="flex items-start gap-3 cursor-pointer min-h-[28px]">
            <input
              id="beta-human-check"
              type="checkbox"
              checked={humanCheckConfirmed}
              onChange={(e) => {
                markStarted();
                const checked = e.target.checked;
                setHumanCheckConfirmed(checked);
                syncErrors({ humanCheckConfirmed: checked });
              }}
              aria-invalid={Boolean(errors.humanCheckConfirmed)}
              aria-describedby={errors.humanCheckConfirmed ? 'beta-human-error' : undefined}
              className="mt-0.5 w-5 h-5 accent-[#2DAE6D] shrink-0"
            />
            <span className="text-sm text-[#F4F8F5] leading-snug">
              I confirm this is a genuine parent or guardian waitlist request.{' '}
              <span className="text-[#E7BD70]">*</span>
            </span>
          </label>
          {errors.humanCheckConfirmed && (
            <p
              id="beta-human-error"
              role="alert"
              className="mt-2 pl-8 text-xs font-medium text-[#F5B5B8] flex items-center gap-1.5"
            >
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.humanCheckConfirmed}</span>
            </p>
          )}
        </div>
      </fieldset>

      <div className="pt-2 space-y-3">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full min-h-[48px] px-6 py-3 rounded-lg bg-[#2DAE6D] hover:bg-[#38C27D] disabled:opacity-70 text-[#0B1D13] font-bold text-base transition-colors cursor-pointer disabled:cursor-wait"
        >
          {isSubmitting ? 'Saving your spot...' : 'Join the Waitlist'}
        </button>
        <p className="text-xs text-[#C5D6CB] leading-relaxed">
          Submissions are write-only and kept private to GameHub admins. Automated email
          verification and Cloudflare Turnstile bot protection will be enabled before broad public
          launch.
        </p>
      </div>
    </form>
  );
};
