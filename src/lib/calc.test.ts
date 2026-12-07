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
