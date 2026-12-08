import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { getBrowserStorage, submitPrivacyRequest } from '../../utils/betaSimulation';

export const PrivacyRequestForm: React.FC = () => {
  const [email, setEmail] = useState('');
  const [requestType, setRequestType] = useState<'access' | 'deletion' | 'correction' | 'objection'>('deletion');
  const [details, setDetails] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [requestId, setRequestId] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const res = submitPrivacyRequest({ email, requestType, details }, getBrowserStorage());
    if (!res.ok) {
      setError(res.error ?? 'Invalid request.');
      setRequestId(null);
      return;
    }
    setError(null);
    setRequestId(res.requestId ?? null);
    setDetails('');
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-xl bg-[#20372A] border border-[#2F4F3D] p-6 space-y-4"
    >
      <h3 className="text-lg font-bold text-[#F4F8F5]">
        Request a Privacy Update or Deletion (Preview)
      </h3>
      <p className="text-xs text-[#C5D6CB]">
        Preview form to ask for access, correction, deletion, or to object to processing. Live
        requests will confirm email ownership first.
      </p>

      {requestId && (
        <div
          role="status"
          className="rounded-lg bg-[#111C16] border border-[#2DAE6D] p-3.5 text-sm text-[#F4F8F5] flex items-start gap-2"
        >
          <CheckCircle2 className="w-4 h-4 text-[#2DAE6D] shrink-0 mt-0.5" aria-hidden="true" />
          <span>Simulated POPIA request logged ({requestId}).</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="dsr-email" className="block text-sm font-semibold text-[#F4F8F5]">
            Registered email address <span className="text-[#E7BD70]">*</span>
          </label>
          <input
            id="dsr-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(error)}
            className="mt-1.5 w-full min-h-[44px] px-3.5 py-2 rounded-lg bg-[#111C16] border border-[#2F4F3D] text-[#F4F8F5] text-sm"
          />
        </div>
        <div>
          <label htmlFor="dsr-type" className="block text-sm font-semibold text-[#F4F8F5]">
            Request type
          </label>
          <select
            id="dsr-type"
            value={requestType}
            onChange={(e) =>
              setRequestType(e.target.value as 'access' | 'deletion' | 'correction' | 'objection')
            }
            className="mt-1.5 w-full min-h-[44px] px-3.5 py-2 rounded-lg bg-[#111C16] border border-[#2F4F3D] text-[#F4F8F5] text-sm"
          >
            <option value="deletion">Delete my beta waitlist record</option>
            <option value="access">Access stored record summary</option>
            <option value="correction">Correct device preferences / details</option>
            <option value="objection">Object to processing</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="dsr-details" className="block text-sm font-semibold text-[#F4F8F5]">
          Extra details (optional)
        </label>
        <textarea
          id="dsr-details"
          rows={2}
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          className="mt-1.5 w-full px-3.5 py-2 rounded-lg bg-[#111C16] border border-[#2F4F3D] text-[#F4F8F5] text-sm"
        />
      </div>

      {error && (
        <p role="alert" className="text-xs font-medium text-[#F5B5B8]">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="min-h-[44px] px-5 py-2.5 rounded-lg bg-[#2DAE6D] hover:bg-[#38C27D] text-[#0B1D13] font-semibold text-sm transition-colors cursor-pointer"
      >
        Submit Simulated Privacy Request
      </button>
    </form>
  );
};
