import Link from 'next/link';
import { ArrowRight, Check, X } from 'lucide-react';
import { TRIAL_DAYS, TRIAL_URL } from '@/lib/site';

const OLD_WAY = [
  'Checking morning WhatsApp selfies & Excel sheets',
  'Buddy punching or missed logs at remote sites',
  'Month-end rush fixing PF, ESIC, PT & TDS by hand',
  'Chasing HR on WhatsApp for payslips & leave balance',
];

const GREENHR_WAY = [
  'Face + geo-fenced check-in from employee phone',
  'Leave credits & shift rosters update automatically',
  'Provisional payroll ready daily, finalise in 1 click',
  'Employee self-service app for payslips, leave & docs',
];

/** Manual HR vs GreenHR, then the next step (demo or trial). Server component: no JavaScript sent. */
export function BeforeAfterEstimator() {
  return (
    <section className="cv-auto bg-white py-20">
      <div className="wrap">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Why teams switch to GreenHR</p>
          <h2 className="h2 mt-2">Replace WhatsApp &amp; Excel HR with one live system</h2>
          <p className="mt-3 text-ink-soft">
            What changes when attendance, leave and statutory payroll run on one connected flow.
          </p>
        </div>

        {/* Old way vs GreenHR */}
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <div className="rounded-3xl border border-line bg-canvas p-6 sm:p-7">
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-700 ring-1 ring-red-200/70">Manual HR</span>
              <span className="text-xs font-medium text-ink-soft">Spreadsheets &amp; follow-ups</span>
            </div>
            <h3 className="mt-4 text-lg font-bold text-ink">Where HR hours leak every month</h3>
            <ul className="mt-4 space-y-3">
              {OLD_WAY.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-ink-soft">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-red-100 text-red-600">
                    <X className="h-3.5 w-3.5" aria-hidden />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-brand/30 bg-linear-to-br from-brand-soft/65 via-white to-white p-6 shadow-lg shadow-brand/5 sm:p-7">
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full bg-brand px-3 py-1 text-xs font-semibold text-white">With GreenHR</span>
              <span className="text-xs font-semibold text-brand-dark">Automated end-to-end</span>
            </div>
            <h3 className="mt-4 text-lg font-bold text-ink">What runs on its own</h3>
            <ul className="mt-4 space-y-3">
              {GREENHR_WAY.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-ink">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand text-white">
                    <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden />
                  </span>
                  <span className="font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Next step */}
        <div className="mt-6 flex flex-col gap-4 rounded-3xl border border-brand/20 bg-linear-to-br from-[#eef8f7] via-white to-[#f8fafc] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <p className="text-lg font-bold text-ink sm:text-xl">See it with your own team and your own rules</p>
            <p className="mt-1 text-sm text-ink-soft">Every module included: face attendance, geo-fencing, payroll, leave, KPIs and the employee app.</p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Link href="/contact" className="btn-primary px-5 py-3" data-track="demo_click">Book a free demo</Link>
            <a href={TRIAL_URL} target="_blank" rel="noopener" className="btn-outline px-5 py-3" data-track="trial_click">Try free for {TRIAL_DAYS} days<ArrowRight className="ml-1.5 h-4 w-4" aria-hidden /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
