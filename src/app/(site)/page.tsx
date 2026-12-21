import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BadgeCheck, Check, MapPin, ShieldCheck, Smartphone } from 'lucide-react';
import { BeforeAfterEstimator } from '@/components/BeforeAfterEstimator';
import { Demo } from '@/components/demos/Demo';
import { FeatureIcon } from '@/components/FeatureIcon';
import { HeroCommandCenter } from '@/components/HeroCommandCenter';
import { IndustriesToolsSection, type IndustryPreviewItem, type ToolPreviewItem } from '@/components/IndustriesToolsSection';
import { JsonLd } from '@/components/JsonLd';
import { LeadSection } from '@/components/LeadSection';
import { ModulesExplorer, type ModuleCardItem } from '@/components/ModulesExplorer';
import { CtaButtons, FaqList } from '@/components/Sections';
import { Showcase } from '@/components/Showcase';
import { FEATURES, featureBySlug, type Feature } from '@/lib/features';
import { AUTOMATED, HOME_DESCRIPTION, HOME_FAQS, MONTH, SHOWCASE } from '@/lib/home';
import { INDUSTRIES } from '@/lib/industries';
import { PhotoCard } from '@/components/location/LocationParts';
import { cityBySlug, cityPath, photoFor, ptBadge } from '@/lib/locations';
import { faqLd, mobileAppLd, softwareLd } from '@/lib/schema';
import { BRAND } from '@/lib/site';
import { TOOLS } from '@/lib/tools';

const HOME_CITIES = ['noida', 'mumbai', 'bengaluru', 'hyderabad'];

const MODULE_CATEGORY: Record<string, ModuleCardItem['category']> = {
  'face-recognition-attendance': 'attendance',
  'geo-fencing-attendance': 'attendance',
  'attendance-management-software': 'attendance',
  'field-employee-tracking-app': 'attendance',
  'leave-management-system': 'attendance',
  'payroll-software': 'payroll',
  'statutory-compliance-software': 'payroll',
  'performance-management-system': 'people',
  'recruitment-onboarding-software': 'people',
  'employee-self-service-portal': 'people',
  'core-hr-software': 'people',
};

export const metadata: Metadata = {
  title: { absolute: 'HRMS Software India: HR, Attendance & Payroll | GreenHR' },
  keywords: ['HRMS software', 'HRMS software India', 'HR software', 'HR management software', 'GreenHR'],
  alternates: { canonical: '/', languages: { 'en-IN': '/', 'hi-IN': '/hi', 'x-default': '/' } },
};

const gridBg = {
  backgroundImage: 'linear-gradient(to right, rgb(12 96 93 / .05) 1px, transparent 1px), linear-gradient(to bottom, rgb(12 96 93 / .05) 1px, transparent 1px)',
  backgroundSize: '44px 44px',
};

export default function HomePage() {
  const showcase = SHOWCASE.map((slug) => featureBySlug(slug)).filter((item): item is Feature => Boolean(item));
  const marqueeItems = [...AUTOMATED, ...AUTOMATED];

  const moduleItems: ModuleCardItem[] = FEATURES.map((item) => ({
    slug: item.slug,
    name: item.name,
    short: item.short,
    icon: item.icon,
    category: MODULE_CATEGORY[item.slug] ?? 'people',
    highlights: item.points.slice(0, 2).map((p) => p.title),
  }));

  const industryItems: IndustryPreviewItem[] = INDUSTRIES.map((item) => ({
    slug: item.slug,
    name: item.name,
    needs: item.needs,
    moduleNames: item.features
      .map((slug) => featureBySlug(slug)?.name)
      .filter((name): name is string => Boolean(name)),
  }));

  const toolItems: ToolPreviewItem[] = TOOLS.map((item) => ({
    slug: item.slug,
    name: item.name,
    short: item.short,
  }));

  return (
    <>
      <JsonLd data={[softwareLd(HOME_DESCRIPTION, '/', FEATURES.map((item) => item.name)), faqLd(HOME_FAQS), ...mobileAppLd()]} />

      {/* Hero: headline and CTAs, with the cycling product preview */}
      <section className="relative overflow-hidden bg-linear-to-b from-[#eef7f6] via-[#f8fbfb] to-white">
        <div aria-hidden className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]" style={gridBg} />
        <div aria-hidden className="pointer-events-none absolute -top-36 left-1/2 h-[480px] w-[880px] -translate-x-1/2 rounded-full bg-brand/10 blur-3xl" />

        <div className="wrap relative grid items-center gap-12 pt-10 pb-14 sm:pt-12 sm:pb-20 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-white px-3 py-1 text-xs font-medium text-brand-dark shadow-sm">
              <span className="rounded-full bg-accent px-1.5 py-px text-[10px] font-bold tracking-wider text-white uppercase">New</span>
              <ShieldCheck className="h-3.5 w-3.5 text-brand" aria-hidden /> New labour codes ready · Built for India
            </p>
            <h1 className="h1 mt-5">
              HRMS software that runs your HR <span className="text-brand">on autopilot</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
              End WhatsApp attendance chases and month-end Excel panic. Face-verified punch-ins, geo-fencing, auto-credited leave and 1-click payroll with PF, ESIC, PT and TDS.
            </p>
            <div className="mt-8">
              <CtaButtons demoHref="#demo" />
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5 text-xs text-ink-soft">
              <li className="flex items-center gap-1.5">
                <BadgeCheck className="h-4 w-4 text-brand" aria-hidden />
                Empanelled with {BRAND.empanelment.join(' & ')}
              </li>
              <li className="flex items-center gap-1.5">
                <Smartphone className="h-4 w-4 text-brand" aria-hidden />
                Android · iOS · Web · WhatsApp
              </li>
            </ul>
          </div>

          <HeroCommandCenter />
        </div>
      </section>

      {/* What GreenHR automates (second copy is only for the seamless loop) */}
      <section aria-label="What GreenHR automates" className="marquee-wrap overflow-hidden border-y border-line bg-white py-4">
        <ul className="marquee-track flex w-max items-center gap-3">
          {marqueeItems.map((item, idx) => (
            <li key={`${item}-${idx}`} aria-hidden={idx >= AUTOMATED.length || undefined} className="inline-flex shrink-0 items-center gap-2 rounded-full border border-line bg-canvas px-4 py-1.5 text-xs font-medium text-ink">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      </section>

      {/* Manual HR vs GreenHR, with a team-size preview */}
      <BeforeAfterEstimator />

      {/* Product tour: one tab per key module */}
      <section id="see-it-work" className="bg-linear-to-b from-[#f4f8f9] to-[#eef5f6] py-20">
        <div className="wrap">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="eyebrow">Interactive product tour</p>
            <h2 className="h2 mt-2">Every HR task, handled before you ask</h2>
            <p className="mt-2 text-sm text-ink-soft sm:text-base">Click any module below to watch the live workflow run step by step.</p>
          </div>
          <Showcase
            panels={showcase.map((item) => ({
              id: item.slug,
              label: item.name,
              icon: <FeatureIcon name={item.icon} className="h-4 w-4" />,
              content: (
                <div className="grid items-center gap-10 rounded-3xl border border-line bg-white p-5 shadow-xl shadow-navy/5 sm:p-8 lg:grid-cols-2">
                  <Demo name={item.demo} />
                  <div>
                    <h3 className="text-2xl font-bold tracking-tight text-ink">{item.h1}</h3>
                    <p className="mt-3 text-ink-soft">{item.intro}</p>
                    <ul className="mt-6 space-y-3">
                      {item.points.slice(0, 3).map((point) => (
                        <li key={point.title} className="flex gap-3 text-sm">
                          <Check className="mt-0.5 h-5 w-5 shrink-0 rounded-full bg-brand-soft p-0.5 text-brand" aria-hidden />
                          <span>
                            <span className="font-semibold text-ink">{point.title}.</span>{' '}
                            <span className="text-ink-soft">{point.text}</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                    <Link href={`/features/${item.slug}`} className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-brand transition hover:gap-2">
                      Explore {item.name.toLowerCase()} <ArrowRight className="h-4 w-4 transition-all" aria-hidden />
                    </Link>
                  </div>
                </div>
              ),
            }))}
          />
        </div>
      </section>

      {/* A month on GreenHR, then every module */}
      <section id="features" className="cv-auto bg-white py-20">
        <div className="wrap">
          <div className="mb-10 max-w-2xl">
            <p className="eyebrow">A month on GreenHR</p>
            <h2 className="h2 mt-2">One connected flow, from check-in to payday</h2>
          </div>

          <div className="grid gap-5 lg:grid-cols-12">
            <div className="rounded-3xl border border-line bg-canvas p-5 sm:p-6 lg:col-span-7">
              <div className="mb-4 flex items-center justify-between gap-2">
                <p className="text-sm font-bold text-ink">Monthly automation timeline</p>
                <span className="rounded-full bg-brand-soft px-2.5 py-0.5 text-[11px] font-semibold text-brand-dark">Zero manual Excel</span>
              </div>
              <ol className="grid gap-3 sm:grid-cols-2">
                {MONTH.map((step, index) => {
                  const highlight = step.when === 'Payday';
                  return (
                    <li key={step.title} className={`rounded-2xl border p-4 transition hover:-translate-y-0.5 hover:shadow-md ${highlight ? 'border-brand/40 bg-brand-soft/60' : 'border-line bg-white hover:border-brand/30'}`}>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 text-xs font-semibold text-brand">
                          <span className={`grid h-6 w-6 place-items-center rounded-full text-[11px] font-bold ${highlight ? 'bg-brand text-white' : 'bg-brand-soft text-brand-dark'}`}>
                            0{index + 1}
                          </span>
                          {step.when}
                        </span>
                        {highlight && <span className="rounded-full bg-accent px-2 py-0.5 text-[10px] font-bold tracking-wider text-white uppercase">1 click</span>}
                      </div>
                      <h3 className="mt-2.5 text-sm font-semibold text-ink">{step.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-ink-soft">{step.text}</p>
                    </li>
                  );
                })}
              </ol>
            </div>

            {/* Geo-fence card */}
            <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-brand/20 bg-linear-to-br from-[#eff8f7] via-white to-[#f8fafc] p-6 shadow-sm lg:col-span-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-brand-soft px-2.5 py-0.5 text-[11px] font-semibold text-brand-dark">
                    Geo-fence &amp; field tracking
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700">
                    <span className="h-2 w-2 rounded-full bg-emerald-500 motion-safe:animate-ping" /> Live zone
                  </span>
                </div>
                <h3 className="mt-4 text-xl font-bold tracking-tight text-ink">Verified location on every punch</h3>
                <p className="mt-1.5 text-sm text-ink-soft">Office gates, client sites and field routes are checked before attendance is marked.</p>
              </div>

              <div className="relative mx-auto my-6 grid h-48 w-48 place-items-center rounded-full bg-white shadow-inner ring-1 ring-line">
                <span className="absolute inset-2 rounded-full border border-brand/15" />
                <span className="absolute inset-7 rounded-full border border-dashed border-brand/35" />
                <span className="absolute inset-12 rounded-full border border-brand/40 bg-brand/5" />
                <span className="radar-sweep absolute inset-2 rounded-full bg-[conic-gradient(from_0deg,rgba(12,96,93,0.22),transparent_70deg)]" />
                <span className="relative z-10 grid h-10 w-10 place-items-center rounded-xl bg-brand text-white shadow-lg ring-4 ring-brand/15">
                  <MapPin className="h-5 w-5" aria-hidden />
                </span>
                <span className="absolute top-3 right-5 flex items-center gap-1 rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-ink shadow ring-1 ring-line">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Office · OK
                </span>
                <span className="absolute bottom-5 left-2 flex items-center gap-1 rounded-full bg-brand px-2 py-0.5 text-[10px] font-semibold text-white shadow">
                  <span className="h-1.5 w-1.5 rounded-full bg-white" /> Site B · Punched
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4 text-xs">
                <Link href="/features/geo-fencing-attendance" className="font-semibold text-brand hover:underline">Geo-fencing →</Link>
                <Link href="/features/field-employee-tracking-app" className="font-semibold text-ink-soft hover:text-brand">Field route app →</Link>
              </div>
            </div>
          </div>

          <div className="mt-14">
            <div className="mb-5">
              <p className="eyebrow">All GreenHR modules</p>
              <h2 className="h2 mt-2">One HRMS, hire to retire</h2>
            </div>
            <ModulesExplorer items={moduleItems} />
          </div>
        </div>
      </section>

      {/* Industries and free calculators */}
      <IndustriesToolsSection industries={industryItems} tools={toolItems} />

      {/* Across India: city cards */}
      <section className="cv-auto bg-white py-20">
        <div className="wrap">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div><p className="eyebrow">Across India</p><h2 className="h2 mt-2">State rules, handled wherever you are</h2></div>
            <Link href="/hrms-software" className="inline-flex items-center gap-1 text-sm font-semibold text-brand">All states &amp; cities <ArrowRight className="h-4 w-4" aria-hidden /></Link>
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
