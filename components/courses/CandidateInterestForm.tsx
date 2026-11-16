'use client';

import type { FormEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { createContactMailto } from '@/lib/contact-email';

export function CandidateInterestForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const body = [
      `Name: ${formData.get('name')}`,
      `Email: ${formData.get('email')}`,
      `Phone: ${formData.get('phone')}`,
      `Current status: ${formData.get('educationStatus')}`,
      `Education / qualification: ${formData.get('qualification')}`,
      '',
      'I am interested in learning more about the courses.',
    ].join('\n');

    window.location.href = createContactMailto('Course candidate interest', body);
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
        <button type="submit" className="inline-flex items-center gap-2 rounded-md bg-[#20251f] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#394136]">
          Open email to send your interest <ArrowRight size={16} />
        </button>
        <p className="text-xs leading-5 text-[#858d81]">Your email app will open with your details ready to send.</p>
      </div>
    </form>
  );
}
