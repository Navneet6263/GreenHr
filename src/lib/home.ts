import type { Faq } from './features';

export const HOME_DESCRIPTION = 'GreenHR is an AI-enabled HRMS for Indian businesses: face recognition and geo-fenced attendance, one-click payroll with PF, ESIC, PT and TDS, custom leave rules, monthly KPI reviews and labour-code compliance.';

/** Feature slugs shown as tabs in the home "See it work" section. */
export const SHOWCASE = ['face-recognition-attendance', 'geo-fencing-attendance', 'payroll-software', 'leave-management-system', 'performance-management-system', 'statutory-compliance-software'];

export const AUTOMATED = ['One-click payroll', 'Provisional payroll', 'Monthly leave auto-credit', 'AI face verification', 'Geo-fenced punches', 'Form A–D registers', 'Monthly KPI ratings', 'Payslips on the app'];

/** "A month on GreenHR": the story of what runs by itself. */
export const MONTH = [
  { when: '1st of the month', title: 'Leave credits itself', text: 'Every employee’s balance goes up by the rule you set. Carry-forward caps apply on their own.' },
  { when: 'Every morning', title: 'Face + geo-fence punch', text: 'Employees punch on the app. AI verifies the face, the geo-fence verifies the place.' },
  { when: 'Every evening', title: 'Managers see the day', text: 'Present, late and absent for each team, without asking anyone.' },
  { when: 'Month end', title: 'Provisional payroll', text: 'A full draft of salaries and deductions to check before anything is final.' },
  { when: 'Payday', title: 'One click', text: 'Payroll is final, payslips are on the app, and PF, ESIC, PT and TDS are worked out.' },
  { when: 'Always', title: 'Registers stay current', text: 'Form A, B, C and D registers update from live data, ready for any inspection.' },
];

export const HOME_FAQS: Faq[] = [
  { q: 'What is GreenHR?', a: 'GreenHR is an AI-enabled HRMS by Green Call Technology, Noida. It covers face recognition and geo-fenced attendance, leave, one-click payroll with PF, ESIC, PT and TDS, labour-code compliance, monthly KPI-based performance reviews, offer letters and onboarding, field employee tracking and an employee app.' },
  { q: 'What does “one-click payroll” mean?', a: 'Attendance and leave flow into payroll automatically. HR reviews a provisional payroll, then finalises salaries, payslips and statutory deductions with a single click.' },
  { q: 'How does face recognition attendance work?', a: 'The employee scans their face on the GreenHR app. AI matches it to their profile and marks attendance with time and location, and the manager sees it in the daily report.' },
  { q: 'Is GreenHR ready for the new labour codes?', a: 'Yes. Payroll applies the labour-code wage definition, and Form A, B, C and D registers are generated from live data.' },
  { q: 'Can we set our own leave rules?', a: 'Yes. Create any leave type, set carry-forward limits, auto-credit balances every month and grant extra leave to any employee.' },
  { q: 'Is there a mobile app?', a: 'Yes. GreenHR works on Android, iOS and the web, and common employee requests also work on WhatsApp.' },
  { q: 'How do I log in to GreenHR?', a: 'Use the Login button at the top of this page with the credentials your company shared with you.' },
];
