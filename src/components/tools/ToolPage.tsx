import type { Metadata } from 'next';
import Link from 'next/link';
import { Calculator, Languages } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { JsonLd } from '@/components/JsonLd';
import { CtaBand, FaqList, LinkGrid } from '@/components/Sections';
import { RULES } from '@/lib/calc';
import { featureBySlug } from '@/lib/features';
import { og } from '@/lib/meta';
import { breadcrumbLd, faqLd } from '@/lib/schema';
import { SITE_URL } from '@/lib/site';
import { HINDI_EXTRA_TOOLS, HINDI_TOOLS, TOOLS, toolBySlug, type Tool } from '@/lib/tools';
import { EsiCalculator, GratuityCalculator, PfCalculator, SalaryCalculator } from './Calculators';

type Lang = 'en' | 'hi';

const UI = {
  en: { tools: 'Free HR tools', toolsPath: '/tools', other: 'हिंदी में पढ़ें', badge: (y: string) => `Free · FY ${y} rules`, points: ['Free, no sign-up', 'Nothing stored', 'Formula explained'], estimate: (d: string) => `Estimate only, based on rules checked on ${d}. Your payslip may differ by company policy.`,
    runTitle: 'Run this for every employee, every month', runText: (m: string) => `GreenHR ${m.toLowerCase()} works this out automatically for the whole team.`, see: 'See', faqs: 'FAQs', more: 'More free HR tools',
    ctaTitle: 'Stop doing payroll maths by hand', ctaText: 'GreenHR calculates PF, ESIC, PT and TDS for every employee, every month.' },
  hi: { tools: 'फ्री HR टूल', toolsPath: '/tools', other: 'Read in English', badge: (y: string) => `फ्री · वित्त वर्ष ${y} के नियम`, points: ['फ्री, बिना साइन-अप', 'कोई डेटा सेव नहीं', 'फॉर्मूला समझाया गया'], estimate: (d: string) => `यह केवल अनुमान है, ${d} को जाँचे गए नियमों पर। आपकी सैलरी स्लिप कंपनी की नीति के अनुसार अलग हो सकती है।`,
    runTitle: 'यह हिसाब हर कर्मचारी के लिए, हर महीने अपने-आप', runText: () => 'GreenHR पेरोल पूरी टीम के लिए यह सब अपने-आप कैलकुलेट करता है।', see: 'देखें', faqs: 'अक्सर पूछे जाने वाले सवाल', more: 'और फ्री टूल',
    ctaTitle: 'पेरोल का हिसाब हाथ से करना बंद करें', ctaText: 'GreenHR हर कर्मचारी का PF, ESIC, PT और TDS हर महीने अपने-आप निकालता है।' },
};

const pathOf = (tool: Tool) => (tool.lang === 'hi' ? `/hi/${tool.slug}` : `/${tool.slug}`);

function get(slug: string, lang: Lang): Tool {
  const tool = toolBySlug(slug, lang);
  if (!tool) throw new Error(`Unknown tool ${lang}/${slug}`);
  return tool;
}

export function toolMetadata(slug: string, lang: Lang = 'en'): Metadata {
  const tool = get(slug, lang);
  const en = `/${slug}`, hi = `/hi/${slug}`;
  return {
    title: { absolute: tool.title }, description: tool.description, keywords: tool.keywords,
    alternates: { canonical: pathOf(tool), languages: { 'en-IN': en, 'hi-IN': hi, 'x-default': en } },
    openGraph: { ...og(tool.title, tool.description, pathOf(tool)), locale: lang === 'hi' ? 'hi_IN' : 'en_IN' },
  };
}

function Calc({ tool }: { tool: Tool }) {
  const lang = tool.lang;
  switch (tool.calc) {
    case 'salary': return <SalaryCalculator lang={lang} />;
    case 'pf': return <PfCalculator lang={lang} />;
    case 'gratuity': return <GratuityCalculator lang={lang} />;
    case 'esi': return <EsiCalculator lang={lang} />;
  }
}

/** Shared layout for every free tool: calculator first, then the explanation, FAQs and a link to the GreenHR module. */
export function ToolPage({ slug, lang = 'en' }: { slug: string; lang?: Lang }) {
  const tool = get(slug, lang);
  const ui = UI[lang];
  const path = pathOf(tool);
  const feature = featureBySlug(tool.feature);
  const siblings = (lang === 'hi' ? HINDI_TOOLS : TOOLS).filter((item) => item.slug !== slug);
  const appLd = {
    '@context': 'https://schema.org', '@type': 'WebApplication', name: tool.name, url: `${SITE_URL}${path}`, description: tool.description, inLanguage: lang === 'hi' ? 'hi-IN' : 'en-IN',
    applicationCategory: 'FinanceApplication', operatingSystem: 'Any', isAccessibleForFree: true, dateModified: RULES.checkedOn, offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    publisher: { '@id': `${SITE_URL}/#organization` },
  };
  return (
    <div lang={lang === 'hi' ? 'hi' : undefined}>
      <JsonLd data={[appLd, faqLd(tool.faqs), breadcrumbLd([{ name: 'Home', path: '/' }, { name: ui.tools, path: ui.toolsPath }, { name: tool.name, path }])]} />
      <PageHero crumbs={[{ label: ui.tools, href: ui.toolsPath }, { label: tool.name }]}
        eyebrow={{ icon: <Calculator className="h-3.5 w-3.5" aria-hidden />, text: ui.badge(RULES.financialYear) }}
        title={tool.h1} subtitle={tool.intro} points={ui.points}
        actions={<Link href={tool.altPath} hrefLang={lang === 'hi' ? 'en-IN' : 'hi-IN'} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-xs font-medium text-ink-soft hover:border-brand hover:text-brand">
          <Languages className="h-3.5 w-3.5" aria-hidden />{ui.other}
        </Link>} />
      <section className="py-12"><div className="wrap"><Calc tool={tool} />
        <p className="mt-3 text-xs text-ink-soft">{ui.estimate(RULES.checkedOn)}</p>
      </div></section>

      <article className="py-6">
        <div className="wrap"><div className="max-w-3xl space-y-8">
          {tool.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="h2 mb-3 text-2xl!">{section.heading}</h2>
              {section.body.map((text) => <p key={text} className="mb-3 leading-relaxed text-ink-soft">{text}</p>)}
            </section>
          ))}
          {feature && (
            <div className="rounded-2xl border border-brand/30 bg-brand-soft p-5">
              <p className="font-semibold text-ink">{ui.runTitle}</p>
              <p className="mt-1 text-sm text-ink-soft">{ui.runText(feature.name)} <Link href={`/features/${feature.slug}`} className="font-semibold text-brand">{ui.see} {feature.name} →</Link></p>
            </div>
          )}
        </div></div>
      </article>

      <FaqList faqs={tool.faqs} title={`${tool.name}: ${ui.faqs}`} lang={lang} />
      <LinkGrid title={ui.more} links={[...siblings.map((item) => ({ href: pathOf(item), label: item.name, text: item.short })),
        ...(lang === 'hi' ? HINDI_EXTRA_TOOLS.map((item) => ({ href: `/hi/${item.slug}`, label: item.name, text: item.short })) : [])]} />
      <CtaBand title={ui.ctaTitle} text={ui.ctaText} />
    </div>
  );
}
