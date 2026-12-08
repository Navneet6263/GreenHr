import type { Metadata, Viewport } from 'next';
import { Figtree, Noto_Sans_Devanagari } from 'next/font/google';
import { Analytics } from '@/components/Analytics';
import { JsonLd } from '@/components/JsonLd';
import { organizationLd, websiteLd } from '@/lib/schema';
import { BRAND, SITE_URL } from '@/lib/site';
import './globals.css';

const figtree = Figtree({ subsets: ['latin'], variable: '--font-figtree', display: 'swap' });
// Hindi glyphs only (unicode-range), so English pages never download it.
const devanagari = Noto_Sans_Devanagari({ subsets: ['devanagari'], variable: '--font-devanagari', display: 'swap', preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'GreenHR: HRMS & Payroll Software for Indian Businesses', template: '%s | GreenHR' },
  description: 'GreenHR is an AI-enabled HRMS for India: payroll with PF, ESI, TDS and PT, face and geo attendance, leave, ESS app, performance and onboarding. Start a 7-day free trial.',
  applicationName: BRAND.name,
  keywords: ['HRMS software', 'HRMS software India', 'HR software', 'payroll software', 'attendance management software', 'HR management software', 'GreenHR'],
  openGraph: { siteName: BRAND.name, type: 'website', locale: 'en_IN' },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true, googleBot: { 'max-image-preview': 'large', 'max-snippet': -1 } },
  verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } : undefined,
};

export const viewport: Viewport = { themeColor: '#0c605d' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${figtree.variable} ${devanagari.variable}`}>
      <body className="font-sans antialiased">
        <JsonLd data={[organizationLd(), websiteLd()]} />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
