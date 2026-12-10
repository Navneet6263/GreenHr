import type { Metadata } from 'next';
import { BookA } from 'lucide-react';
import { GlossaryList } from '@/components/GlossaryList';
import { JsonLd } from '@/components/JsonLd';
import { PageHero } from '@/components/PageHero';
import { LinkGrid } from '@/components/Sections';
import { RULES } from '@/lib/calc';
import { GLOSSARY } from '@/lib/glossary';
import { og } from '@/lib/meta';
import { breadcrumbLd } from '@/lib/schema';
import { SITE_URL } from '@/lib/site';

const PATH = '/hr-glossary';
const DESCRIPTION = `HR and payroll terms explained in plain words: CTC, LOP, UAN, EPF, ESI, gratuity, Form 16, TDS, the 50% wage rule and more. ${GLOSSARY.length} terms for Indian HR teams.`;

export const metadata: Metadata = {
  title: { absolute: `HR Glossary: ${GLOSSARY.length} HR & Payroll Terms Explained | GreenHR` },
  description: DESCRIPTION,
  keywords: ['HR glossary', 'HR terms', 'payroll terms India', 'what is CTC', 'what is LOP in salary', 'what is UAN', 'HR terminology'],
  alternates: { canonical: PATH },
  openGraph: og('HR glossary: HR and payroll terms explained', DESCRIPTION, PATH),
};

export default function GlossaryPage() {
  const termSetLd = {
    '@context': 'https://schema.org', '@type': 'DefinedTermSet', '@id': `${SITE_URL}${PATH}#terms`, name: 'HR and payroll glossary', url: `${SITE_URL}${PATH}`, inLanguage: 'en-IN',
    hasDefinedTerm: GLOSSARY.map((t) => ({ '@type': 'DefinedTerm', name: t.term, ...(t.aka ? { alternateName: t.aka } : {}), description: t.text, url: `${SITE_URL}${PATH}#${t.id}`, inDefinedTermSet: `${SITE_URL}${PATH}#terms` })),
  };
  return (
    <>
      <JsonLd data={[termSetLd, breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'HR glossary', path: PATH }])]} />
      <PageHero crumbs={[{ label: 'HR glossary' }]}
        eyebrow={{ icon: <BookA className="h-3.5 w-3.5" aria-hidden />, text: `${GLOSSARY.length} terms · plain words` }}
        title="HR glossary: HR and payroll terms explained"
        subtitle="Short, plain explanations of the words that show up on payslips, offer letters and compliance notices, each linked to a tool or guide that goes deeper."
        points={['Indian payroll terms', 'Figures kept up to date', 'Links to free tools']} />
      <section className="py-12">
        <div className="wrap">
          <GlossaryList terms={GLOSSARY} />
          <p className="mt-6 text-xs text-ink-soft">Figures as of {RULES.checkedOn}. Rules change; check the latest notification before running payroll.</p>
        </div>
      </section>
      <LinkGrid title="Put the terms to work" links={[
        { href: '/salary-calculator', label: 'Salary calculator', text: 'CTC to monthly in-hand pay.' },
        { href: '/income-tax-calculator', label: 'Income tax calculator', text: 'Old vs new regime and monthly TDS.' },
        { href: '/salary-slip-generator', label: 'Salary slip generator', text: 'A payslip in two minutes.' },
        { href: '/new-labour-codes', label: 'New labour codes guide', text: 'What changed for employers.' },
        { href: '/pf-calculator', label: 'PF calculator', text: 'Employee and employer PF and EPS.' },
        { href: '/how-to-choose-hrms-software', label: 'How to choose HRMS', text: 'Checklist and demo questions.' },
      ]} />
    </>
  );
}
