import React, { useState } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { getBrowserStorage, submitContactInquiry } from '../../utils/betaSimulation';
import { useConsent } from '../layout/ConsentContext';

export const ContactForm: React.FC = () => {
  const { trackEvent } = useConsent();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Family Beta Question');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [referenceId, setReferenceId] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const res = submitContactInquiry({ name, email, topic, message }, getBrowserStorage());
    if (!res.ok) {
      setErrors(res.errors ?? {});
      setReferenceId(null);
      return;
    }
    setErrors({});
    setReferenceId(res.referenceId ?? null);
    trackEvent('contact_submit', '/contact', { topic });
    setMessage('');
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl bg-[#20372A] border border-[#2F4F3D] p-6 sm:p-8 space-y-5"
    >
      <div className="rounded-lg bg-[#111C16] border border-[#2F4F3D] p-3.5 text-xs text-[#C5D6CB]">
        <strong className="text-[#E7BD70]">Development Preview:</strong> Submissions on this page
        are simulated locally in your browser and do not send external support emails yet.
      </div>

      {referenceId && (
        <div
          role="status"
          className="rounded-xl bg-[#111C16] border border-[#2DAE6D] p-4 text-sm text-[#F4F8F5] flex items-start gap-2.5"
        >
          <CheckCircle2 className="w-5 h-5 text-[#2DAE6D] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="font-semibold">Simulated Inquiry Recorded ({referenceId})</p>
            <p className="mt-1 text-[#C5D6CB]">
              In production, this form routes to our support desk. No real message was transmitted.
            </p>
          </div>
        </div>
      )}

      <div>
        <label htmlFor="contact-name" className="block text-sm font-semibold text-[#F4F8F5]">
          Your name <span className="text-[#E7BD70]">*</span>
        </label>
        <input
          id="contact-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'contact-name-err' : undefined}
          className="mt-1.5 w-full min-h-[46px] px-3.5 py-2.5 rounded-lg bg-[#111C16] border border-[#2F4F3D] text-[#F4F8F5] text-base"
        />
        {errors.name && (
          <p id="contact-name-err" role="alert" className="mt-1 text-xs text-[#F5B5B8] flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{errors.name}</span>
          </p>
        )}
      </div>

      <div>
        <label htmlFor="contact-email" className="block text-sm font-semibold text-[#F4F8F5]">
          Reply email address <span className="text-[#E7BD70]">*</span>
        </label>
        <input
          id="contact-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'contact-email-err' : undefined}
          className="mt-1.5 w-full min-h-[46px] px-3.5 py-2.5 rounded-lg bg-[#111C16] border border-[#2F4F3D] text-[#F4F8F5] text-base"
        />
        {errors.email && (
          <p id="contact-email-err" role="alert" className="mt-1 text-xs text-[#F5B5B8] flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{errors.email}</span>
          </p>
        )}
      </div>

      <div>
        <label htmlFor="contact-topic" className="block text-sm font-semibold text-[#F4F8F5]">
          Topic
        </label>
        <select
          id="contact-topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="mt-1.5 w-full min-h-[46px] px-3.5 py-2.5 rounded-lg bg-[#111C16] border border-[#2F4F3D] text-[#F4F8F5] text-base"
        >
          <option value="Family Beta Question">Family Beta Question</option>
          <option value="Compatibility & Cross-Play">Compatibility &amp; Cross-Play</option>
          <option value="Privacy & POPIA Question">Privacy &amp; POPIA Question</option>
          <option value="Education / Partner Inquiry">Education / Partner Inquiry</option>
        </select>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-semibold text-[#F4F8F5]">
          Message <span className="text-[#E7BD70]">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'contact-msg-err' : undefined}
          className="mt-1.5 w-full px-3.5 py-2.5 rounded-lg bg-[#111C16] border border-[#2F4F3D] text-[#F4F8F5] text-base"
        />
        {errors.message && (
          <p id="contact-msg-err" role="alert" className="mt-1 text-xs text-[#F5B5B8] flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{errors.message}</span>
          </p>
        )}
      </div>

      <button
        type="submit"
        className="min-h-[48px] px-6 py-3 rounded-lg bg-[#2DAE6D] hover:bg-[#38C27D] text-[#0B1D13] font-bold text-base transition-colors cursor-pointer"
      >
        Send Simulated Message
      </button>
    </form>
  );
};
