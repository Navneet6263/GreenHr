import Link from 'next/link';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';

// Lives outside the (site) group, so it renders the site header and footer itself.
export default function NotFound() {
  return (
    <>
      <Header />
      <main>
        <section className="py-24 text-center">
          <div className="wrap">
            <h1 className="h1">Page not found</h1>
            <p className="mt-4 text-ink-soft">This page has moved or no longer exists.</p>
            <div className="mt-8 flex justify-center gap-3"><Link href="/" className="btn-primary">Go to home</Link><Link href="/features" className="btn-outline">See features</Link></div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
