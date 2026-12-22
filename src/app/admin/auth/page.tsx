import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { ShieldCheck } from 'lucide-react';
import { Logo } from '@/components/Logo';
import { adminConfigured, getAdmin } from '@/lib/adminAuth';
import { LoginForm } from './LoginForm';

export const metadata: Metadata = { title: 'Sign in' };

export default async function AdminLogin() {
  if (await getAdmin()) redirect('/admin/leads');
  const ready = adminConfigured();
  return (
    <div className="grid min-h-screen place-items-center px-4 py-12">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex justify-center"><Logo height={30} priority /></div>
        <div className="rounded-2xl border border-line bg-white p-7 shadow-xl shadow-navy/5">
          <p className="flex items-center gap-2 text-xs font-semibold tracking-wider text-brand uppercase"><ShieldCheck className="h-4 w-4" aria-hidden />Admin</p>
          <h1 className="mt-2 text-2xl font-bold text-ink">GreenHR admin</h1>
          <p className="mt-1 mb-6 text-sm text-ink-soft">Sign in to see website leads, trial requests and short link clicks.</p>
          {ready ? <LoginForm /> : (
            <div className="rounded-xl border border-line bg-canvas p-4 text-sm text-ink-soft">
              <p className="font-semibold text-ink">Login is not set up yet</p>
              <p className="mt-1">Add <code>ADMIN_USERNAME</code>, <code>ADMIN_PASSWORD</code> (10+ characters) and <code>ADMIN_SESSION_SECRET</code> (32+ characters) to the server’s environment, then restart.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
