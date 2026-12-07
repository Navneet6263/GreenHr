'use server';

import { cookies, headers } from 'next/headers';
import { redirect } from 'next/navigation';
import {
  SESSION_COOKIE, SESSION_HOURS, adminConfigured, checkCredentials, clearLoginFailures, createSessionValue, loginLocked, recordLoginFailure,
} from '@/lib/adminAuth';

// username is sent back so the form can keep it: React clears form fields after every action.
export type LoginState = { error?: string; username?: string } | undefined;

async function clientIp(): Promise<string> {
  const h = await headers();
  return h.get('x-forwarded-for')?.split(',')[0]?.trim() || h.get('x-real-ip') || 'local';
}

export async function login(_state: LoginState, form: FormData): Promise<LoginState> {
  if (!adminConfigured()) return { error: 'Admin login is not set up on this server yet.' };
  const ip = await clientIp();
  if (loginLocked(ip)) return { error: 'Too many wrong attempts. Try again in 15 minutes.', username: String(form.get('username') ?? '').slice(0, 100) };

  const username = String(form.get('username') ?? '').slice(0, 100);
  const password = String(form.get('password') ?? '').slice(0, 200);
  if (!checkCredentials(username, password)) {
    recordLoginFailure(ip);
    return { error: 'Wrong username or password.', username };
  }

  clearLoginFailures(ip);
  (await cookies()).set(SESSION_COOKIE, createSessionValue(username.trim()), {
    httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict', path: '/admin', maxAge: SESSION_HOURS * 3600,
  });
  redirect('/admin/leads');
}

export async function logout(): Promise<void> {
  (await cookies()).delete({ name: SESSION_COOKIE, path: '/admin' });
  redirect('/admin/login');
}
