import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Languages } from 'lucide-react';
import { Demo } from '@/components/demos/Demo';
import { FeatureIcon } from '@/components/FeatureIcon';
import { JsonLd } from '@/components/JsonLd';
import { LeadSection } from '@/components/LeadSection';
import { CtaButtons, FaqList } from '@/components/Sections';
import { featureBySlug } from '@/lib/features';
import { HI_FAQS, HI_FEATURES, HI_HOME } from '@/lib/home-hi';
import { og } from '@/lib/meta';
import { faqLd, softwareLd } from '@/lib/schema';
import { HINDI_EXTRA_TOOLS, HINDI_TOOLS } from '@/lib/tools';

export const metadata: Metadata = {
  title: { absolute: `${HI_HOME.title} | GreenHR` },
  description: HI_HOME.description,
  keywords: ['HRMS सॉफ्टवेयर', 'पेरोल सॉफ्टवेयर', 'अटेंडेंस सॉफ्टवेयर', 'फेस अटेंडेंस ऐप', 'HR software in hindi', 'छुट्टी प्रबंधन'],
  alternates: { canonical: '/hi', languages: { 'en-IN': '/', 'hi-IN': '/hi', 'x-default': '/' } },
  openGraph: { ...og(HI_HOME.title, HI_HOME.description, '/hi'), locale: 'hi_IN' },
};

export default function HindiHome() {
  return (
    <div lang="hi">
      <JsonLd data={[{ ...softwareLd(HI_HOME.description, '/hi'), inLanguage: 'hi-IN' }, faqLd(HI_FAQS)]} />
      <section className="relative overflow-hidden bg-linear-to-b from-brand-soft via-white to-white">
        <div aria-hidden className="absolute -top-32 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-brand/15 blur-3xl" />
        <div className="wrap relative grid items-center gap-14 pt-10 pb-16 sm:pt-12 sm:pb-24 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <Link href="/" hrefLang="en-IN" className="mb-5 inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1 text-xs font-medium text-ink-soft hover:border-brand hover:text-brand">
              <Languages className="h-3.5 w-3.5" aria-hidden />Read in English
            </Link>
            <h1 className="h1">{HI_HOME.h1}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">{HI_HOME.intro}</p>
            <div className="mt-8"><CtaButtons demoHref="#demo" lang="hi" /></div>
          </div>
          <Demo name="face" />
        </div>
      </section>

      <section className="bg-canvas py-20">
        <div className="wrap">
          <h2 className="h2 mb-10">एक HRMS, सारे काम</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Object.entries(HI_FEATURES).map(([slug, item]) => {
              const feature = featureBySlug(slug);
              if (!feature) return null;
              return (
                <Link key={slug} href={`/features/${slug}`} hrefLang="en-IN" className="group card hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-lg hover:shadow-brand/5">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-soft text-brand group-hover:bg-brand group-hover:text-white"><FeatureIcon name={feature.icon} /></span>
                  <h3 className="mt-4 font-semibold text-ink">{item.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.text}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="wrap">
          <h2 className="h2 mb-2">फ्री पेरोल कैलकुलेटर हिंदी में</h2>
          <p className="mb-8 text-ink-soft">नए टैक्स साल और लेबर कोड के अनुसार अपडेटेड।</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[...HINDI_TOOLS, ...HINDI_EXTRA_TOOLS].map((tool) => (
              <Link key={tool.slug} href={`/hi/${tool.slug}`} className="card hover:border-brand">
                <p className="flex items-center justify-between font-semibold text-ink">{tool.name}<ArrowRight className="h-4 w-4 text-brand" aria-hidden /></p>
                <p className="mt-1 text-sm text-ink-soft">{tool.short}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="bg-canvas"><FaqList faqs={HI_FAQS} title="अक्सर पूछे जाने वाले सवाल" lang="hi" /></div>
      <LeadSection lang="hi" />
    </div>
  );
}
