import type { Metadata } from 'next';
import Link from 'next/link';
import { ExternalLink, Languages, Scale } from 'lucide-react';
import { JsonLd } from '@/components/JsonLd';
import { PageHero } from '@/components/PageHero';
import { FaqList, LinkGrid } from '@/components/Sections';
import { IncomeTaxCalculator } from '@/components/tools/TaxCalculators';
import type { Faq } from '@/lib/featureTypes';
import { RULES } from '@/lib/calc';
import { og } from '@/lib/meta';
import { breadcrumbLd, faqLd } from '@/lib/schema';
import { SITE_URL } from '@/lib/site';

const PATH = '/hi/income-tax-calculator';
const FY = RULES.financialYear;
const DESCRIPTION = `इनकम टैक्स कैलकुलेटर ${FY}: नई और पुरानी टैक्स व्यवस्था की तुलना करें, हर महीने का TDS देखें और स्लैब के हिसाब से पूरा कैलकुलेशन समझें।`;

export const metadata: Metadata = {
  title: { absolute: `इनकम टैक्स कैलकुलेटर ${FY}: नई बनाम पुरानी व्यवस्था | GreenHR` },
  description: DESCRIPTION,
  keywords: ['इनकम टैक्स कैलकुलेटर', 'income tax calculator in hindi', 'नई टैक्स व्यवस्था', 'पुरानी टैक्स व्यवस्था', 'सैलरी पर TDS', 'टैक्स कैसे निकालें'],
  alternates: { canonical: PATH, languages: { 'en-IN': '/income-tax-calculator', 'hi-IN': PATH, 'x-default': '/income-tax-calculator' } },
  openGraph: { ...og(`इनकम टैक्स कैलकुलेटर ${FY}`, DESCRIPTION, PATH), locale: 'hi_IN' },
};

const FAQS: Faq[] = [
  { q: 'मेरे लिए कौन-सी टैक्स व्यवस्था बेहतर है?', a: 'नई व्यवस्था में दरें कम हैं और ₹12 लाख तक की टैक्स योग्य आय पर टैक्स शून्य है, लेकिन लगभग कोई छूट नहीं मिलती। पुरानी व्यवस्था तभी फ़ायदेमंद है जब आपकी छूटें बड़ी हों, जैसे ज़्यादा किराए पर HRA, होम लोन, पूरा 80C और 80D। ऊपर अपने आँकड़े भरें, कैलकुलेटर बता देगा कि किसमें कम टैक्स है।' },
  { q: 'सैलरी पर TDS कैसे कटता है?', a: 'कंपनी आपकी चुनी हुई व्यवस्था में पूरे साल का अनुमानित टैक्स निकालती है और हर महीने लगभग उसका बारहवाँ हिस्सा काटती है। सैलरी या डिक्लेरेशन बदलने पर बाकी महीनों का TDS बदल सकता है।' },
  { q: 'क्या ₹12 लाख तक की सैलरी टैक्स-फ्री है?', a: `नई व्यवस्था में ₹12 लाख तक की टैक्स योग्य आय पर 87A रिबेट से टैक्स शून्य हो जाता है। ₹${RULES.standardDeduction.toLocaleString('en-IN')} स्टैंडर्ड डिडक्शन जोड़ने पर ₹12.75 लाख तक की सैलरी पर टैक्स नहीं लगता, अगर कोई दूसरी आय न हो।` },
  { q: 'क्या हर साल व्यवस्था बदल सकते हैं?', a: 'हाँ, वेतनभोगी लोग हर साल व्यवस्था चुन सकते हैं। साल की शुरुआत में कंपनी को बताएँ ताकि TDS सही कटे; रिटर्न भरते समय भी आप दूसरी व्यवस्था चुन सकते हैं।' },
  { q: 'क्या प्रोफेशनल टैक्स की छूट मिलती है?', a: 'सिर्फ़ पुरानी व्यवस्था में, साल में ₹2,500 तक। नई व्यवस्था में यह छूट नहीं है।' },
];

const SOURCES = [
  { label: 'आयकर विभाग: वेतनभोगी व्यक्तियों के लिए टैक्स स्लैब और रिबेट', href: 'https://www.incometax.gov.in/iec/foportal/help/individual/return-applicable-1' },
  { label: 'आयकर विभाग: वरिष्ठ और अति वरिष्ठ नागरिक', href: 'https://www.incometax.gov.in/iec/foportal/help/individual/return-applicable-2' },
];

export default function HindiIncomeTaxPage() {
  const appLd = {
    '@context': 'https://schema.org', '@type': 'WebApplication', name: 'इनकम टैक्स कैलकुलेटर', url: `${SITE_URL}${PATH}`, description: DESCRIPTION, inLanguage: 'hi-IN',
    applicationCategory: 'FinanceApplication', operatingSystem: 'Any', isAccessibleForFree: true, dateModified: RULES.checkedOn, offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    publisher: { '@id': `${SITE_URL}/#organization` },
  };
  return (
    <div lang="hi">
      <JsonLd data={[appLd, faqLd(FAQS), breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'हिंदी', path: '/hi' }, { name: 'इनकम टैक्स कैलकुलेटर', path: PATH }])]} />
      <PageHero crumbs={[{ label: 'हिंदी', href: '/hi' }, { label: 'इनकम टैक्स कैलकुलेटर' }]}
        eyebrow={{ icon: <Scale className="h-3.5 w-3.5" aria-hidden />, text: `फ्री · वित्त वर्ष ${FY} के नियम` }}
        title={`इनकम टैक्स कैलकुलेटर ${FY}: नई और पुरानी व्यवस्था की तुलना`}
        subtitle="अपनी सालाना सैलरी और असली छूटें भरें। दोनों व्यवस्थाओं में टैक्स और हर महीने का TDS एक साथ देखें, कौन-सी सस्ती है, और स्लैब के हिसाब से पूरा कैलकुलेशन भी।"
        points={['दोनों व्यवस्थाएँ साथ-साथ', 'हर महीने का TDS', 'छूट की सीमाएँ अपने-आप']}
        actions={<Link href="/income-tax-calculator" hrefLang="en-IN" lang="en" className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-xs font-medium text-ink-soft hover:border-brand hover:text-brand"><Languages className="h-3.5 w-3.5" aria-hidden />Read in English</Link>} />

      <section className="py-12"><div className="wrap"><IncomeTaxCalculator lang="hi" /></div></section>

      <div className="bg-canvas"><FaqList faqs={FAQS} title="इनकम टैक्स: अक्सर पूछे जाने वाले सवाल" lang="hi" /></div>
      <section className="cv-auto py-10">
        <div className="wrap">
          <h2 className="text-lg font-semibold text-ink">स्रोत</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {SOURCES.map((source) => <li key={source.href}><a href={source.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-brand hover:underline">{source.label}<ExternalLink className="h-3.5 w-3.5" aria-hidden /></a></li>)}
          </ul>
        </div>
      </section>
      <LinkGrid title="और फ्री कैलकुलेटर हिंदी में" links={[
        { href: '/hi/salary-calculator', label: 'सैलरी कैलकुलेटर', text: 'CTC से इन-हैंड सैलरी।' },
        { href: '/hi/pf-calculator', label: 'PF कैलकुलेटर', text: 'कर्मचारी और कंपनी का PF।' },
        { href: '/hi/gratuity-calculator', label: 'ग्रेच्युटी कैलकुलेटर', text: 'रकम और पात्रता।' },
        { href: '/hi/esi-calculator', label: 'ESI कैलकुलेटर', text: 'ESIC योगदान।' },
      ]} />
    </div>
  );
}
