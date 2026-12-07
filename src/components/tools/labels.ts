/** UI text for the calculators in English and Hindi. */
export const CALC_LABELS = {
  en: {
    perYear: '₹ / year', perMonth: '₹ / month', ctc: 'Annual CTC', basicPct: 'Basic pay as % of CTC', pt: 'Professional tax', restrictPf: (c: string) => `Restrict PF to ${c} wage ceiling`,
    gross: 'Gross salary (monthly)', basic: 'Basic pay (monthly)', employerPf: 'Employer PF (part of CTC)', employeePf: 'Employee PF', profTax: 'Professional tax',
    incomeTax: (y: string) => `Income tax (new regime, ${y}/yr)`, inHand: 'In-hand salary / month',
    basicDa: 'Monthly basic + DA', epsNote: (d: string) => `EPS is always worked out on wages up to the ceiling. Rules checked on ${d}.`,
    pfWages: 'PF wages', pfEmployee: 'Employee PF (12%)', eps: 'Employer → EPS (8.33%)', epf: 'Employer → EPF', pfTotal: 'Total PF / month',
    lastWage: 'Last monthly basic + DA', years: 'Years of service', months: 'Extra months', fixedTerm: 'Fixed-term employee',
    eligible: 'Eligible', yes: 'Yes', no: (y: number) => `No (needs ${y} year${y > 1 ? 's' : ''})`, counted: 'Service counted', yearsUnit: 'years', gratuity: 'Gratuity', capped: (c: string) => `Capped at the ${c} limit.`,
    esiGross: 'Monthly gross salary', days: 'Days worked this month', disabled: 'Employee is a person with disability',
    esiCovered: 'ESI applies', esiNotCovered: (c: string) => `No — gross is above ${c}`, esiEmployee: 'Employee (0.75%)', esiEmployer: 'Employer (3.25%)',
    esiExempt: 'Exempt (low daily wage)', dailyWage: 'Average daily wage', esiTotal: 'Total ESI / month',
  },
  hi: {
    perYear: '₹ / साल', perMonth: '₹ / माह', ctc: 'सालाना CTC', basicPct: 'CTC में बेसिक का %', pt: 'प्रोफेशनल टैक्स', restrictPf: (c: string) => `PF को ${c} वेज सीलिंग तक सीमित रखें`,
    gross: 'ग्रॉस सैलरी (मासिक)', basic: 'बेसिक सैलरी (मासिक)', employerPf: 'कंपनी का PF (CTC में शामिल)', employeePf: 'आपका PF', profTax: 'प्रोफेशनल टैक्स',
    incomeTax: (y: string) => `इनकम टैक्स (नई व्यवस्था, ${y}/साल)`, inHand: 'इन-हैंड सैलरी / माह',
    basicDa: 'मासिक बेसिक + DA', epsNote: (d: string) => `EPS हमेशा सीलिंग तक के वेज पर बनता है। नियम ${d} को जाँचे गए।`,
    pfWages: 'PF वेज', pfEmployee: 'कर्मचारी PF (12%)', eps: 'कंपनी → EPS (8.33%)', epf: 'कंपनी → EPF', pfTotal: 'कुल PF / माह',
    lastWage: 'अंतिम मासिक बेसिक + DA', years: 'नौकरी के साल', months: 'अतिरिक्त महीने', fixedTerm: 'फिक्स्ड-टर्म कर्मचारी',
    eligible: 'पात्र', yes: 'हाँ', no: (y: number) => `नहीं (${y} साल चाहिए)`, counted: 'गिनी गई सेवा', yearsUnit: 'साल', gratuity: 'ग्रेच्युटी', capped: (c: string) => `${c} की सीमा तक सीमित।`,
    esiGross: 'मासिक ग्रॉस सैलरी', days: 'इस महीने काम के दिन', disabled: 'कर्मचारी दिव्यांग है',
    esiCovered: 'ESI लागू', esiNotCovered: (c: string) => `नहीं — ग्रॉस ${c} से ज़्यादा है`, esiEmployee: 'कर्मचारी (0.75%)', esiEmployer: 'कंपनी (3.25%)',
    esiExempt: 'छूट (कम दैनिक मज़दूरी)', dailyWage: 'औसत दैनिक मज़दूरी', esiTotal: 'कुल ESI / माह',
  },
};

export type CalcLang = keyof typeof CALC_LABELS;
