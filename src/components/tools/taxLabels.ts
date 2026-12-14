// English and Hindi labels for the income tax calculator.
export type TaxLang = 'en' | 'hi';

export const TAX_T = {
  en: {
    gross: 'Gross salary for the year', perYear: '₹ / year', yr: '₹/yr', age: 'Your age', ages: ['Below 60', '60 to 79', '80 and above'],
    oldTitle: 'Old regime deductions', oldNote: '(ignored in the new regime)', hra: 'HRA exemption', max: (label: string, v: string) => `${label} (max ${v})`,
    d80dSelf: '80D self & family', d80dParents: '80D parents', homeLoan: 'Home loan interest', nps: 'NPS 80CCD(1B)', pt: 'Professional tax',
    pfNote: 'Your own PF contribution counts towards 80C. Not sure of your HRA exemption?', hraLink: 'Use the HRA calculator',
    newRegime: 'New regime', oldRegime: 'Old regime', newNote: (v: string) => `${v} standard deduction only`, oldCardNote: 'With the deductions you entered',
    lower: 'Lower tax', taxable: 'Taxable income', taxYear: 'Tax for the year', tdsMonth: 'TDS per month',
    same: 'Both regimes give the same tax on these figures.',
    saves: (regime: string, year: string, month: string) => `The ${regime} saves ${year} a year (${month} a month) on these figures.`,
    regimeName: { new: 'new regime', old: 'old regime' }, working: 'How the tax is worked out', slabTax: (t: string) => `${t}: slab tax`, above: 'above',
    workingNote: 'Then the 87A rebate (new regime: nil tax up to ₹12 lakh taxable, with marginal relief; old regime: up to ₹12,500 when taxable income is ₹5 lakh or less), surcharge above ₹50 lakh with marginal relief, and 4% health and education cess.',
    estimate: (fy: string, d: string) => `An estimate for salaried individuals, FY ${fy}, rules checked on ${d}. It leaves out other income, capital gains and employer NPS. Your employer’s TDS may differ if it spreads tax unevenly across months.`,
  },
  hi: {
    gross: 'साल की कुल (ग्रॉस) सैलरी', perYear: '₹ / साल', yr: '₹/साल', age: 'आपकी उम्र', ages: ['60 से कम', '60 से 79', '80 और ऊपर'],
    oldTitle: 'पुरानी व्यवस्था की छूटें', oldNote: '(नई व्यवस्था में लागू नहीं)', hra: 'HRA छूट', max: (label: string, v: string) => `${label} (अधिकतम ${v})`,
    d80dSelf: '80D खुद और परिवार', d80dParents: '80D माता-पिता', homeLoan: 'होम लोन ब्याज', nps: 'NPS 80CCD(1B)', pt: 'प्रोफेशनल टैक्स',
    pfNote: 'आपका अपना PF योगदान 80C में गिना जाता है। HRA छूट पता नहीं?', hraLink: 'HRA कैलकुलेटर देखें',
    newRegime: 'नई टैक्स व्यवस्था', oldRegime: 'पुरानी टैक्स व्यवस्था', newNote: (v: string) => `सिर्फ़ ${v} स्टैंडर्ड डिडक्शन`, oldCardNote: 'आपकी भरी हुई छूटों के साथ',
    lower: 'कम टैक्स', taxable: 'टैक्स योग्य आय', taxYear: 'साल का टैक्स', tdsMonth: 'हर महीने TDS',
    same: 'इन आँकड़ों पर दोनों व्यवस्थाओं में टैक्स बराबर है।',
    saves: (regime: string, year: string, month: string) => `इन आँकड़ों पर ${regime} में साल के ${year} (महीने के ${month}) बचते हैं।`,
    regimeName: { new: 'नई व्यवस्था', old: 'पुरानी व्यवस्था' }, working: 'टैक्स का हिसाब कैसे बना', slabTax: (t: string) => `${t}: स्लैब टैक्स`, above: 'से ऊपर',
    workingNote: 'इसके बाद 87A रिबेट (नई व्यवस्था: ₹12 लाख तक टैक्स योग्य आय पर शून्य टैक्स, मार्जिनल रिलीफ़ के साथ; पुरानी व्यवस्था: ₹5 लाख तक की आय पर ₹12,500 तक), ₹50 लाख से ऊपर सरचार्ज (मार्जिनल रिलीफ़ के साथ) और 4% हेल्थ व एजुकेशन सेस लगता है।',
    estimate: (fy: string, d: string) => `वेतनभोगी लोगों के लिए अनुमान, वित्त वर्ष ${fy}, नियम ${d} को जाँचे गए। अन्य आय, कैपिटल गेन और एम्प्लॉयर NPS शामिल नहीं। कंपनी महीनों में टैक्स अलग तरह बाँटे तो आपका TDS अलग हो सकता है।`,
  },
};
