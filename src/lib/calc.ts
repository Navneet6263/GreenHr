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
