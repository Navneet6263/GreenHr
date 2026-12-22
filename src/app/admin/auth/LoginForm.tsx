'use client';

import { useActionState } from 'react';
import { LockKeyhole } from 'lucide-react';
import { login } from '../actions';

export function LoginForm() {
  const [state, action, pending] = useActionState(login, undefined);
  return (
    <form action={action} className="space-y-4">
      <label className="block">
        <span className="text-sm font-medium text-ink">Username</span>
        <input name="username" required autoComplete="username" autoFocus={!state?.username} defaultValue={state?.username}
          className="mt-1.5 w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-ink outline-none focus:border-brand focus:ring-2 focus:ring-brand/20" />
      </label>
      <label className="block">
        <span className="text-sm font-medium text-ink">Password</span>
        <input name="password" type="password" required autoComplete="current-password" autoFocus={Boolean(state?.username)}
          className="mt-1.5 w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-ink outline-none focus:border-brand focus:ring-2 focus:ring-brand/20" />
      </label>
      {state?.error && <p role="alert" className="rounded-lg bg-accent-soft px-3 py-2 text-sm text-accent">{state.error}</p>}
      <button type="submit" disabled={pending} className="btn-primary w-full justify-center py-3 disabled:opacity-60">
        <LockKeyhole className="mr-2 h-4 w-4" aria-hidden />{pending ? 'Signing in…' : 'Sign in'}
      </button>
    </form>
  );
}
