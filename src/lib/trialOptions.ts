// Free-trial request: choices and validation. No database code here, so the browser form can import it too.
import { EMPLOYEE_BANDS, normalisePhone } from './phone.ts';

export { EMPLOYEE_BANDS };

/** Setup-call slots, India time. Value is stored; label is shown. */
export const SLOTS = [
  { value: '10:00-11:00', label: '10–11 AM' },
  { value: '11:00-12:00', label: '11 AM–12 PM' },
  { value: '12:00-13:00', label: '12–1 PM' },
  { value: '14:00-15:00', label: '2–3 PM' },
  { value: '15:00-16:00', label: '3–4 PM' },
  { value: '16:00-17:00', label: '4–5 PM' },
  { value: '17:00-18:00', label: '5–6 PM' },
] as const;

export const PAYROLL_TODAY = ['Excel / manual', 'Another HR or payroll software', 'Accounting software (e.g. Tally)', 'Outsourced to a CA or vendor', 'Not running payroll yet'] as const;
export const CALL_LANGUAGES = [{ value: 'en', label: 'English' }, { value: 'hi', label: 'हिंदी' }] as const;

/** Setup calls can be booked from tomorrow up to this many days ahead, Monday to Saturday. */
export const BOOKING_DAYS = 21;

const IST_OFFSET_MS = 330 * 60_000;
const toIso = (date: Date) => date.toISOString().slice(0, 10);

/** Today's date in India as YYYY-MM-DD. */
export const istToday = (now = Date.now()) => toIso(new Date(now + IST_OFFSET_MS));

export function addDays(iso: string, days: number): string {
  const date = new Date(`${iso}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return toIso(date);
}

export const isSunday = (iso: string) => new Date(`${iso}T00:00:00Z`).getUTCDay() === 0;

/** The dates a visitor can pick, in order (Sundays left out). */
export function bookableDates(now = Date.now()): string[] {
  const today = istToday(now);
  const dates: string[] = [];
  for (let day = 1; day <= BOOKING_DAYS; day += 1) {
    const iso = addDays(today, day);
    if (!isSunday(iso)) dates.push(iso);
  }
  return dates;
}

export const slotLabel = (value: string) => SLOTS.find((slot) => slot.value === value)?.label ?? value;

export function formatDateLong(iso: string): string {
  return new Intl.DateTimeFormat('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${iso}T00:00:00Z`));
}

export type TrialRequest = {
  company: string; industry: string; employees: string; city: string; state: string; website: string | null;
  name: string; designation: string | null; email: string; phone: string;
  modules: string[]; payrollToday: string | null; preferredDate: string; preferredSlot: string; callLanguage: 'en' | 'hi'; notes: string | null;
  sourcePage: string | null; landingPage: string | null; referrer: string | null;
  utmSource: string | null; utmMedium: string | null; utmCampaign: string | null; utmTerm: string | null; utmContent: string | null;
};

/** Which form step each field is on, so the form can jump back to the right step on a server error. */
export const FIELD_STEP: Record<string, number> = {
  company: 0, industry: 0, employees: 0, city: 0, state: 0, website: 0,
  name: 1, designation: 1, email: 1, phone: 1,
  modules: 2, payrollToday: 2, preferredDate: 2, preferredSlot: 2, consent: 2,
};

export const FIELD_ERRORS: Record<string, string> = {
  company: 'Please enter your company name.',
  industry: 'Please choose your industry.',
  employees: 'Please choose how many employees you have.',
  city: 'Please enter your city.',
  state: 'Please choose your state.',
  website: 'Please enter a valid website, or leave it empty.',
  name: 'Please enter your full name.',
  email: 'Please enter a valid email address.',
  phone: 'Please enter a valid 10-digit mobile number.',
  modules: 'Pick at least one module you want to try.',
  preferredDate: 'Please pick a date for your setup call.',
  preferredSlot: 'Please pick a time slot.',
  consent: 'Please agree so our team can contact you.',
};

const text = (value: unknown, max: number) => (typeof value === 'string' ? value.replace(/\s+/g, ' ').trim().slice(0, max) : '');
const optional = (value: unknown, max: number) => text(value, max) || null;

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateTrial(
  body: Record<string, unknown>,
  lists: { industries: string[]; states: string[]; modules: string[] },
  now = Date.now(),
): { trial: TrialRequest } | { error: string } {
  const company = text(body.company, 150);
  const industry = text(body.industry, 100);
  const employees = text(body.employees, 20);
  const city = text(body.city, 100);
  const state = text(body.state, 100);
  let website = optional(body.website, 200);
  const name = text(body.name, 100);
  const email = text(body.email, 150).toLowerCase();
  const phone = normalisePhone(text(body.phone, 20));
  const modules = (Array.isArray(body.modules) ? body.modules : []).filter((item): item is string => typeof item === 'string' && lists.modules.includes(item));
  const preferredDate = text(body.preferredDate, 10);
  const preferredSlot = text(body.preferredSlot, 20);

  if (company.length < 2) return { error: 'company' };
  if (!lists.industries.includes(industry)) return { error: 'industry' };
  if (!(EMPLOYEE_BANDS as readonly string[]).includes(employees)) return { error: 'employees' };
  if (city.length < 2) return { error: 'city' };
  if (!lists.states.includes(state)) return { error: 'state' };
  if (website) {
    if (!/^https?:\/\//i.test(website)) website = `https://${website}`;
    try { if (!new URL(website).hostname.includes('.')) return { error: 'website' }; } catch { return { error: 'website' }; }
  }
  if (name.length < 2) return { error: 'name' };
  if (!EMAIL_RE.test(email)) return { error: 'email' };
  if (!phone) return { error: 'phone' };
  if (modules.length === 0) return { error: 'modules' };
  if (!bookableDates(now).includes(preferredDate)) return { error: 'preferredDate' };
  if (!SLOTS.some((slot) => slot.value === preferredSlot)) return { error: 'preferredSlot' };
  if (body.consent !== true) return { error: 'consent' };

  const payrollToday = text(body.payrollToday, 50);
  return {
    trial: {
      company, industry, employees, city, state, website, name, designation: optional(body.designation, 100), email, phone,
      modules, payrollToday: (PAYROLL_TODAY as readonly string[]).includes(payrollToday) ? payrollToday : null,
      preferredDate, preferredSlot, callLanguage: body.callLanguage === 'hi' ? 'hi' : 'en', notes: optional(body.notes, 1000),
      sourcePage: optional(body.sourcePage, 300), landingPage: optional(body.landingPage, 300), referrer: optional(body.referrer, 300),
      utmSource: optional(body.utmSource, 100), utmMedium: optional(body.utmMedium, 100), utmCampaign: optional(body.utmCampaign, 150),
      utmTerm: optional(body.utmTerm, 150), utmContent: optional(body.utmContent, 150),
    },
  };
}
