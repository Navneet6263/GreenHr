// Indian payroll maths for the free tools. Pure functions, no imports, so `node src/lib/calc.test.ts` can test them directly.
// Every rate lives in RULES. When a law or budget changes, update RULES and RULES.checkedOn, nothing else.

export const RULES = {
  checkedOn: '2026-12-01',
  financialYear: '2026-27',
  // New tax regime, FY 2026-27 (unchanged in Budget 2026).
  standardDeduction: 75_000,
  slabs: [[400_000, 0], [800_000, 0.05], [1_200_000, 0.1], [1_600_000, 0.15], [2_000_000, 0.2], [2_400_000, 0.25], [Infinity, 0.3]] as [number, number][],
  rebateLimit: 1_200_000,
  cess: 0.04,
  surcharge: [[5_000_000, 0.1], [10_000_000, 0.15], [20_000_000, 0.25]] as [number, number][],
  // EPF: wage ceiling reported as ₹25,000 from 17-Sep-2026 (S.O. 5109(E)). Confirm against the EPFO circular.
  pfRate: 0.12,
  epsRate: 0.0833,
  pfWageCeiling: 25_000,
  // Code on Social Security: "wages" can't be under 50% of total pay; excess allowances are added back.
  wageFloorShare: 0.5,
  // ESI (ESIC): ceiling re-notified under the Code on Social Security by S.O. 6339(E), 20-Nov-2026; rates per SS (Central) Rules 2026 r.19.
  esiCeiling: 21_000,
  esiCeilingDisabled: 25_000,
  esiEmployeeRate: 0.0075,
  esiEmployerRate: 0.0325,
  esiExemptDailyWage: 176,
  // Gratuity
  gratuityCap: 2_000_000,
  gratuityYearsPermanent: 5,
  gratuityYearsFixedTerm: 1,
};

const round = (value: number) => Math.round(value);

/** Income tax (new regime) on taxable income, with the 87A rebate, surcharge and cess, including marginal relief. */
export function incomeTax(taxable: number): number {
  if (taxable <= 0) return 0;
  const slabTax = (income: number) => {
    let tax = 0, lower = 0;
    for (const [upper, rate] of RULES.slabs) {
      if (income > lower) tax += (Math.min(income, upper) - lower) * rate;
      lower = upper;
    }
    return tax;
  };
  let tax = slabTax(taxable);
  // 87A: nil tax up to the limit; just above it, tax can't exceed the income above the limit (marginal relief).
  if (taxable <= RULES.rebateLimit) tax = 0;
  else tax = Math.min(tax, taxable - RULES.rebateLimit);
  // Surcharge with marginal relief at each threshold.
  for (let i = RULES.surcharge.length - 1; i >= 0; i--) {
    const [threshold, rate] = RULES.surcharge[i];
    if (taxable > threshold) {
      const lowerRate = i > 0 ? RULES.surcharge[i - 1][1] : 0;
      const atThreshold = slabTax(threshold) * (1 + lowerRate);
      tax = Math.min(tax * (1 + rate), atThreshold + (taxable - threshold));
      break;
    }
  }
  return round(tax * (1 + RULES.cess));
}

/** PF for one month. `wage` = basic + DA (after the 50% rule). EPS is always on the capped wage. */
export function pfSplit(wage: number, capped: boolean) {
  const pfWage = capped ? Math.min(wage, RULES.pfWageCeiling) : wage;
  const employee = round(pfWage * RULES.pfRate);
  const eps = round(Math.min(wage, RULES.pfWageCeiling) * RULES.epsRate);
  const employerTotal = round(pfWage * RULES.pfRate);
  return { pfWage, employee, eps, epf: employerTotal - eps, employerTotal };
}

/** Wages for PF/gratuity under the labour codes: at least 50% of total monthly pay. */
export const codeWage = (basic: number, totalPay: number) => Math.max(basic, totalPay * RULES.wageFloorShare);

export type SalaryInput = { ctc: number; basicShare: number; monthlyPt: number; pfCapped: boolean };

/** CTC → in-hand. CTC = gross + employer PF. Gratuity and ESI are left out (most offer letters show them separately). */
export function salaryBreakup({ ctc, basicShare, monthlyPt, pfCapped }: SalaryInput) {
  const monthlyCtc = ctc / 12;
  const basic = monthlyCtc * basicShare;
  // Employer PF sits inside CTC and the 50% rule depends on gross, so settle the two by a few rounds.
  let employerPf = 0, wage = basic;
  for (let i = 0; i < 6; i++) {
    wage = codeWage(basic, monthlyCtc - employerPf);
    employerPf = pfSplit(wage, pfCapped).employerTotal;
  }
  const pf = pfSplit(wage, pfCapped);
  const grossMonthly = monthlyCtc - pf.employerTotal;
  const grossAnnual = grossMonthly * 12;
  // New regime: only the standard deduction; professional tax is not deductible.
  const taxable = Math.max(0, grossAnnual - RULES.standardDeduction);
  const tax = incomeTax(taxable);
  const deductions = pf.employee * 12 + monthlyPt * 12 + tax;
  const inHandAnnual = grossAnnual - deductions;
  return {
    basicMonthly: round(basic), pfWage: pf.pfWage, grossMonthly: round(grossMonthly), employerPfMonthly: pf.employerTotal,
    employeePfMonthly: pf.employee, ptMonthly: monthlyPt, taxAnnual: tax, taxMonthly: round(tax / 12), taxable: round(taxable),
    inHandAnnual: round(inHandAnnual), inHandMonthly: round(inHandAnnual / 12),
  };
}

export type GratuityInput = { wage: number; years: number; months: number; fixedTerm: boolean };

/** Gratuity = wage × 15 × years ÷ 26. More than 6 months in the last year counts as a full year. */
export function gratuity({ wage, years, months, fixedTerm }: GratuityInput) {
  const service = years + months / 12;
  const minYears = fixedTerm ? RULES.gratuityYearsFixedTerm : RULES.gratuityYearsPermanent;
  const eligible = service >= minYears;
  const countedYears = years + (months > 6 ? 1 : 0);
  // Fixed-term staff get it pro rata for the actual service.
  const basis = fixedTerm ? service : countedYears;
  const raw = (wage * 15 * basis) / 26;
  const amount = eligible ? Math.min(round(raw), RULES.gratuityCap) : 0;
  return { eligible, minYears, countedYears: fixedTerm ? Number(service.toFixed(2)) : countedYears, amount, capped: eligible && raw > RULES.gratuityCap };
}

export type EsiInput = { gross: number; daysWorked: number; disabled: boolean };

/** ESI for one month. Contributions are rounded up to the next rupee. Low earners (average daily wage ≤ the limit) pay no employee share. */
export function esi({ gross, daysWorked, disabled }: EsiInput) {
  const ceiling = disabled ? RULES.esiCeilingDisabled : RULES.esiCeiling;
  const covered = gross > 0 && gross <= ceiling;
  const dailyWage = daysWorked > 0 ? gross / daysWorked : 0;
  const employeeExempt = covered && dailyWage <= RULES.esiExemptDailyWage;
  const employee = covered && !employeeExempt ? Math.ceil(gross * RULES.esiEmployeeRate) : 0;
  const employer = covered ? Math.ceil(gross * RULES.esiEmployerRate) : 0;
  return { covered, ceiling, dailyWage: Math.round(dailyWage), employeeExempt, employee, employer, total: employee + employer };
}

export const inr =(value: number) => '₹' + Math.round(value).toLocaleString('en-IN');

// ---------- Old tax regime, HRA, and old vs new comparison (income tax / TDS calculator) ----------

export type AgeGroup = 'below60' | 'senior' | 'superSenior';

export const OLD_REGIME = {
  standardDeduction: 50_000,
  // Section 87A under the old regime: tax up to ₹12,500 is rebated when taxable income is ₹5 lakh or less.
  rebateLimit: 500_000,
  rebateMax: 12_500,
  slabs: {
    below60: [[250_000, 0], [500_000, 0.05], [1_000_000, 0.2], [Infinity, 0.3]],
    senior: [[300_000, 0], [500_000, 0.05], [1_000_000, 0.2], [Infinity, 0.3]],
    superSenior: [[500_000, 0], [1_000_000, 0.2], [Infinity, 0.3]],
  } as Record<AgeGroup, [number, number][]>,
  // Old regime keeps the 37% surcharge above ₹5 crore (the new regime stops at 25%).
  surcharge: [[5_000_000, 0.1], [10_000_000, 0.15], [20_000_000, 0.25], [50_000_000, 0.37]] as [number, number][],
  limits: { sec80C: 150_000, sec80DSelf: 25_000, sec80DSelfSenior: 50_000, sec80DParents: 50_000, homeLoanInterest: 200_000, nps80CCD1B: 50_000, professionalTax: 2_500 },
};

/** HRA: 50% of salary in these cities (Income-tax Rules 2026, from 1 April 2026), 40% elsewhere. Old regime only. */
export const HRA_50_CITIES = ['Mumbai', 'Delhi', 'Kolkata', 'Chennai', 'Bengaluru', 'Hyderabad', 'Pune', 'Ahmedabad'];

/** Tax on slabs, then surcharge with marginal relief, before cess. */
function slabsWithSurcharge(taxable: number, slabs: [number, number][], surcharge: [number, number][], rebate: (tax: number) => number) {
  const slabTax = (income: number) => {
    let tax = 0, lower = 0;
    for (const [upper, rate] of slabs) {
      if (income > lower) tax += (Math.min(income, upper) - lower) * rate;
      lower = upper;
    }
    return tax;
  };
  let tax = rebate(slabTax(taxable));
  for (let i = surcharge.length - 1; i >= 0; i--) {
    const [threshold, rate] = surcharge[i];
    if (taxable > threshold) {
      const lowerRate = i > 0 ? surcharge[i - 1][1] : 0;
      tax = Math.min(tax * (1 + rate), slabTax(threshold) * (1 + lowerRate) + (taxable - threshold));
      break;
    }
  }
  return tax;
}

/** Income tax under the old regime, with the 87A rebate, surcharge (marginal relief) and 4% cess. */
export function oldRegimeTax(taxable: number, age: AgeGroup = 'below60'): number {
  if (taxable <= 0) return 0;
  const tax = slabsWithSurcharge(taxable, OLD_REGIME.slabs[age], OLD_REGIME.surcharge,
    (t) => (taxable <= OLD_REGIME.rebateLimit ? Math.max(0, t - OLD_REGIME.rebateMax) : t));
  return round(tax * (1 + RULES.cess));
}

/** Slab-by-slab tax (before rebate, surcharge and cess), for showing the working. */
export function slabBreakdown(taxable: number, slabs: [number, number][]) {
  const rows: { from: number; to: number; rate: number; tax: number }[] = [];
  let lower = 0;
  for (const [upper, rate] of slabs) {
    if (taxable > lower) rows.push({ from: lower, to: Math.min(taxable, upper), rate, tax: round((Math.min(taxable, upper) - lower) * rate) });
    lower = upper;
  }
  return rows;
}

export type HraInput = { salary: number; hra: number; rent: number; city50: boolean };

/** Exempt HRA = least of: HRA received, rent − 10% of salary, 50% / 40% of salary. Salary = basic + DA. Same period for all. */
export function hraExemption({ salary, hra, rent, city50 }: HraInput) {
  const actual = round(hra);
  const rentMinus10 = round(Math.max(0, rent - 0.1 * salary));
  const share = round((city50 ? 0.5 : 0.4) * salary);
  const exempt = Math.max(0, Math.min(actual, rentMinus10, share));
  return { actual, rentMinus10, share, exempt, taxable: round(hra - exempt) };
}

export type RegimeInput = {
  gross: number; age: AgeGroup; hraExempt: number; sec80C: number; sec80DSelf: number; sec80DParents: number;
  homeLoanInterest: number; nps80CCD1B: number; professionalTax: number;
};

/** Annual tax under both regimes for a salaried person. Old regime takes the deductions; the new one only the standard deduction. */
export function compareRegimes(input: RegimeInput) {
  const l = OLD_REGIME.limits;
  const pos = (value: number) => Math.max(0, value || 0);
  const oldDeductions = {
    standard: OLD_REGIME.standardDeduction,
    hra: pos(input.hraExempt),
    professionalTax: Math.min(pos(input.professionalTax), l.professionalTax),
    sec80C: Math.min(pos(input.sec80C), l.sec80C),
    sec80D: Math.min(pos(input.sec80DSelf), input.age === 'below60' ? l.sec80DSelf : l.sec80DSelfSenior) + Math.min(pos(input.sec80DParents), l.sec80DParents),
    homeLoan: Math.min(pos(input.homeLoanInterest), l.homeLoanInterest),
    nps: Math.min(pos(input.nps80CCD1B), l.nps80CCD1B),
  };
  const oldTaxable = Math.max(0, input.gross - Object.values(oldDeductions).reduce((sum, value) => sum + value, 0));
  const newTaxable = Math.max(0, input.gross - RULES.standardDeduction);
  const oldTax = oldRegimeTax(oldTaxable, input.age);
  const newTax = incomeTax(newTaxable);
  return {
    old: { taxable: round(oldTaxable), tax: oldTax, monthly: round(oldTax / 12), deductions: oldDeductions },
    new: { taxable: round(newTaxable), tax: newTax, monthly: round(newTax / 12) },
    better: newTax <= oldTax ? ('new' as const) : ('old' as const),
    saving: Math.abs(oldTax - newTax),
  };
}

// ---------- Leave encashment (amount + income tax exemption for non-government employees) ----------

/** Cap on tax-free leave encashment over a career for non-government employees (from 1 April 2023). */
export const LEAVE_ENCASHMENT_CAP = 2_500_000;

export type LeaveEncashmentInput = {
  /** Last drawn basic + DA per month: used for the amount the employer pays. */
  lastWage: number;
  /** Average basic + DA per month over the 10 months before leaving: used for the tax exemption. */
  averageWage: number;
  leaveDays: number;
  completedYears: number;
  /** Days the employer divides the monthly wage by: 30 or 26. */
  divisor: 30 | 26;
  /** Leave encashment already exempted earlier in the career. */
  earlierExempt: number;
  /** On retirement or resignation (exemption applies) vs during service (fully taxable). */
  onExit: boolean;
};

export function leaveEncashment(input: LeaveEncashmentInput) {
  const amount = round((Math.max(0, input.lastWage) / input.divisor) * Math.max(0, input.leaveDays));
  if (!input.onExit) return { amount, exempt: 0, taxable: amount, limits: null };
  const average = Math.max(0, input.averageWage);
  const countedDays = Math.min(Math.max(0, input.leaveDays), 30 * Math.max(0, Math.floor(input.completedYears)));
  const limits = {
    received: amount,
    leaveValue: round((average / 30) * countedDays),
    tenMonths: round(average * 10),
    cap: Math.max(0, LEAVE_ENCASHMENT_CAP - Math.max(0, input.earlierExempt)),
  };
  const exempt = Math.min(limits.received, limits.leaveValue, limits.tenMonths, limits.cap);
  return { amount, exempt, taxable: amount - exempt, limits };
}
