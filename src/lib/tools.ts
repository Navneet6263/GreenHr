import type { Faq } from './features';
import { HINDI_TOOLS } from './tools-hi';
import { RULES } from './calc';

// Free HR tools. Each page targets a high-volume search and ends with "let GreenHR do this every month".

export type CalcName = 'salary' | 'pf' | 'gratuity' | 'esi';
export type Tool = {
  slug: string;
  calc: CalcName;
  lang: 'en' | 'hi';
  /** The same tool in the other language. */
  altPath: string;
  name: string;
  short: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  keywords: string[];
  /** Plain-HTML explanation under the calculator, so the page has real content to rank on. */
  sections: { heading: string; body: string[] }[];
  faqs: Faq[];
  feature: string;
};

const ceiling = `₹${RULES.pfWageCeiling.toLocaleString('en-IN')}`;
const fy = `FY ${RULES.financialYear}`;

const TOOLS_LIST: Tool[] = [
  {
    slug: 'salary-calculator', calc: 'salary', lang: 'en', altPath: '/hi/salary-calculator',
    name: 'Salary calculator',
    short: `CTC to in-hand salary with PF and new-regime tax for ${fy}.`,
    title: `Salary Calculator ${fy}: CTC to In-Hand Salary`,
    description: `Free in-hand salary calculator for ${fy}. Enter your CTC to see monthly take-home after PF, professional tax and income tax under the new regime.`,
    h1: 'CTC to in-hand salary calculator',
    intro: `Enter your annual CTC to see your monthly take-home pay after PF, professional tax and income tax under the new tax regime for ${fy}.`,
    keywords: ['salary calculator', 'in hand salary calculator', 'CTC to in hand salary', 'take home salary calculator', 'salary calculator India', `salary calculator ${fy}`, 'CTC calculator'],
    feature: 'payroll-software',
    sections: [
      { heading: 'How in-hand salary is calculated', body: [
        'CTC (cost to company) is everything the employer spends on you in a year. Part of it never reaches your bank account, such as the employer’s PF contribution.',
        'Gross salary = CTC − employer PF. In-hand salary = gross salary − employee PF − professional tax − income tax (TDS).',
        `Under the new regime for ${fy}, a standard deduction of ₹${RULES.standardDeduction.toLocaleString('en-IN')} is allowed and the Section 87A rebate makes tax nil up to ₹12 lakh of taxable income.`,
      ] },
      { heading: `New tax regime slabs, ${fy}`, body: [
        'Up to ₹4 lakh: nil · ₹4–8 lakh: 5% · ₹8–12 lakh: 10% · ₹12–16 lakh: 15% · ₹16–20 lakh: 20% · ₹20–24 lakh: 25% · above ₹24 lakh: 30%. A 4% health and education cess is added on the tax.',
      ] },
      { heading: 'Why basic pay matters under the labour codes', body: [
        'Under the Code on Social Security, “wages” for PF and gratuity cannot be less than 50% of total pay. If allowances are more than half the salary, the extra is added back to wages. This calculator applies that rule.',
      ] },
    ],
    faqs: [
      { q: 'What is the difference between CTC and in-hand salary?', a: 'CTC includes the employer’s PF contribution and other costs. In-hand salary is what reaches your bank after employee PF, professional tax and income tax are deducted.' },
      { q: `Is salary up to ₹12 lakh tax-free in ${fy}?`, a: `Under the new regime, taxable income up to ₹12 lakh has nil tax due to the 87A rebate. With the ₹75,000 standard deduction, gross salary up to about ₹12.75 lakh has no tax.` },
      { q: 'Is professional tax deductible under the new regime?', a: 'No. Under the new regime only the standard deduction (and employer NPS) is allowed; professional tax is still deducted from salary but does not reduce taxable income.' },
      { q: 'Does this include gratuity and ESI?', a: 'No. Most offer letters show gratuity separately, and ESI applies only when gross pay is ₹21,000 a month or less.' },
    ],
  },
  {
    slug: 'pf-calculator', calc: 'pf', lang: 'en', altPath: '/hi/pf-calculator',
    name: 'PF calculator',
    short: 'Employee and employer PF, EPS and EPF split every month.',
    title: 'PF Calculator: Employee & Employer EPF, EPS Contribution',
    description: `Free PF calculator: see the 12% employee and employer EPF contribution and the 8.33% EPS split on basic + DA, with the ${ceiling} wage ceiling.`,
    h1: 'PF calculator: employee and employer contribution',
    intro: 'Enter monthly basic + DA to see how much goes to your PF every month: your share, the employer’s share, and how the employer’s share splits between EPF and the pension scheme (EPS).',
    keywords: ['PF calculator', 'EPF calculator', 'PF contribution calculator', 'employer PF contribution', 'EPS calculation', 'PF calculation formula', 'how to calculate PF'],
    feature: 'payroll-software',
    sections: [
      { heading: 'How PF is calculated', body: [
        'Employee PF = 12% of PF wages (basic + DA). The employer also pays 12%.',
        `Of the employer’s 12%, 8.33% goes to the Employees’ Pension Scheme (EPS) on wages up to ${ceiling}; the rest goes to your EPF account.`,
        `Many employers restrict PF to the wage ceiling of ${ceiling} a month. Others pay on the full basic. Use the switch above to compare both.`,
      ] },
      { heading: 'The 50% wage rule', body: ['Under the labour codes, PF wages cannot be less than half of total pay. If your basic is low and allowances are high, PF is worked out on the higher amount.'] },
    ],
    faqs: [
      { q: 'What is the PF wage ceiling?', a: `PF is compulsory on wages up to ${ceiling} a month. Above that, the employer and employee may choose to contribute on the full wage. Check the latest EPFO circular for any change.` },
      { q: 'How much of employer PF goes to pension?', a: `8.33% of wages up to ${ceiling} goes to EPS. The rest of the employer’s 12% goes to EPF.` },
      { q: 'Is PF calculated on gross salary?', a: 'No. PF is on basic + DA (and retaining allowance), but under the labour codes this cannot be less than 50% of total pay.' },
    ],
  },
  {
    slug: 'gratuity-calculator', calc: 'gratuity', lang: 'en', altPath: '/hi/gratuity-calculator',
    name: 'Gratuity calculator',
    short: 'Gratuity amount and eligibility for permanent and fixed-term staff.',
    title: 'Gratuity Calculator: Formula, Eligibility & the 1-Year Rule',
    description: 'Free gratuity calculator: gratuity = last wage × 15 × years ÷ 26. Check eligibility for permanent (5 years) and fixed-term (1 year) employees under the labour codes.',
    h1: 'Gratuity calculator',
    intro: 'Enter your last monthly basic + DA and years of service to see your gratuity amount and whether you are eligible.',
    keywords: ['gratuity calculator', 'gratuity after 1 year', 'gratuity new rules', 'gratuity calculation formula', 'gratuity eligibility', 'gratuity for fixed term employees', 'how to calculate gratuity', 'gratuity calculator India'],
    feature: 'core-hr-software',
    sections: [
      { heading: 'Gratuity formula', body: [
        'Gratuity = last drawn monthly wage (basic + DA) × 15 × completed years of service ÷ 26.',
        'Here 15 is fifteen days’ wages for each year, and 26 is the working days in a month. More than six months in the final year counts as a full year.',
      ] },
      { heading: 'Who is eligible', body: [
        `Permanent employees become eligible after ${RULES.gratuityYearsPermanent} years of continuous service. Under the Code on Social Security, fixed-term employees are eligible after ${RULES.gratuityYearsFixedTerm} year, pro rata.`,
        `Gratuity is capped at ₹${(RULES.gratuityCap / 100_000).toFixed(0)} lakh.`,
      ] },
    ],
    faqs: [
      { q: 'Is gratuity now paid after 1 year for everyone?', a: `No. The one-year rule in the Code on Social Security is for fixed-term (contract) employees, who get gratuity pro rata after ${RULES.gratuityYearsFixedTerm} year. Permanent employees still need ${RULES.gratuityYearsPermanent} years of continuous service, except on death or disablement. Many news headlines missed this difference.` },
      { q: 'Is gratuity paid before 5 years?', a: 'For permanent employees, generally no, except on death or disablement. Fixed-term employees are eligible after one year of service under the Code on Social Security.' },
      { q: 'Which salary is used for gratuity?', a: 'The last drawn basic + DA. Under the labour codes, this cannot be less than half of total pay.' },
      { q: 'What is the maximum gratuity?', a: `Gratuity is capped at ₹${(RULES.gratuityCap / 100_000).toFixed(0)} lakh.` },
    ],
  },
  {
    slug: 'esi-calculator', calc: 'esi', lang: 'en', altPath: '/hi/esi-calculator',
    name: 'ESI calculator',
    short: 'Employee 0.75% and employer 3.25% ESIC contribution, with eligibility.',
    title: 'ESI Calculator: Employee & Employer ESIC Contribution',
    description: `Free ESI calculator: check ESIC eligibility (gross up to ₹${RULES.esiCeiling.toLocaleString('en-IN')}) and see the 0.75% employee and 3.25% employer contribution for any monthly salary.`,
    h1: 'ESI calculator: employee and employer contribution',
    intro: 'Enter monthly gross salary to check whether ESI applies and how much the employee and the employer contribute to ESIC each month.',
    keywords: ['ESI calculator', 'ESIC calculator', 'ESI contribution calculator', 'ESI calculation formula', 'ESIC employer contribution', 'ESI eligibility salary limit'],
    feature: 'statutory-compliance-software',
    sections: [
      { heading: 'How ESI is calculated', body: [
        `ESI applies to employees whose gross monthly wages are up to ₹${RULES.esiCeiling.toLocaleString('en-IN')} (₹${RULES.esiCeilingDisabled.toLocaleString('en-IN')} for persons with disability).`,
        'Employee contribution = 0.75% of gross wages. Employer contribution = 3.25% of gross wages. Both are rounded up to the next rupee.',
        `Employees whose average daily wage is up to ₹${RULES.esiExemptDailyWage} do not pay their share; the employer still pays 3.25%.`,
      ] },
      { heading: 'Crossing the limit mid-year', body: [
        'ESI contribution periods run April–September and October–March. An employee covered at the start of a period stays covered until it ends, even if their pay rises above the limit.',
      ] },
    ],
    faqs: [
      { q: 'What is the ESI salary limit?', a: `Gross wages up to ₹${RULES.esiCeiling.toLocaleString('en-IN')} a month, or ₹${RULES.esiCeilingDisabled.toLocaleString('en-IN')} for persons with disability.` },
      { q: 'What are the ESI contribution rates?', a: '0.75% of gross wages from the employee and 3.25% from the employer.' },
      { q: 'Is ESI calculated on basic or gross?', a: 'On gross wages: all pay earned in the month, excluding items such as annual bonus, gratuity and certain reimbursements.' },
    ],
  },
];

/** English tools, shown in menus and the sitemap. */
export const TOOLS: Tool[] = TOOLS_LIST;
export { HINDI_TOOLS };

/** Hindi pages built outside the Tool template, listed wherever Hindi tools are linked. */
export const HINDI_EXTRA_TOOLS = [
  { slug: 'income-tax-calculator', name: 'इनकम टैक्स कैलकुलेटर', short: 'नई बनाम पुरानी व्यवस्था और हर महीने का TDS।' },
];
export const toolBySlug = (slug: string, lang: 'en' | 'hi' = 'en') => (lang === 'hi' ? HINDI_TOOLS : TOOLS).find((item) => item.slug === slug);
