// Shared protection for the public form APIs (/api/leads, /api/trial).

/** True when the post came from this site's own pages (or a client that sends no Origin, like curl). */
export function sameOrigin(request: Request): boolean {
  const origin = request.headers.get('origin');
  const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host');
  if (!origin || !host) return true;
  try { return new URL(origin).host === host; } catch { return false; }
}

/** Visitor IP. nginx is set to overwrite X-Forwarded-For with the real address (see docs/deploy.md). */
export const clientIp = (request: Request) =>
  (request.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || request.headers.get('x-real-ip') || 'unknown';

/** In-memory sliding window: at most `max` hits per IP per `windowMs`, per server process. */
export function rateLimiter(max: number, windowMs: number) {
  const hits = new Map<string, number[]>();
  return (ip: string): boolean => {
    const now = Date.now();
    const recent = (hits.get(ip) ?? []).filter((time) => now - time < windowMs);
    recent.push(now);
    hits.set(ip, recent);
    if (hits.size > 5_000) hits.clear();
    return recent.length > max;
  };
}
