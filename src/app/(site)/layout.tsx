import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';

/** Public website shell. The admin area (/admin) has its own layout without the marketing header and footer. */
export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}
