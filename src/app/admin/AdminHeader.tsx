import Link from 'next/link';
import { LogOut } from 'lucide-react';
import { Logo } from '@/components/Logo';
import { logout } from './actions';

const TABS = [
  { href: '/admin/leads', key: 'leads', label: 'Demo leads' },
  { href: '/admin/trials', key: 'trials', label: 'Trial requests' },
  { href: '/admin/links', key: 'links', label: 'Short links' },
] as const;

export function AdminHeader({ active, username }: { active: (typeof TABS)[number]['key']; username: string }) {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-4 sm:gap-6">
          <Logo height={24} />
          <nav aria-label="Admin" className="flex gap-1 overflow-x-auto">
            {TABS.map((tab) => (
              <Link key={tab.key} href={tab.href} aria-current={tab.key === active ? 'page' : undefined}
                className={`rounded-lg px-2.5 py-1.5 text-sm font-medium whitespace-nowrap transition sm:px-3 ${tab.key === active ? 'bg-brand-soft text-brand' : 'text-ink-soft hover:text-ink'}`}>
                {tab.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <span className="hidden text-ink-soft md:inline">{username}</span>
          <form action={logout}>
            <button type="submit" className="btn-ghost" aria-label="Sign out"><LogOut className="h-4 w-4 sm:mr-1.5" aria-hidden /><span className="hidden sm:inline">Sign out</span></button>
          </form>
        </div>
      </div>
    </header>
  );
}
