import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

// Admin login (/admin/auth) for the leads inbox, trial requests and short links. One username + password from env, and a signed, httpOnly session cookie.
// No user table is needed, so the website's DB login keeps only the rights listed in sql/*.sql.

export const SESSION_COOKIE = 'ghr_admin';
export const SESSION_HOURS = 8;

const env = () => ({
  username: process.env.ADMIN_USERNAME?.trim() ?? '',
  password: process.env.ADMIN_PASSWORD ?? '',
  secret: process.env.ADMIN_SESSION_SECRET ?? '',
});

/** Login stays switched off until all three values are set and strong enough. */
export function adminConfigured(): boolean {
  const { username, password, secret } = env();
  return username.length > 0 && password.length >= 10 && secret.length >= 32;
}

const sign = (payload: string) => createHmac('sha256', env().secret).update(payload).digest('base64url');
const digest = (value: string) => createHash('sha256').update(value).digest();
/** Constant-time compare that also hides the length of the real value. */
const same = (a: string, b: string) => timingSafeEqual(digest(a), digest(b));

export function checkCredentials(username: string, password: string): boolean {
  if (!adminConfigured()) return false;
  const real = env();
  // Evaluate both, so a wrong username takes as long as a wrong password.
  const userOk = same(username.trim().toLowerCase(), real.username.toLowerCase());
  const passOk = same(password, real.password);
  return userOk && passOk;
}

export function createSessionValue(username: string): string {
  const payload = Buffer.from(JSON.stringify({ u: username, exp: Date.now() + SESSION_HOURS * 3_600_000 })).toString('base64url');
  return `${payload}.${sign(payload)}`;
}

export function readSessionValue(value: string | undefined): { username: string } | null {
  if (!value || !adminConfigured()) return null;
  const [payload, signature] = value.split('.');
  if (!payload || !signature || !same(signature, sign(payload))) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString()) as { u?: unknown; exp?: unknown };
    if (typeof data.u !== 'string' || typeof data.exp !== 'number' || data.exp < Date.now()) return null;
    return { username: data.u };
  } catch {
    return null;
  }
}

export async function getAdmin(): Promise<{ username: string } | null> {
  return readSessionValue((await cookies()).get(SESSION_COOKIE)?.value);
}

/** Call at the top of every admin page. Sends anyone without a valid session to the login page. */
export async function requireAdmin(): Promise<{ username: string }> {
  const admin = await getAdmin();
  if (!admin) redirect('/admin/auth');
  return admin;
}

// Failed logins: 5 per IP, and 30 across all IPs (the IP comes from a header that can be faked), within 15 minutes.
// In memory, which is enough for a single server process.
const failures = new Map<string, { count: number; until: number }>();
const WINDOW_MS = 15 * 60_000;
const ALL = '*';

function tooMany(key: string, limit: number): boolean {
  const entry = failures.get(key);
  if (!entry) return false;
  if (entry.until < Date.now()) { failures.delete(key); return false; }
  return entry.count >= limit;
}

function bump(key: string): void {
  const entry = failures.get(key);
  if (!entry || entry.until < Date.now()) failures.set(key, { count: 1, until: Date.now() + WINDOW_MS });
  else entry.count += 1;
}

export const loginLocked = (ip: string) => tooMany(ip, 5) || tooMany(ALL, 30);

export function recordLoginFailure(ip: string): void {
  bump(ip);
  bump(ALL);
}

export const clearLoginFailures = (ip: string) => failures.delete(ip);
