import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Layers } from 'lucide-react';
import { FeatureIcon } from '@/components/FeatureIcon';
import { JsonLd } from '@/components/JsonLd';
import { LeadSection } from '@/components/LeadSection';
import { IconCards, PageHero } from '@/components/PageHero';
import { CtaButtons } from '@/components/Sections';
import { FEATURES, type Feature } from '@/lib/features';
import { PAY_FEATURES } from '@/lib/features-pay';
import { PEOPLE_FEATURES } from '@/lib/features-people';
import { TIME_FEATURES } from '@/lib/features-time';
import { og } from '@/lib/meta';
import { breadcrumbLd, softwareLd } from '@/lib/schema';

const DESCRIPTION = 'Every GreenHR module: one-click payroll with PF, ESIC, PT and TDS, face and geo-fenced attendance, custom leave rules, labour-code compliance, monthly KPI reviews, offer letters and field tracking.';

export const metadata: Metadata = {
  title: { absolute: 'HRMS Features: Payroll, Attendance, Leave & Compliance | GreenHR' },
  description: DESCRIPTION,
  keywords: ['HRMS features', 'HR software modules', 'payroll and attendance software', 'HRMS with face attendance', 'HRMS with geo fencing'],
  alternates: { canonical: '/features' },
  openGraph: og('GreenHR features', DESCRIPTION, '/features'),
};

const GROUPS: { title: string; text: string; items: Feature[] }[] = [
  { title: 'Pay & compliance', text: 'Salaries out on time, every deduction right, every register ready.', items: PAY_FEATURES },
  { title: 'Time & attendance', text: 'Know who worked, where and when, without registers or proxy punches.', items: TIME_FEATURES },
  { title: 'People & growth', text: 'Hire, onboard, review and serve your people from one app.', items: PEOPLE_FEATURES },
];

/** The life of one employee record, left to right. */
const FLOW = ['recruitment-onboarding-software', 'core-hr-software', 'face-recognition-attendance', 'leave-management-system', 'payroll-software', 'statutory-compliance-software', 'performance-management-system'];

function Mosaic() {
  return (
    // 11 modules + 1 demo tile = 12, which fills both the 3- and 4-column grids exactly.
    <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
      {FEATURES.map((item) => (
        <Link key={item.slug} href={`/features/${item.slug}`} className="group flex aspect-square flex-col items-center justify-center gap-2 rounded-2xl border border-line bg-white p-2 text-center shadow-sm transition hover:-translate-y-0.5 hover:border-brand hover:shadow-lg">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-soft text-brand transition group-hover:bg-brand group-hover:text-white"><FeatureIcon name={item.icon} /></span>
          <span className="text-[11px] leading-tight font-semibold text-ink">{item.name}</span>
        </Link>
      ))}
      <Link href="#demo" className="flex aspect-square flex-col items-center justify-center gap-1 rounded-2xl bg-linear-to-br from-brand to-teal-500 p-2 text-center text-white shadow-lg shadow-brand/30 transition hover:-translate-y-0.5">
        <ArrowRight className="h-6 w-6" aria-hidden /><span className="text-[11px] leading-tight font-semibold">See it all in a demo</span>
      </Link>
    </div>
  );
}

export default function FeaturesPage() {
  return (
    <>
      <JsonLd data={[softwareLd(DESCRIPTION, '/features', FEATURES.map((item) => item.name)), breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Features', path: '/features' }])]} />
      <PageHero crumbs={[{ label: 'Features' }]} eyebrow={{ icon: <Layers className="h-3.5 w-3.5" aria-hidden />, text: `${FEATURES.length} modules · one employee record` }}
        title="HRMS features: every HR module, working as one system"
        subtitle="Attendance feeds leave, leave feeds payroll, payroll feeds compliance and appraisals. Enter data once at joining and GreenHR carries it all the way to the final payslip."
        points={['One-click payroll', 'AI face attendance', 'Labour-code ready']} actions={<CtaButtons demoHref="#demo" />} aside={<Mosaic />} />

      {GROUPS.map((group, index) => (
        <section key={group.title} className={index % 2 ? 'bg-canvas py-20' : 'py-20'}>
          <div className="wrap">
            <div className="mb-10 max-w-2xl"><p className="eyebrow">{String(index + 1).padStart(2, '0')}</p><h2 className="h2 mt-2">{group.title}</h2><p className="mt-3 text-ink-soft">{group.text}</p></div>
            <IconCards items={group.items.map((item) => ({ href: `/features/${item.slug}`, icon: <FeatureIcon name={item.icon} />, title: item.name, text: item.short, bullets: item.points.slice(0, 2).map((point) => point.title) }))} />
          </div>
        </section>
      ))}

      <section className="bg-navy py-20 text-white">
        <div className="wrap">
          <p className="text-xs font-semibold tracking-widest text-teal-300 uppercase">One record, hire to retire</p>
          <h2 className="mt-2 max-w-2xl text-3xl font-bold tracking-tight">Data entered once flows through every module</h2>
          <ol className="mt-10 flex flex-wrap items-center gap-2">
            {FLOW.map((slug, index) => {
              const item = FEATURES.find((feature) => feature.slug === slug);
              if (!item) return null;
              return (
                <li key={slug} className="flex items-center gap-2">
                  <Link href={`/features/${slug}`} className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm hover:border-teal-300 hover:bg-white/10">
                    <FeatureIcon name={item.icon} className="h-4 w-4 text-teal-300" />{item.name}
                  </Link>
                  {index < FLOW.length - 1 && <ArrowRight className="h-4 w-4 text-white/40" aria-hidden />}
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <LeadSection />
    </>
  );
}
