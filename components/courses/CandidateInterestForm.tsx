'use client';

import { useState, type FormEvent } from 'react';
import { ArrowRight } from 'lucide-react';

type Feedback = { type: 'success' | 'error'; message: string } | null;

export function CandidateInterestForm() {
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState<Feedback>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    setFeedback(null);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const message = [
      '[Course candidate interest]',
      `Current status: ${formData.get('educationStatus')}`,
      `Education / qualification: ${formData.get('qualification')}`,
    ].join('\n');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.get('name'),
          email: formData.get('email'),
          phone: formData.get('phone'),
          message,
        }),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'We could not submit your details. Please try again.');
      }

      setFeedback({ type: 'success', message: 'Thank you for submitting your details. Your interest has been received.' });
      form.reset();
    } catch (error) {
      setFeedback({ type: 'error', message: error instanceof Error ? error.message : 'We could not submit your details. Please try again.' });
    } finally {
      setSending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-lg border border-[#20251f]/10 bg-white p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-medium text-[#465043]">
          Full name <span className="text-[#9aa193]">*</span>
          <input name="name" autoComplete="name" required minLength={2} className="mt-2 w-full rounded-md border border-[#20251f]/15 bg-[#fafbf7] px-3.5 py-3 text-sm text-[#20251f] outline-none transition focus:border-[#72854e] focus:ring-2 focus:ring-[#d8f078]/50" placeholder="Your full name" />
        </label>
        <label className="text-sm font-medium text-[#465043]">
          Phone number <span className="text-[#9aa193]">*</span>
          <input type="tel" name="phone" autoComplete="tel" required minLength={10} className="mt-2 w-full rounded-md border border-[#20251f]/15 bg-[#fafbf7] px-3.5 py-3 text-sm text-[#20251f] outline-none transition focus:border-[#72854e] focus:ring-2 focus:ring-[#d8f078]/50" placeholder="Your phone number" />
        </label>
        <label className="text-sm font-medium text-[#465043] sm:col-span-2">
          Email address <span className="text-[#9aa193]">*</span>
          <input type="email" name="email" autoComplete="email" required className="mt-2 w-full rounded-md border border-[#20251f]/15 bg-[#fafbf7] px-3.5 py-3 text-sm text-[#20251f] outline-none transition focus:border-[#72854e] focus:ring-2 focus:ring-[#d8f078]/50" placeholder="you@example.com" />
        </label>
        <label className="text-sm font-medium text-[#465043] sm:col-span-2">
          Current status <span className="text-[#9aa193]">*</span>
          <select name="educationStatus" required defaultValue="" className="mt-2 w-full rounded-md border border-[#20251f]/15 bg-[#fafbf7] px-3.5 py-3 text-sm text-[#20251f] outline-none transition focus:border-[#72854e] focus:ring-2 focus:ring-[#d8f078]/50">
            <option value="" disabled>Select your current status</option>
            <option value="Studying undergraduate degree">Studying an undergraduate degree</option>
            <option value="UG completed">Undergraduate degree completed</option>
            <option value="Working">Currently working</option>
            <option value="Other">Other</option>
          </select>
        </label>
        <label className="text-sm font-medium text-[#465043] sm:col-span-2">
          Education / qualification <span className="text-[#9aa193]">*</span>
          <input name="qualification" required minLength={2} className="mt-2 w-full rounded-md border border-[#20251f]/15 bg-[#fafbf7] px-3.5 py-3 text-sm text-[#20251f] outline-none transition focus:border-[#72854e] focus:ring-2 focus:ring-[#d8f078]/50" placeholder="For example, BSc Computer Science or final-year BTech" />
        </label>
      </div>
      <div className="mt-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={sending} className="inline-flex items-center gap-2 rounded-md bg-[#20251f] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#394136] disabled:cursor-wait disabled:opacity-60">
          {sending ? 'Submitting...' : 'Submit your interest'} {!sending && <ArrowRight size={16} />}
        </button>
        <p className="text-xs leading-5 text-[#858d81]">We&apos;ll use your details to follow up about the courses.</p>
      </div>
      {feedback && (
        <p role="status" aria-live="polite" className={`mt-5 border-t pt-4 text-sm ${feedback.type === 'success' ? 'border-[#9bb27a] text-[#435b35]' : 'border-[#d8967d] text-[#9a4c35]'}`}>
          {feedback.message}
          {feedback.type === 'success' ? <> For more details, <a href="/contact" className="font-semibold underline">contact our team</a>.</> : null}
        </p>
      )}
    </form>
  );
}
