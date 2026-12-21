import Link from 'next/link';
import { ArrowRight, Check, ExternalLink, X } from 'lucide-react';
import { RULES } from '@/lib/calc';

// Extra sections for /features/payroll-software: the statutory working, a monthly checklist, Excel vs GreenHR and
// links to every payroll calculator. Server-rendered, no JavaScript. Rates come from RULES, the same values the
// calculators use, so the page and the tools never disagree. Capabilities are only those confirmed by the GreenHR team.

const pct = (rate: number) => `${+(rate * 100).toFixed(2)}%`;
const inr = (amount: number) => `₹${amount.toLocaleString('en-IN')}`;

const STATUTORY = [
  {
    name: 'Provident Fund (PF)',
    rule: `${pct(RULES.pfRate)} of PF wages from the employee and the same from the employer; ${pct(RULES.epsRate)} of the employer share goes to the pension scheme (EPS).`,
    greenhr: 'Worked out on every run, with the labour-code rule that wages cannot fall below half of total pay.',
    tool: { href: '/pf-calculator', label: 'PF calculator' },
  },
  {
    name: 'ESIC',
    rule: `${pct(RULES.esiEmployeeRate)} from the employee and ${pct(RULES.esiEmployerRate)} from the employer, for gross pay up to ${inr(RULES.esiCeiling)} a month.`,
    greenhr: 'Eligibility is checked each month, so an employee who crosses the limit is handled correctly.',
    tool: { href: '/esi-calculator', label: 'ESI calculator' },
  },
  {
    name: 'Professional tax (PT)',
    rule: 'Set by each state, on monthly salary slabs. Some states collect a different amount in one month of the year.',
    greenhr: 'Deducted on the slabs of the state where each employee works, special months included.',
    tool: { href: '/professional-tax', label: 'PT by state' },
  },
  {
    name: 'TDS on salary',
    rule: 'The year’s income tax, estimated by the employer and deducted month by month. The new regime is the default; employees may choose the old one.',
    greenhr: 'Uses each employee’s regime and declarations, and shows the TDS on the payslip.',
    tool: { href: '/income-tax-calculator', label: 'Income tax calculator' },
  },
  {
    name: 'Gratuity',
    rule: `Due after ${RULES.gratuityYearsPermanent} years of service, or ${RULES.gratuityYearsFixedTerm} year for fixed-term staff under the Code on Social Security.`,
    greenhr: 'Included in full and final settlement, fixed-term rule included.',
    tool: { href: '/gratuity-calculator', label: 'Gratuity calculator' },
  },
];

const CHECKLIST: { task: string; how: string }[] = [
  { task: 'Close attendance, leave and overtime for the month', how: 'Flows in from GreenHR attendance and leave' },
  { task: 'Add arrears, bonuses, reimbursements and recoveries', how: 'You enter them once, payroll applies them' },
  { task: 'Check the month against the last one', how: 'Provisional payroll shows every employee before it is final' },
  { task: 'Work out PF, ESIC, PT and TDS', how: 'Calculated on the run, for every eligible employee' },
  { task: 'Finalise salaries and payslips', how: 'One click once the provisional payroll looks right' },
  { task: 'Share payslips with employees', how: 'Each employee downloads them on the app' },
  { task: 'Keep statutory registers ready', how: 'Form A, B, C and D generated from live data' },
];

const VERSUS: [string, string, string][] = [
  ['Attendance into payroll', 'Copied in from another sheet', 'Flows in on its own'],
  ['PF, ESIC, PT and TDS', 'Formulas you build and maintain', 'Worked out on every run'],
  ['Checking before payday', 'Comparing sheets by eye', 'Provisional payroll for the whole month'],
  ['Employees in more than one state', 'A PT sheet per state', 'PT follows each employee’s state'],
  ['Payslips', 'Made and sent one by one', 'On every employee’s app'],
  ['Registers for an inspection', 'Rebuilt when someone asks', 'Generated from live data'],
];

const FIT = [
  { title: 'Small businesses moving off Excel', text: 'Attendance, payroll and payslips in one place, without a payroll specialist.', href: '/hrms-for/startups-smes' },
  { title: 'Factories and plants', text: 'Shifts and overtime reach payroll without anyone re-typing them.', href: '/hrms-for/manufacturing' },
  { title: 'Security and facility services', text: 'Site-wise attendance proof for a large headcount, with PF and ESI worked out.', href: '/hrms-for/security-facility-services' },
  { title: 'Companies in more than one state', text: 'Professional tax and holidays follow the state each employee works in.', href: '/professional-tax' },
];

const TOOLS = [
  { href: '/salary-calculator', label: 'Salary calculator', text: 'CTC to monthly in-hand pay.' },
  { href: '/pf-calculator', label: 'PF calculator', text: 'Employee and employer PF and EPS.' },
  { href: '/esi-calculator', label: 'ESI calculator', text: 'ESIC contribution and eligibility.' },
  { href: '/professional-tax', label: 'Professional tax by state', text: 'Slabs and a PT calculator for every state.' },
  { href: '/income-tax-calculator', label: 'Income tax calculator', text: 'Old vs new regime and monthly TDS.' },
  { href: '/hra-calculator', label: 'HRA calculator', text: 'Exempt HRA under the current rules.' },
  { href: '/gratuity-calculator', label: 'Gratuity calculator', text: 'Amount and eligibility.' },
  { href: '/leave-encashment-calculator', label: 'Leave encashment calculator', text: 'Amount and the tax-free limit.' },
  { href: '/salary-slip-generator', label: 'Salary slip generator', text: 'A printable payslip in minutes.' },
];

const SOURCES = [
  { label: 'EPFO: Employees’ Provident Fund Organisation', href: 'https://www.epfo.gov.in/site_en/' },
  { label: 'ESIC: Employees’ State Insurance Corporation', href: 'https://esic.gov.in/' },
  { label: 'Income Tax Department: tax slabs for salaried individuals', href: 'https://www.incometax.gov.in/iec/foportal/help/individual/return-applicable-1' },
  { label: 'Ministry of Labour & Employment: compliance handbook for employers under the labour codes', href: 'https://www.labour.gov.in/static/uploads/2026/02/83978455025732b99b0165def80ab171.pdf' },
];

export function PayrollDeepDive() {
  return (
    <>
      {/* Statutory deductions */}
      <section className="cv-auto py-20">
        <div className="wrap">
          <div className="max-w-2xl">
            <p className="eyebrow">Built for Indian payroll</p>
            <h2 className="h2 mt-2">Statutory deductions GreenHR payroll works out</h2>
            <p className="mt-3 text-ink-soft">The rules below are what make payroll in India different from a plain salary sheet. GreenHR applies them on every run, and the calculators let you check any figure yourself.</p>
          </div>
          <div className="mt-10 overflow-x-auto rounded-2xl border border-line">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="bg-canvas text-xs tracking-wider text-ink-soft uppercase">
                <tr><th scope="col" className="px-5 py-3 font-semibold">Deduction</th><th scope="col" className="px-5 py-3 font-semibold">The rule</th><th scope="col" className="px-5 py-3 font-semibold">In GreenHR</th><th scope="col" className="px-5 py-3 font-semibold"><span className="sr-only">Check it</span></th></tr>
              </thead>
              <tbody className="divide-y divide-line">
                {STATUTORY.map((row) => (
                  <tr key={row.name} className="align-top">
                    <th scope="row" className="px-5 py-4 font-semibold text-ink">{row.name}</th>
                    <td className="px-5 py-4 text-ink-soft">{row.rule}</td>
                    <td className="px-5 py-4 text-ink">{row.greenhr}</td>
                    <td className="px-5 py-4 whitespace-nowrap"><Link href={row.tool.href} className="font-semibold text-brand hover:underline">{row.tool.label} →</Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-ink-soft">Rates as checked on {new Date(RULES.checkedOn).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}. Confirm with the authority before running payroll.</p>
        </div>
      </section>

      {/* Monthly checklist */}
      <section className="cv-auto bg-canvas py-20">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <p className="eyebrow">Monthly payroll checklist</p>
            <h2 className="h2 mt-2">What an Indian employer has to do every month</h2>
            <p className="mt-3 text-ink-soft">Whether you use software or a spreadsheet, these are the steps of a payroll month. Next to each one is how it happens in GreenHR.</p>
            <p className="mt-6 text-sm text-ink-soft">New to the terms? The <Link href="/hr-glossary" className="font-semibold text-brand hover:underline">HR glossary</Link> explains CTC, LOP, UAN and more in plain words.</p>
          </div>
          <ol className="space-y-3">
            {CHECKLIST.map((item) => (
              <li key={item.task} className="flex gap-4 rounded-2xl border border-line bg-white p-4">
                <Check className="mt-0.5 h-6 w-6 shrink-0 rounded-full bg-brand-soft p-1 text-brand" aria-hidden />
                <div><p className="font-semibold text-ink">{item.task}</p><p className="mt-0.5 text-sm text-ink-soft">{item.how}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Excel vs GreenHR */}
      <section className="cv-auto py-20">
        <div className="wrap">
          <div className="max-w-2xl">
            <p className="eyebrow">Excel vs payroll software</p>
            <h2 className="h2 mt-2">Still running payroll in Excel?</h2>
            <p className="mt-3 text-ink-soft">A spreadsheet works until a rule changes, someone joins mid-month or a branch opens in another state. This is where the time goes.</p>
          </div>
          <div className="mt-10 overflow-x-auto rounded-2xl border border-line">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-canvas text-xs tracking-wider text-ink-soft uppercase">
                <tr><th scope="col" className="px-5 py-3 font-semibold">Task</th><th scope="col" className="px-5 py-3 font-semibold">Payroll in Excel</th><th scope="col" className="px-5 py-3 font-semibold text-brand-dark">GreenHR payroll</th></tr>
              </thead>
              <tbody className="divide-y divide-line">
                {VERSUS.map(([task, excel, greenhr]) => (
                  <tr key={task}>
                    <th scope="row" className="px-5 py-4 font-semibold text-ink">{task}</th>
                    <td className="px-5 py-4 text-ink-soft"><span className="inline-flex items-start gap-2"><X className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" aria-hidden />{excel}</span></td>
                    <td className="px-5 py-4 text-ink"><span className="inline-flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden />{greenhr}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Who it fits */}
      <section className="cv-auto bg-canvas py-20">
        <div className="wrap">
          <h2 className="h2 max-w-2xl">Payroll software for your kind of business</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FIT.map((item) => (
              <Link key={item.title} href={item.href} className="group flex flex-col rounded-2xl border border-line bg-white p-5 transition hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-lg hover:shadow-navy/5">
                <h3 className="font-semibold text-ink group-hover:text-brand">{item.title}</h3>
                <p className="mt-2 text-sm text-ink-soft">{item.text}</p>
                <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-brand">Learn more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Calculators */}
      <section className="cv-auto py-20">
        <div className="wrap">
          <div className="max-w-2xl">
            <p className="eyebrow">Free payroll calculators</p>
            <h2 className="h2 mt-2">Check any payroll figure for free</h2>
            <p className="mt-3 text-ink-soft">The same rules GreenHR payroll runs on, as free tools. No sign-up.</p>
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {TOOLS.map((tool) => (
              <Link key={tool.href} href={tool.href} className="group rounded-2xl border border-line bg-white p-4 transition hover:border-brand/40 hover:shadow-md">
                <p className="flex items-center justify-between gap-3 font-semibold text-ink group-hover:text-brand">{tool.label}<span className="text-brand" aria-hidden>→</span></p>
                <p className="mt-1 text-sm text-ink-soft">{tool.text}</p>
              </Link>
            ))}
          </div>
          <div className="mt-10">
            <h3 className="text-sm font-semibold text-ink">Sources</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {SOURCES.map((source) => (
                <li key={source.href}><a href={source.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-brand hover:underline">{source.label}<ExternalLink className="h-3.5 w-3.5" aria-hidden /></a></li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
