// Run: node src/lib/calc.test.ts   (Node 22.6+ strips TypeScript types)
import assert from 'node:assert/strict';
import { esi, gratuity, incomeTax, pfSplit, salaryBreakup } from './calc.ts';

// Tax: nil up to ₹12L taxable (87A rebate).
assert.equal(incomeTax(1_200_000), 0);
// Marginal relief just above ₹12L: tax can't exceed the excess (₹10,000), plus 4% cess.
assert.equal(incomeTax(1_210_000), 10_400);
// ₹16L: 20,000 + 40,000 + 60,000 = 1,20,000 + 4% cess.
assert.equal(incomeTax(1_600_000), 124_800);
// ₹24L: 3,00,000 + 4% cess.
assert.equal(incomeTax(2_400_000), 312_000);
// ₹30L: 3,00,000 + 1,80,000 = 4,80,000 + cess.
assert.equal(incomeTax(3_000_000), 499_200);

// PF on a ₹40,000 basic, capped at ₹25,000: 3,000 each; EPS 2,083.
assert.deepEqual(pfSplit(40_000, true), { pfWage: 25_000, employee: 3000, eps: 2083, epf: 917, employerTotal: 3000 });
// PF on full basic: EPS still on the capped wage.
assert.equal(pfSplit(40_000, false).employee, 4800);
assert.equal(pfSplit(40_000, false).eps, 2083);

// Gratuity: ₹30,000 wage, 5 years 7 months → 6 years → 30,000 × 15 × 6 / 26.
assert.equal(gratuity({ wage: 30_000, years: 5, months: 7, fixedTerm: false }).amount, 103_846);
assert.equal(gratuity({ wage: 30_000, years: 4, months: 11, fixedTerm: false }).eligible, false);
assert.equal(gratuity({ wage: 30_000, years: 1, months: 0, fixedTerm: true }).amount, 17_308);
assert.equal(gratuity({ wage: 500_000, years: 30, months: 0, fixedTerm: false }).amount, 2_000_000);

// Salary: ₹12L CTC, 50% basic, capped PF, ₹200 PT. Employer PF 3,000/month inside CTC.
const s = salaryBreakup({ ctc: 1_200_000, basicShare: 0.5, monthlyPt: 200, pfCapped: true });
assert.equal(s.employerPfMonthly, 3000);
assert.equal(s.grossMonthly, 97_000);
assert.equal(s.taxAnnual, 0);
assert.equal(s.inHandMonthly, 97_000 - 3000 - 200);
// Low basic share: 50% rule lifts the PF wage.
const low = salaryBreakup({ ctc: 360_000, basicShare: 0.3, monthlyPt: 0, pfCapped: true });
assert.ok(low.pfWage > low.basicMonthly, 'PF wage should be lifted to 50% of pay');

// ESI: ₹18,000 gross, 26 days → employee 135, employer 585.
assert.deepEqual(esi({ gross: 18_000, daysWorked: 26, disabled: false }), { covered: true, ceiling: 21_000, dailyWage: 692, employeeExempt: false, employee: 135, employer: 585, total: 720 });
// Rounded up to the next rupee: 15,001 × 0.75% = 112.5075 → 113.
assert.equal(esi({ gross: 15_001, daysWorked: 26, disabled: false }).employee, 113);
// Above the ceiling: not covered.
assert.equal(esi({ gross: 22_000, daysWorked: 26, disabled: false }).covered, false);
// Person with disability: covered up to ₹25,000.
assert.equal(esi({ gross: 24_000, daysWorked: 26, disabled: true }).covered, true);
// Average daily wage ≤ ₹176: employee share exempt, employer still pays.
const low2 = esi({ gross: 4_000, daysWorked: 26, disabled: false });
assert.equal(low2.employee, 0);
assert.equal(low2.employer, 130);

console.log('calc tests passed');

// ---- old regime, HRA, comparison ----
{
  const { oldRegimeTax, hraExemption, compareRegimes, slabBreakdown, OLD_REGIME } = await import('./calc.ts');
  assert.equal(oldRegimeTax(500_000), 0, '87A: nil up to 5 lakh');
  assert.equal(oldRegimeTax(750_000), 65_000, '12,500 + 50,000 = 62,500 + 4% cess');
  assert.equal(oldRegimeTax(1_000_000), 117_000);
  assert.equal(oldRegimeTax(750_000, 'senior'), 62_400);
  assert.equal(oldRegimeTax(750_000, 'superSenior'), 52_000);
  assert.equal(oldRegimeTax(500_001), Math.round(12_500.05 * 1.04), 'no marginal relief for 87A in the old regime');
  // Surcharge 10% above 50 lakh, with marginal relief just above the threshold.
  const at50 = 12_500 + 100_000 + 4_000_000 * 0.3;
  assert.equal(oldRegimeTax(5_010_000), Math.round(Math.min((at50 + 3_000) * 1.1, at50 + 10_000) * 1.04));
  assert.deepEqual(slabBreakdown(600_000, OLD_REGIME.slabs.below60).map((r) => r.tax), [0, 12_500, 20_000]);

  assert.equal(hraExemption({ salary: 600_000, hra: 240_000, rent: 300_000, city50: true }).exempt, 240_000);
  assert.equal(hraExemption({ salary: 600_000, hra: 240_000, rent: 200_000, city50: true }).exempt, 140_000);
  assert.equal(hraExemption({ salary: 600_000, hra: 300_000, rent: 400_000, city50: false }).exempt, 240_000, '40% cap outside the 8 cities');
  assert.equal(hraExemption({ salary: 600_000, hra: 240_000, rent: 50_000, city50: true }).exempt, 0, 'rent below 10% of salary');

  const c = compareRegimes({ gross: 1_500_000, age: 'below60', hraExempt: 0, sec80C: 150_000, sec80DSelf: 25_000, sec80DParents: 0, homeLoanInterest: 0, nps80CCD1B: 0, professionalTax: 2_500 });
  assert.equal(c.new.taxable, 1_425_000);
  assert.equal(c.old.taxable, 1_500_000 - 50_000 - 2_500 - 150_000 - 25_000);
  assert.equal(c.better, 'new');
  const capped = compareRegimes({ gross: 1_500_000, age: 'below60', hraExempt: 0, sec80C: 999_999, sec80DSelf: 999_999, sec80DParents: 999_999, homeLoanInterest: 999_999, nps80CCD1B: 999_999, professionalTax: 99_999 });
  assert.equal(capped.old.taxable, 1_500_000 - 50_000 - 2_500 - 150_000 - 25_000 - 50_000 - 200_000 - 50_000, 'deductions are capped');
  console.log('old regime / HRA tests passed');
}

// ---- leave encashment ----
{
  const { leaveEncashment } = await import('./calc.ts');
  const base = { lastWage: 60_000, averageWage: 57_000, leaveDays: 120, completedYears: 8, divisor: 30 as const, earlierExempt: 0, onExit: true };
  const r = leaveEncashment(base);
  assert.equal(r.amount, 240_000, '60,000 / 30 × 120');
  assert.equal(r.limits!.leaveValue, 228_000, '57,000 / 30 × 120');
  assert.equal(r.limits!.tenMonths, 570_000);
  assert.equal(r.exempt, 228_000);
  assert.equal(r.taxable, 12_000);
  // Leave counted is capped at 30 days per completed year of service.
  assert.equal(leaveEncashment({ ...base, leaveDays: 300, completedYears: 5 }).limits!.leaveValue, Math.round(57_000 / 30 * 150));
  // 26-day divisor raises the amount paid, not the exemption.
  assert.equal(leaveEncashment({ ...base, divisor: 26 }).amount, Math.round(60_000 / 26 * 120));
  // Earlier exemptions reduce the 25 lakh cap.
  assert.equal(leaveEncashment({ ...base, lastWage: 900_000, averageWage: 900_000, leaveDays: 300, completedYears: 30, earlierExempt: 2_400_000 }).exempt, 100_000);
  // During service: fully taxable.
  assert.deepEqual(leaveEncashment({ ...base, onExit: false }), { amount: 240_000, exempt: 0, taxable: 240_000, limits: null });
  console.log('leave encashment tests passed');
}
