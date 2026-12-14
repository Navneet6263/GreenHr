import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BadgeCheck, Check, Smartphone, Sparkles } from 'lucide-react';
import { Demo } from '@/components/demos/Demo';
import { FeatureIcon } from '@/components/FeatureIcon';
import { JsonLd } from '@/components/JsonLd';
import { LeadSection } from '@/components/LeadSection';
import { CtaButtons, FaqList } from '@/components/Sections';
import { Showcase } from '@/components/Showcase';
import { FEATURES, featureBySlug, type Feature } from '@/lib/features';
import { AUTOMATED, HOME_DESCRIPTION, HOME_FAQS, MONTH, SHOWCASE } from '@/lib/home';
import { INDUSTRIES } from '@/lib/industries';
import { PhotoCard } from '@/components/location/LocationParts';
import { cityBySlug, cityPath, photoFor, ptBadge } from '@/lib/locations';

const HOME_CITIES = ['noida', 'mumbai', 'bengaluru', 'hyderabad'];
import { faqLd, mobileAppLd, softwareLd } from '@/lib/schema';
import { BRAND } from '@/lib/site';
import { TOOLS } from '@/lib/tools';

export const metadata: Metadata = {
  title: { absolute: 'HRMS Software India: HR, Attendance & Payroll | GreenHR' },
  keywords: ['HRMS software', 'HRMS software India', 'HR software', 'HR management software', 'GreenHR'],
  alternates: { canonical: '/', languages: { 'en-IN': '/', 'hi-IN': '/hi', 'x-default': '/' } },
};

const gridBg = { backgroundImage: 'linear-gradient(to right, rgb(15 23 42 / .05) 1px, transparent 1px), linear-gradient(to bottom, rgb(15 23 42 / .05) 1px, transparent 1px)', backgroundSize: '44px 44px' };

export default function HomePage() {
  const showcase = SHOWCASE.map((slug) => featureBySlug(slug)).filter((item): item is Feature => Boolean(item));
  return (
    <>
      <JsonLd data={[softwareLd(HOME_DESCRIPTION, '/', FEATURES.map((item) => item.name)), faqLd(HOME_FAQS), ...mobileAppLd()]} />

      <section className="relative overflow-hidden">
        <div aria-hidden className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" style={gridBg} />
        <div aria-hidden className="absolute -top-32 left-1/2 h-[480px] w-[880px] -translate-x-1/2 rounded-full bg-brand/15 blur-3xl" />
        <div className="wrap relative grid items-center gap-14 pt-10 pb-16 sm:pt-12 sm:pb-24 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-white/80 px-3 py-1 text-xs font-medium text-brand-dark shadow-sm">
              <span className="rounded-full bg-accent px-1.5 py-px text-[10px] font-bold tracking-wider text-white uppercase">New</span>
              <Sparkles className="h-3.5 w-3.5" aria-hidden /> AI-enabled · New labour codes ready
            </p>
            <h1 className="h1 mt-5">HRMS software that runs your HR <span className="text-accent">on autopilot</span></h1>
            <p className="mt-5 max-w-xl text-lg text-ink-soft">
              Face-verified attendance, geo-fencing, leave that credits itself and one-click payroll with PF, ESIC, PT and TDS. Built for Indian businesses, from hire to retire.
            </p>
            <div className="mt-8"><CtaButtons demoHref="#demo" /></div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs text-ink-soft">
              <li className="flex items-center gap-1.5"><BadgeCheck className="h-4 w-4 text-brand" aria-hidden />Empanelled with {BRAND.empanelment.join(' & ')}</li>
              <li className="flex items-center gap-1.5"><Smartphone className="h-4 w-4 text-brand" aria-hidden />Android · iOS · Web · WhatsApp</li>
            </ul>
          </div>
          <Demo name="face" />
        </div>
      </section>

      <section aria-label="What GreenHR automates" className="border-y border-line bg-white py-5">
        <ul className="wrap flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-ink-soft">
          <li className="text-xs font-semibold tracking-widest text-ink uppercase">Fully automated</li>
          {AUTOMATED.map((item) => <li key={item} className="flex items-center gap-1.5"><Check className="h-4 w-4 text-brand" aria-hidden />{item}</li>)}
        </ul>
      </section>

      <section className="bg-canvas py-20">
        <div className="wrap">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="eyebrow">See it work</p>
            <h2 className="h2 mt-2">Every HR task, handled before you ask</h2>
          </div>
          <Showcase panels={showcase.map((item) => ({
            id: item.slug, label: item.name, icon: <FeatureIcon name={item.icon} className="h-4 w-4" />,
            content: (
              <div className="grid items-center gap-10 lg:grid-cols-2">
                <Demo name={item.demo} />
                <div>
                  <h3 className="text-2xl font-bold tracking-tight text-ink">{item.h1}</h3>
                  <p className="mt-3 text-ink-soft">{item.intro}</p>
                  <ul className="mt-6 space-y-3">
                    {item.points.slice(0, 3).map((point) => (
                      <li key={point.title} className="flex gap-3 text-sm"><Check className="mt-0.5 h-5 w-5 shrink-0 rounded-full bg-brand-soft p-0.5 text-brand" aria-hidden />
                        <span><span className="font-semibold text-ink">{point.title}.</span> <span className="text-ink-soft">{point.text}</span></span></li>
                    ))}
                  </ul>
                  <Link href={`/features/${item.slug}`} className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-brand hover:gap-2">Explore {item.name.toLowerCase()} <ArrowRight className="h-4 w-4 transition-all" aria-hidden /></Link>
                </div>
              </div>
            ),
          }))} />
        </div>
      </section>

      <section className="cv-auto py-20">
        <div className="wrap">
          <div className="mb-12 max-w-2xl">
            <p className="eyebrow">A month on GreenHR</p>
            <h2 className="h2 mt-2">What happens while your HR team does real work</h2>
          </div>
          <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {MONTH.map((step, index) => (
              <li key={step.title} className="card relative overflow-hidden hover:border-brand/40 hover:shadow-lg hover:shadow-brand/5">
                <span aria-hidden className="absolute -top-3 -right-1 text-7xl font-bold text-brand/5">{index + 1}</span>
                <p className="text-xs font-semibold text-brand">{step.when}</p>
                <h3 className="mt-1 font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm text-ink-soft">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="features" className="bg-canvas py-20">
        <div className="wrap">
          <p className="eyebrow">All modules</p>
          <h2 className="h2 mt-2 mb-10">One HRMS, hire to retire</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((item) => (
              <Link key={item.slug} href={`/features/${item.slug}`} className="group card flex gap-4 hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-lg hover:shadow-brand/5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand transition group-hover:bg-brand group-hover:text-white"><FeatureIcon name={item.icon} /></span>
                <span><span className="block font-semibold text-ink">{item.name}</span><span className="mt-1 block text-sm text-ink-soft">{item.short}</span></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="cv-auto py-20">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="h2 mb-2">HRMS for your industry</h2>
            <p className="mb-6 text-ink-soft">Shifts, field staff and compliance look different everywhere.</p>
            <div className="flex flex-wrap gap-2">
              {INDUSTRIES.map((item) => <Link key={item.slug} href={`/hrms-for/${item.slug}`} className="rounded-full border border-line px-4 py-2 text-sm text-ink-soft hover:border-brand hover:text-brand">{item.name}</Link>)}
            </div>
          </div>
          <div>
            <h2 className="h2 mb-2">Free payroll calculators</h2>
            <p className="mb-6 text-ink-soft">Updated for the latest tax year and labour codes.</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {TOOLS.map((item) => <Link key={item.slug} href={`/${item.slug}`} className="card py-4 text-sm font-semibold text-ink hover:border-brand hover:text-brand">{item.name} →</Link>)}
            </div>
          </div>
        </div>
      </section>

      <section className="cv-auto pb-20">
        <div className="wrap">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div><p className="eyebrow">Across India</p><h2 className="h2 mt-2">State rules, handled wherever you are</h2></div>
            <Link href="/hrms-software" className="inline-flex items-center gap-1 text-sm font-semibold text-brand">All states & cities <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HOME_CITIES.map((slug) => cityBySlug(slug)).filter((city) => city !== undefined).map((city) => (
              <PhotoCard key={city.slug} href={cityPath(city)} photo={photoFor(city.slug)} title={`HRMS in ${city.name}`} subtitle={city.industries.slice(0, 2).join(' · ')} badge={ptBadge(city.state)} />
            ))}
          </div>
        </div>
      </section>

      <div className="bg-canvas"><FaqList faqs={HOME_FAQS} title="GreenHR: frequently asked questions" /></div>
      <LeadSection />
    </>
  );
}
