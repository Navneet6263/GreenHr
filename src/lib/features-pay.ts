import type { Feature } from './featureTypes';

// Payroll, compliance and core HR. Capabilities confirmed by the GreenHR team (Dec 2026).

export const PAY_FEATURES: Feature[] = [
  {
    slug: 'payroll-software', name: 'Payroll', icon: 'payroll', demo: 'payroll',
    short: 'One-click payroll with provisional runs, PF, ESIC, PT and TDS worked out for you.',
    keyword: 'payroll software India',
    title: 'Payroll Software India: One-Click Payroll with PF, ESIC & TDS',
    description: 'Run payroll in one click. GreenHR checks a provisional payroll first, then computes PF, ESIC, PT and TDS, generates payslips and pays salaries. Labour-code ready.',
    h1: 'Payroll software for India: one-click, checked before it’s final',
    intro: 'Attendance, leave and overtime arrive on their own. Review a provisional payroll, fix what looks off, then finalise the month with a single click. PF, ESIC, professional tax and TDS are included.',
    keywords: ['payroll software', 'payroll software India', 'one click payroll', 'provisional payroll', 'payroll software with PF ESIC', 'salary processing software', 'payroll software for small business'],
    points: [
      { title: 'One-click final payroll', text: 'Once the numbers look right, a single click locks the month, generates payslips and prepares salary transfer.' },
      { title: 'Provisional payroll', text: 'See the whole month’s payroll as a draft before closing it. Catch missed punches, unpaid leave or wrong arrears while there is still time.' },
      { title: 'PF, ESIC, PT and TDS', text: 'Statutory deductions are worked out on every run, including the 50% wage rule under the new labour codes.' },
      { title: 'No re-typing', text: 'Present days, leave, late marks and overtime flow straight in from GreenHR attendance and leave.' },
      { title: 'Payslips and Form 16 on the app', text: 'Employees download their own payslips and Form 16, so HR isn’t asked for them every month.' },
      { title: 'Salary structures that follow the rules', text: 'Build structures once, as per state and central rules, and reuse them in offer letters.' },
    ],
    steps: ['Attendance and leave sync automatically', 'Review the provisional payroll', 'Click once to finalise', 'Payslips reach every employee’s app'],
    faqs: [
      { q: 'What is provisional payroll?', a: 'A draft of the month’s payroll that HR can review before it is final. It shows every employee’s pay and deductions so mistakes are fixed before salaries are paid.' },
      { q: 'Is payroll really one click?', a: 'Yes. Once attendance and leave are synced and the provisional payroll is reviewed, finalising payroll, payslips and statutory deductions is a single action.' },
      { q: 'Does GreenHR handle PF, ESIC, PT and TDS?', a: 'Yes. All four are calculated on every payroll run.' },
      { q: 'Is it updated for the new labour codes?', a: 'Yes. GreenHR payroll applies the labour-code wage definition, where wages for PF and gratuity cannot fall below 50% of total pay.' },
    ],
  },
  {
    slug: 'statutory-compliance-software', name: 'Compliance', icon: 'compliance', demo: 'compliance',
    short: 'PF, ESIC, PT and Form A–D registers ready for the new labour codes.',
    keyword: 'statutory compliance software',
    title: 'Statutory Compliance Software: Labour Codes, PF, ESIC & Registers',
    description: 'GreenHR keeps HR compliant with the new labour codes: PF and ESIC working, professional tax, and Form A, B, C and D registers generated from live data.',
    h1: 'Statutory compliance software that keeps up with the new labour codes',
    intro: 'Statutory registers, PF and ESIC working and professional tax come straight from the data your team already enters in GreenHR. No separate compliance sheets, no month-end scramble before an inspection.',
    keywords: ['statutory compliance software', 'labour law compliance software', 'new labour code compliance', 'PF ESIC compliance software', 'Form A B C D register', 'HR compliance software India'],
    points: [
      { title: 'Form A, B, C and D registers', text: 'Employee register, wage register, deductions and recoveries, and attendance register, generated from live HR and payroll data.' },
      { title: 'New labour codes', text: 'Wage definition, 50% rule and fixed-term gratuity are built into payroll and full-and-final settlement.' },
      { title: 'PF and ESIC', text: 'Contributions are worked out every month for every eligible employee.' },
      { title: 'Professional tax by state', text: 'PT is deducted as per each state’s slabs, including special months.' },
      { title: 'Always inspection-ready', text: 'Registers are kept up to date, so nothing is rebuilt at the last minute.' },
    ],
    steps: ['Employee and salary data entered once', 'Payroll computes PF, ESIC and PT', 'Registers update automatically', 'Download whenever needed'],
    faqs: [
      { q: 'What are Form A, B, C and D registers?', a: 'Combined statutory registers: Form A is the employee register, Form B the wage register, Form C the register of deductions and recoveries, and Form D the attendance register.' },
      { q: 'Does GreenHR support the new labour codes?', a: 'Yes. GreenHR applies the labour-code wage definition in payroll and keeps registers in line with it.' },
      { q: 'Can we download registers for an inspection?', a: 'Yes. Registers are generated from live data and can be downloaded at any time.' },
    ],
  },
  {
    slug: 'core-hr-software', name: 'Core HR', icon: 'core', demo: 'compliance',
    short: 'Employee records, reporting lines, documents and exits in one place.',
    keyword: 'core HR software',
    title: 'Core HR Software: Employee Database, Documents & Exits',
    description: 'GreenHR core HR keeps every employee record, reporting line, document and exit workflow in one secure system that powers payroll and compliance.',
    h1: 'Core HR software: one employee record that powers everything',
    intro: 'Details entered once at joining feed attendance, leave, payroll, appraisals and registers. When someone leaves, exits run as a clear workflow to full and final.',
    keywords: ['core HR software', 'employee database software', 'HR management software', 'employee records software', 'exit management software'],
    points: [
      { title: 'Hierarchy mapping', text: 'Departments, locations and reporting lines, always current.' },
      { title: 'Document vault', text: 'Every employee document stored securely with the profile.' },
      { title: 'Exit workflow', text: 'Resignation, clearances and full and final in one flow.' },
      { title: 'Single source of truth', text: 'Payroll, compliance and appraisals all read from the same record.' },
    ],
    steps: ['Add or import employees', 'Map the reporting hierarchy', 'Store documents', 'Run exits with a workflow'],
    faqs: [{ q: 'Can we bring our existing employee data?', a: 'Yes. Talk to the GreenHR team about moving your current employee records during setup.' }],
  },
];
