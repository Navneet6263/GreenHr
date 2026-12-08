'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft, ArrowRight, Building2, CalendarCheck, CalendarPlus, Check, CircleCheck, Clock, Mail, Phone, UserRound,
} from 'lucide-react';
import { firstTouch, track } from '@/components/Analytics';
import { normalisePhone } from '@/lib/phone';
import { BRAND } from '@/lib/site';
import {
  CALL_LANGUAGES, EMAIL_RE, EMPLOYEE_BANDS, FIELD_ERRORS, FIELD_STEP, PAYROLL_TODAY, SLOTS, bookableDates, formatDateLong, slotLabel,
} from '@/lib/trialOptions';

type Lists = { industries: string[]; states: string[]; modules: string[] };
type Values = {
  company: string; industry: string; employees: string; city: string; state: string; website: string;
  name: string; designation: string; email: string; phone: string;
  modules: string[]; payrollToday: string; preferredDate: string; preferredSlot: string; callLanguage: 'en' | 'hi'; notes: string; consent: boolean;
};

const EMPTY: Values = {
  company: '', industry: '', employees: '', city: '', state: '', website: '',
  name: '', designation: '', email: '', phone: '',
  modules: [], payrollToday: '', preferredDate: '', preferredSlot: '', callLanguage: 'en', notes: '', consent: false,
};

const STEPS = [
  { title: 'Company', icon: Building2 },
  { title: 'Your details', icon: UserRound },
  { title: 'Setup call', icon: CalendarCheck },
];

/** Client-side check of one step. Mirrors validateTrial() on the server, which is the real gate. */
function stepErrors(step: number, v: Values, lists: Lists, dates: string[]): Record<string, string> {
  const e: Record<string, string> = {};
  if (step === 0) {
    if (v.company.trim().length < 2) e.company = FIELD_ERRORS.company;
    if (!lists.industries.includes(v.industry)) e.industry = FIELD_ERRORS.industry;
    if (!v.employees) e.employees = FIELD_ERRORS.employees;
    if (v.city.trim().length < 2) e.city = FIELD_ERRORS.city;
    if (!lists.states.includes(v.state)) e.state = FIELD_ERRORS.state;
    if (v.website.trim() && !/^(https?:\/\/)?[^\s/]+\.[^\s/]{2,}/i.test(v.website.trim())) e.website = FIELD_ERRORS.website;
  }
  if (step === 1) {
    if (v.name.trim().length < 2) e.name = FIELD_ERRORS.name;
    if (!EMAIL_RE.test(v.email.trim())) e.email = FIELD_ERRORS.email;
    if (!normalisePhone(v.phone)) e.phone = FIELD_ERRORS.phone;
  }
  if (step === 2) {
    if (v.modules.length === 0) e.modules = FIELD_ERRORS.modules;
    if (!dates.includes(v.preferredDate)) e.preferredDate = FIELD_ERRORS.preferredDate;
    if (!v.preferredSlot) e.preferredSlot = FIELD_ERRORS.preferredSlot;
    if (!v.consent) e.consent = FIELD_ERRORS.consent;
  }
  return e;
}

/** .ics file so the visitor can save the requested call in Google Calendar / Outlook. Slot times are IST. */
function calendarFile(date: string, slot: string, company: string): string {
  const [from, to] = slot.split('-');
  const utc = (time: string) => {
    const instant = new Date(`${date}T${time}:00+05:30`);
    return instant.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  };
  return [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//GreenHR//Free trial//EN', 'BEGIN:VEVENT',
    `UID:${Date.now()}@greenhr.in`, `DTSTAMP:${utc('00:00')}`, `DTSTART:${utc(from)}`, `DTEND:${utc(to)}`,
    'SUMMARY:GreenHR free trial setup call (requested)',
    `DESCRIPTION:Requested slot for setting up the GreenHR trial for ${company.replace(/[,;\\]/g, ' ')}. The GreenHR team will confirm the time.`,
    'END:VEVENT', 'END:VCALENDAR',
  ].join('\r\n');
}

const input = 'mt-1.5 w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-ink outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/10';
const chip = (on: boolean) =>
  `rounded-xl border px-3 py-2 text-sm font-medium transition focus-visible:ring-4 focus-visible:ring-brand/20 ${on ? 'border-brand bg-brand text-white shadow-md shadow-brand/20' : 'border-line bg-white text-ink hover:border-brand/50'}`;

function Field({ label, error, optional, children }: { label: string; error?: string; optional?: boolean; children: React.ReactNode }) {
  return (
    <div className="block text-sm font-medium text-ink">
      <span>{label}{optional ? <span className="font-normal text-ink-soft"> (optional)</span> : <span className="text-accent"> *</span>}</span>
      {children}
      {error && <p className="mt-1 text-xs font-normal text-red-600">{error}</p>}
    </div>
  );
}

export function TrialForm({ lists }: { lists: Lists }) {
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<{ state: 'idle' | 'sending' | 'error'; message?: string }>({ state: 'idle' });
  const [done, setDone] = useState<{ id: number } | null>(null);
  // Dates depend on today's date, and this page is pre-built, so they are worked out in the browser after load.
  const [dates, setDates] = useState<string[]>([]);
  useEffect(() => { setDates(bookableDates()); }, []);

  const set = <K extends keyof Values>(key: K, value: Values[K]) => {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => { const next = { ...current }; delete next[key]; return next; });
  };
  const toggleModule = (name: string) =>
    set('modules', values.modules.includes(name) ? values.modules.filter((item) => item !== name) : [...values.modules, name]);

  const border = (key: string) => (errors[key] ? 'border-red-400' : 'border-line');
  const progress = useMemo(() => ((step + (done ? 1 : 0)) / STEPS.length) * 100, [step, done]);

  function next() {
    const found = stepErrors(step, values, lists, dates);
    setErrors(found);
    if (Object.keys(found).length === 0) {
      track('trial_step', { step: step + 1 });
      setStep(step + 1);
    }
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (step < STEPS.length - 1) { next(); return; }
    const found = stepErrors(step, values, lists, dates);
    setErrors(found);
    if (Object.keys(found).length) return;
    setStatus({ state: 'sending' });
    const honeypot = (document.getElementById('trial-website2') as HTMLInputElement | null)?.value ?? '';
    try {
      const response = await fetch('/api/trial', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...firstTouch(), ...values, website2: honeypot, sourcePage: location.pathname }),
      });
      const result = await response.json();
      if (result.ok) {
        track('generate_lead', { form: 'free_trial', employees: values.employees, industry: values.industry });
        setDone({ id: result.id });
        setStatus({ state: 'idle' });
        return;
      }
      if (result.field && result.field in FIELD_STEP) {
        setStep(FIELD_STEP[result.field]);
        setErrors({ [result.field]: result.error });
      }
      setStatus({ state: 'error', message: result.error });
    } catch {
      setStatus({ state: 'error', message: 'Could not send right now. Please check your internet and try again.' });
    }
  }

  if (done) return <Success id={done.id} values={values} />;

  return (
    <form onSubmit={submit} noValidate className="overflow-hidden rounded-3xl border border-line bg-white shadow-2xl shadow-navy/10">
      {/* Stepper */}
      <div className="border-b border-line bg-canvas/60 px-5 pt-5 pb-4 sm:px-7">
        <ol className="flex items-center justify-between gap-2">
          {STEPS.map((item, index) => {
            const Icon = item.icon;
            const state = index < step ? 'done' : index === step ? 'now' : 'next';
            return (
              <li key={item.title} className="flex flex-1 items-center gap-2 last:flex-none" aria-current={state === 'now' ? 'step' : undefined}>
                <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-sm font-semibold transition ${state === 'next' ? 'bg-white text-ink-soft ring-1 ring-line' : 'bg-brand text-white'}`}>
                  {state === 'done' ? <Check className="h-4 w-4" aria-hidden /> : <Icon className="h-4 w-4" aria-hidden />}
                </span>
                <span className={`hidden text-sm font-medium sm:inline ${state === 'next' ? 'text-ink-soft' : 'text-ink'}`}>{item.title}</span>
                {index < STEPS.length - 1 && <span aria-hidden className={`mx-1 h-px flex-1 ${index < step ? 'bg-brand' : 'bg-line'}`} />}
              </li>
            );
          })}
        </ol>
        <div className="mt-4 h-1 overflow-hidden rounded-full bg-line" aria-hidden><div className="h-1 rounded-full bg-linear-to-r from-brand to-accent transition-all duration-500" style={{ width: `${Math.max(8, progress)}%` }} /></div>
        <p className="mt-2 text-xs text-ink-soft">Step {step + 1} of {STEPS.length} · takes about 2 minutes</p>
      </div>

      <div className="space-y-5 p-5 sm:p-7">
        {step === 0 && (
          <>
            <h2 className="text-lg font-semibold text-ink">Tell us about your company</h2>
            <Field label="Company name" error={errors.company}>
              <input value={values.company} onChange={(e) => set('company', e.target.value)} autoComplete="organization" className={`${input} ${border('company')}`} />
            </Field>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Industry" error={errors.industry}>
                <select value={values.industry} onChange={(e) => set('industry', e.target.value)} className={`${input} ${border('industry')}`}>
                  <option value="">Choose…</option>
                  {lists.industries.map((item) => <option key={item}>{item}</option>)}
                </select>
              </Field>
              <Field label="Website" optional error={errors.website}>
                <input value={values.website} onChange={(e) => set('website', e.target.value)} inputMode="url" placeholder="yourcompany.com" className={`${input} ${border('website')}`} />
              </Field>
            </div>
            <fieldset>
              <legend className="text-sm font-medium text-ink">Number of employees<span className="text-accent"> *</span></legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {EMPLOYEE_BANDS.map((band) => (
                  <button key={band} type="button" aria-pressed={values.employees === band} onClick={() => set('employees', band)} className={chip(values.employees === band)}>{band}</button>
                ))}
              </div>
              {errors.employees && <p className="mt-1 text-xs text-red-600">{errors.employees}</p>}
            </fieldset>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="City (head office)" error={errors.city}>
                <input value={values.city} onChange={(e) => set('city', e.target.value)} autoComplete="address-level2" className={`${input} ${border('city')}`} />
              </Field>
              <Field label="State" error={errors.state}>
                <select value={values.state} onChange={(e) => set('state', e.target.value)} className={`${input} ${border('state')}`}>
                  <option value="">Choose…</option>
                  {lists.states.map((item) => <option key={item}>{item}</option>)}
                </select>
              </Field>
            </div>
          </>
        )}

        {step === 1 && (
          <>
            <h2 className="text-lg font-semibold text-ink">Who should we set the trial up for?</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Full name" error={errors.name}>
                <input value={values.name} onChange={(e) => set('name', e.target.value)} autoComplete="name" className={`${input} ${border('name')}`} />
              </Field>
              <Field label="Designation" optional>
                <input value={values.designation} onChange={(e) => set('designation', e.target.value)} autoComplete="organization-title" placeholder="HR Manager, Founder…" className={`${input} border-line`} />
              </Field>
            </div>
            <Field label="Work email" error={errors.email}>
              <input type="email" value={values.email} onChange={(e) => set('email', e.target.value)} autoComplete="email" placeholder="you@company.com" className={`${input} ${border('email')}`} />
            </Field>
            <Field label="Mobile number" error={errors.phone}>
              <div className={`mt-1.5 flex overflow-hidden rounded-xl border bg-white transition focus-within:border-brand focus-within:ring-4 focus-within:ring-brand/10 ${border('phone')}`}>
                <span className="grid place-items-center border-r border-line bg-canvas px-3 text-sm text-ink-soft">+91</span>
                <input type="tel" inputMode="tel" value={values.phone} onChange={(e) => set('phone', e.target.value)} autoComplete="tel-national" placeholder="98XXXXXXXX" className="w-full px-3.5 py-2.5 text-sm text-ink outline-none" />
              </div>
            </Field>
            <p className="rounded-xl bg-brand-soft px-4 py-3 text-xs leading-relaxed text-brand-dark">We use these details only to set up your GreenHR trial and reach you about it.</p>
          </>
        )}

        {step === 2 && (
          <>
            <h2 className="text-lg font-semibold text-ink">What do you want to try, and when can we call?</h2>
            <fieldset>
              <div className="flex items-center justify-between gap-3">
                <legend className="text-sm font-medium text-ink">Modules to try<span className="text-accent"> *</span></legend>
                <button type="button" onClick={() => set('modules', values.modules.length === lists.modules.length ? [] : [...lists.modules])} className="text-xs font-semibold text-brand">
                  {values.modules.length === lists.modules.length ? 'Clear all' : 'Select all'}
                </button>
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {lists.modules.map((name) => {
                  const on = values.modules.includes(name);
                  return (
                    <button key={name} type="button" aria-pressed={on} onClick={() => toggleModule(name)} className={`${chip(on)} inline-flex items-center gap-1.5 py-1.5 text-xs`}>
                      {on && <Check className="h-3.5 w-3.5" aria-hidden />}{name}
                    </button>
                  );
                })}
              </div>
              {errors.modules && <p className="mt-1 text-xs text-red-600">{errors.modules}</p>}
            </fieldset>

            <Field label="How do you run payroll today?" optional>
              <select value={values.payrollToday} onChange={(e) => set('payrollToday', e.target.value)} className={`${input} border-line`}>
                <option value="">Choose…</option>
                {PAYROLL_TODAY.map((item) => <option key={item}>{item}</option>)}
              </select>
            </Field>

            <fieldset>
              <legend className="flex items-center gap-1.5 text-sm font-medium text-ink"><CalendarCheck className="h-4 w-4 text-brand" aria-hidden />Setup call date<span className="text-accent"> *</span></legend>
              <div className="-mx-1 mt-2 flex snap-x gap-2 overflow-x-auto px-1 pb-2">
                {dates.length === 0
                  ? Array.from({ length: 6 }, (_, index) => <span key={index} className="h-[70px] w-[62px] shrink-0 animate-pulse rounded-xl bg-canvas" />)
                  : dates.map((iso) => {
                    const date = new Date(`${iso}T00:00:00Z`);
                    const on = values.preferredDate === iso;
                    return (
                      <button key={iso} type="button" aria-pressed={on} aria-label={formatDateLong(iso)} onClick={() => set('preferredDate', iso)}
                        className={`w-[62px] shrink-0 snap-start rounded-xl border py-2 text-center transition ${on ? 'border-brand bg-brand text-white shadow-md shadow-brand/20' : 'border-line bg-white text-ink hover:border-brand/50'}`}>
                        <span className={`block text-[11px] font-medium uppercase ${on ? 'text-white/80' : 'text-ink-soft'}`}>{date.toLocaleDateString('en-IN', { weekday: 'short', timeZone: 'UTC' })}</span>
                        <span className="block text-lg leading-tight font-bold">{date.getUTCDate()}</span>
                        <span className={`block text-[11px] ${on ? 'text-white/80' : 'text-ink-soft'}`}>{date.toLocaleDateString('en-IN', { month: 'short', timeZone: 'UTC' })}</span>
                      </button>
                    );
                  })}
              </div>
              {errors.preferredDate && <p className="text-xs text-red-600">{errors.preferredDate}</p>}
            </fieldset>

            <fieldset>
              <legend className="flex items-center gap-1.5 text-sm font-medium text-ink"><Clock className="h-4 w-4 text-brand" aria-hidden />Time slot (IST)<span className="text-accent"> *</span></legend>
              <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {SLOTS.map((slot) => (
                  <button key={slot.value} type="button" aria-pressed={values.preferredSlot === slot.value} onClick={() => set('preferredSlot', slot.value)} className={`${chip(values.preferredSlot === slot.value)} text-xs`}>{slot.label}</button>
                ))}
              </div>
              {errors.preferredSlot && <p className="mt-1 text-xs text-red-600">{errors.preferredSlot}</p>}
            </fieldset>

            <fieldset>
              <legend className="text-sm font-medium text-ink">Call language</legend>
              <div className="mt-2 inline-flex rounded-xl border border-line bg-canvas p-1">
                {CALL_LANGUAGES.map((item) => (
                  <button key={item.value} type="button" aria-pressed={values.callLanguage === item.value} onClick={() => set('callLanguage', item.value)}
                    className={`rounded-lg px-4 py-1.5 text-sm font-medium transition ${values.callLanguage === item.value ? 'bg-white text-brand shadow-sm' : 'text-ink-soft'}`}>{item.label}</button>
                ))}
              </div>
            </fieldset>

            <Field label="Anything we should know?" optional>
              <textarea rows={2} value={values.notes} onChange={(e) => set('notes', e.target.value)} placeholder="Shifts, number of locations, current software…" className={`${input} border-line`} />
            </Field>

            <label className="flex items-start gap-3 text-sm text-ink-soft">
              <input type="checkbox" checked={values.consent} onChange={(e) => set('consent', e.target.checked)} className="mt-0.5 h-4 w-4 shrink-0 accent-brand" />
              <span>I agree that the GreenHR team can call, WhatsApp or email me about this trial.<span className="text-accent"> *</span>
                {errors.consent && <span className="mt-1 block text-xs text-red-600">{errors.consent}</span>}
              </span>
            </label>
          </>
        )}

        {/* Bots fill this; people never see it. */}
        <input id="trial-website2" name="website2" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
        {status.state === 'error' && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{status.message}</p>}

        <div className="flex items-center justify-between gap-3 border-t border-line pt-5">
          {step > 0
            ? <button type="button" onClick={() => { setErrors({}); setStep(step - 1); }} className="btn-ghost text-ink-soft"><ArrowLeft className="mr-1.5 h-4 w-4" aria-hidden />Back</button>
            : <span />}
          {step < STEPS.length - 1
            ? <button type="submit" className="btn-primary px-6 py-3">Continue<ArrowRight className="ml-1.5 h-4 w-4" aria-hidden /></button>
            : <button type="submit" disabled={status.state === 'sending'} className="btn-primary px-6 py-3 disabled:opacity-60" data-track="trial_submit">{status.state === 'sending' ? 'Sending…' : 'Start my 7-day trial'}</button>}
        </div>
      </div>
    </form>
  );
}

function Success({ id, values }: { id: number; values: Values }) {
  const reference = `GHR-T${String(id).padStart(5, '0')}`;
  const ics = `data:text/calendar;charset=utf-8,${encodeURIComponent(calendarFile(values.preferredDate, values.preferredSlot, values.company))}`;
  return (
    <div role="status" className="overflow-hidden rounded-3xl border border-brand/30 bg-white shadow-2xl shadow-brand/10">
      <div className="bg-linear-to-br from-brand to-brand-dark px-7 py-8 text-white">
        <CircleCheck className="h-12 w-12" aria-hidden />
        <p className="mt-4 text-2xl font-bold">Trial request received</p>
        <p className="mt-1 text-white/80">Thank you, {values.name.split(' ')[0]}. {id > 0 && <>Your reference is <strong className="text-white">{reference}</strong>.</>}</p>
      </div>
      <div className="space-y-5 p-7">
        <div className="rounded-2xl border border-line bg-canvas p-5">
          <p className="text-xs font-semibold tracking-wider text-ink-soft uppercase">Your requested setup call</p>
          <p className="mt-2 flex items-center gap-2 font-semibold text-ink"><CalendarCheck className="h-4 w-4 text-brand" aria-hidden />{formatDateLong(values.preferredDate)}</p>
          <p className="mt-1 flex items-center gap-2 text-ink"><Clock className="h-4 w-4 text-brand" aria-hidden />{slotLabel(values.preferredSlot)} IST · {values.callLanguage === 'hi' ? 'Hindi' : 'English'}</p>
          <a href={ics} download="greenhr-trial-setup.ics" className="btn-outline mt-4 py-2"><CalendarPlus className="mr-1.5 h-4 w-4" aria-hidden />Add to calendar</a>
        </div>
        <ol className="space-y-3 text-sm text-ink">
          <li className="flex gap-3"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-soft text-xs font-bold text-brand">1</span>The GreenHR team confirms your slot by call or WhatsApp on +91 {values.phone.replace(/\D/g, '').slice(-10)}.</li>
          <li className="flex gap-3"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-soft text-xs font-bold text-brand">2</span>On the call, the team helps you set up {values.company} with your own leave rules, shifts and salary structure.</li>
          <li className="flex gap-3"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-soft text-xs font-bold text-brand">3</span>Your 7-day trial starts and you try {values.modules.length === 1 ? values.modules[0] : `the ${values.modules.length} modules you picked`} with your own team.</li>
        </ol>
        <div className="flex flex-wrap gap-2 border-t border-line pt-5 text-sm">
          <a href={BRAND.phoneHref} className="btn-ghost" data-track="call_click"><Phone className="mr-1.5 h-4 w-4" aria-hidden />Call {BRAND.phone}</a>
          <a href={`mailto:${BRAND.email}`} className="btn-ghost"><Mail className="mr-1.5 h-4 w-4" aria-hidden />{BRAND.email}</a>
        </div>
      </div>
    </div>
  );
}
