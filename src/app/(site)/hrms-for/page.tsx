import type { Metadata } from 'next';
import Link from 'next/link';
import { Briefcase } from 'lucide-react';
import { IndustryIcon } from '@/components/IndustryIcon';
import { JsonLd } from '@/components/JsonLd';
import { LeadSection } from '@/components/LeadSection';
import { PageHero } from '@/components/PageHero';
import { CtaButtons } from '@/components/Sections';
import { featureBySlug } from '@/lib/features';
import { INDUSTRIES } from '@/lib/industries';
import { og } from '@/lib/meta';
import { breadcrumbLd } from '@/lib/schema';

const DESCRIPTION = 'GreenHR HRMS and payroll for manufacturing, IT, hospitals, schools, retail, logistics, security services, construction, BPO and small businesses — shifts, field staff and compliance handled.';

export const metadata: Metadata = {
  title: { absolute: 'HRMS by Industry: Manufacturing, IT, Hospitals, Retail & More | GreenHR' },
  description: DESCRIPTION,
  keywords: ['HRMS for manufacturing', 'HRMS for hospitals', 'HR software for IT companies', 'payroll software for security agency', 'HRMS for small business'],
  alternates: { canonical: '/hrms-for' },
  openGraph: og('HRMS by industry | GreenHR', DESCRIPTION, '/hrms-for'),
};

function Mosaic() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-5 lg:grid-cols-3 xl:grid-cols-5">
      {INDUSTRIES.map((item) => {
        return (
          <Link key={item.slug} href={`/hrms-for/${item.slug}`} className="group flex flex-col items-center gap-2 rounded-2xl border border-line bg-white p-4 text-center shadow-sm transition hover:-translate-y-0.5 hover:border-brand hover:shadow-lg">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-soft text-brand transition group-hover:bg-brand group-hover:text-white"><IndustryIcon slug={item.slug} /></span>
            <span className="text-xs leading-tight font-semibold text-ink">{item.name}</span>
          </Link>
        );
      })}
    </div>
  );
}

export default function IndustriesPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Industries', path: '/hrms-for' }])} />
      <PageHero crumbs={[{ label: 'Industries' }]} eyebrow={{ icon: <Briefcase className="h-3.5 w-3.5" aria-hidden />, text: `${INDUSTRIES.length} industries` }}
        title="HRMS that fits the way your industry works"
        subtitle="A factory runs three shifts, a security agency runs fifty client sites, a hospital never closes. GreenHR is set up around your workforce — not the other way round."
        points={['Shifts & rosters', 'Field & site staff', 'Industry compliance']} actions={<CtaButtons demoHref="#demo" />} aside={<Mosaic />} />

      <section className="py-20">
        <div className="wrap">
          <h2 className="h2 mb-10">Choose your industry</h2>
          <div className="grid gap-5 md:grid-cols-2">
            {INDUSTRIES.map((item) => {
                    const modules = item.features.map((slug) => featureBySlug(slug)?.name).filter(Boolean).slice(0, 3);
              return (
                <Link key={item.slug} href={`/hrms-for/${item.slug}`} className="group flex gap-5 rounded-2xl border border-line bg-white p-6 transition hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-xl hover:shadow-navy/5">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand transition group-hover:bg-brand group-hover:text-white"><IndustryIcon slug={item.slug} className="h-6 w-6" /></span>
                  <div className="min-w-0">
                    <h3 className="text-lg font-semibold text-ink">HRMS for {item.name}</h3>
                    <ul className="mt-2 space-y-1 text-sm text-ink-soft">{item.needs.slice(0, 2).map((need) => <li key={need}>· {need}</li>)}</ul>
                    <div className="mt-4 flex flex-wrap gap-1.5">{modules.map((name) => <span key={name} className="rounded-full bg-brand-soft px-2.5 py-0.5 text-xs font-medium text-brand-dark">{name}</span>)}</div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <LeadSection />
    </>
  );
}
