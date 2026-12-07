'use client';

import { CircleCheck } from 'lucide-react';
import { useState } from 'react';
import { firstTouch, track } from './Analytics';

const BANDS = ['1-50', '51-200', '201-500', '501-1000', '1000+'];

const LABELS = {
  en: { name: 'Your name', phone: 'Mobile number', company: 'Company name', email: 'Work email (optional)', employees: 'Employees', interest: 'Interested in',
    message: 'Anything specific? (optional)', submit: 'Get my free demo', sending: 'Sending…', note: 'The GreenHR team will call you back. No spam.',
    doneTitle: 'Thank you! Request received.', doneText: 'The GreenHR team will call you shortly to fix a demo time.', fail: 'Could not send right now. Please call or email us.' },
  hi: { name: 'आपका नाम', phone: 'मोबाइल नंबर', company: 'कंपनी का नाम', email: 'ईमेल (वैकल्पिक)', employees: 'कर्मचारी', interest: 'किसमें रुचि है',
    message: 'कुछ ख़ास? (वैकल्पिक)', submit: 'फ्री डेमो बुक करें', sending: 'भेज रहे हैं…', note: 'GreenHR टीम आपको वापस कॉल करेगी। कोई स्पैम नहीं।',
    doneTitle: 'धन्यवाद! आपका अनुरोध मिल गया।', doneText: 'GreenHR टीम जल्द ही डेमो का समय तय करने के लिए कॉल करेगी।', fail: 'अभी भेजा नहीं जा सका। कृपया कॉल या ईमेल करें।' },
};

const input = 'mt-1 w-full rounded-lg border border-line bg-white px-3 py-2.5 text-sm text-ink outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/10';

export function LeadForm({ interests, defaultInterest = 'Complete HRMS', lang = 'en' }: { interests: string[]; defaultInterest?: string; lang?: 'en' | 'hi' }) {
  const t = LABELS[lang];
  const [state, setState] = useState<{ status: 'idle' | 'sending' | 'done' | 'error'; message?: string; field?: string }>({ status: 'idle' });

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState({ status: 'sending' });
    const data = Object.fromEntries(new FormData(event.currentTarget));
    try {
      const response = await fetch('/api/leads', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...firstTouch(), ...data, sourcePage: location.pathname, language: lang }),
      });
      const result = await response.json();
      if (result.ok) {
        track('generate_lead', { form: 'inquiry', interest: data.interest, employees: data.employees });
        setState({ status: 'done' });
      } else setState({ status: 'error', message: result.error ?? t.fail, field: result.field });
    } catch {
      setState({ status: 'error', message: t.fail });
    }
  }

  if (state.status === 'done') {
    return (
      <div role="status" className="rounded-2xl border border-brand/30 bg-white p-8 text-center shadow-xl shadow-brand/5">
        <CircleCheck className="mx-auto h-12 w-12 text-brand" aria-hidden />
        <p className="mt-4 text-lg font-semibold text-ink">{t.doneTitle}</p>
        <p className="mt-1 text-sm text-ink-soft">{t.doneText}</p>
      </div>
    );
  }

  const bad = (field: string) => (state.field === field ? ' border-red-400' : '');
  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4 rounded-2xl border border-line bg-white p-6 shadow-xl shadow-navy/5">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-xs font-medium text-ink">{t.name} *<input name="name" required autoComplete="name" className={input + bad('name')} /></label>
        <label className="block text-xs font-medium text-ink">{t.phone} *<input name="phone" type="tel" required inputMode="tel" autoComplete="tel" placeholder="98XXXXXXXX" className={input + bad('phone')} /></label>
        <label className="block text-xs font-medium text-ink">{t.company} *<input name="company" required autoComplete="organization" className={input + bad('company')} /></label>
        <label className="block text-xs font-medium text-ink">{t.email}<input name="email" type="email" autoComplete="email" className={input + bad('email')} /></label>
        <label className="block text-xs font-medium text-ink">{t.employees}
          <select name="employees" defaultValue="51-200" className={input}>{BANDS.map((band) => <option key={band}>{band}</option>)}</select>
        </label>
        <label className="block text-xs font-medium text-ink">{t.interest}
          <select name="interest" defaultValue={defaultInterest} className={input}>{interests.map((item) => <option key={item}>{item}</option>)}</select>
        </label>
      </div>
      <label className="block text-xs font-medium text-ink">{t.message}<textarea name="message" rows={2} className={input} /></label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      {state.status === 'error' && <p role="alert" className="text-sm text-red-600">{state.message}</p>}
      <button type="submit" disabled={state.status === 'sending'} className="btn-primary w-full py-3 text-base disabled:opacity-70">{state.status === 'sending' ? t.sending : t.submit}</button>
      <p className="text-center text-[11px] text-ink-soft">{t.note}</p>
    </form>
  );
}
