import type { Metadata } from 'next';

// Private area: never indexed, never cached, and without the marketing header/footer.
export const metadata: Metadata = {
  title: { default: 'GreenHR Admin', template: '%s | GreenHR Admin' },
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function AdminLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <div className="min-h-screen bg-canvas">{children}</div>;
}
