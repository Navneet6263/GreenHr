// node src/lib/shortLinks.test.ts: short link names, destinations, devices and click sources.
import assert from 'node:assert/strict';
import { buildTarget, cleanSlug, deviceOf, isgdAlias, ownLandingPage, randomSlug, referrerHost, validSlug, visitorKey } from './shortLinks.ts';

// Short names
assert.equal(cleanSlug('  Payroll LinkedIn_Dec!! '), 'payroll-linkedin-dec');
assert.equal(cleanSlug('--a--b--'), 'a-b');
assert.equal(cleanSlug('हिंदी'), '');
assert.ok(cleanSlug('x'.repeat(80)).length <= 40);
assert.ok(validSlug('demo') && validSlug('a') && validSlug('payroll-2026'));
assert.ok(!validSlug('') && !validSlug('-demo') && !validSlug('demo-') && !validSlug('Demo') && !validSlug('a b'));
for (let i = 0; i < 50; i += 1) assert.match(randomSlug(), /^[a-hjkmnp-z2-9]{6}$/);

// is.gd names
assert.equal(isgdAlias('noida-driver-jobs'), 'noida_driver_jobs');
assert.equal(isgdAlias('demo'), null, 'is.gd needs 5+ characters');
assert.equal(isgdAlias('a'.repeat(28) + '-bcd'), 'a'.repeat(28) + '_b');
assert.match(isgdAlias('eztwub')!, /^[a-z0-9_]{5,30}$/);

// Destinations
const plain = buildTarget('https://www.greenhr.in/features/payroll-software');
assert.deepEqual(plain, { url: 'https://www.greenhr.in/features/payroll-software' });
const tagged = buildTarget('www.greenhr.in/pf-calculator', { source: 'LinkedIn', medium: 'post', campaign: 'PF Dec' });
assert.deepEqual(tagged, { url: 'https://www.greenhr.in/pf-calculator?utm_source=linkedin&utm_medium=post&utm_campaign=pf_dec' });
// Tags already on the URL are kept as they are.
assert.deepEqual(buildTarget('https://www.greenhr.in/?utm_source=qr', { source: 'linkedin' }), { url: 'https://www.greenhr.in/?utm_source=qr' });
// Bare domain goes straight to www (no extra redirect).
assert.deepEqual(buildTarget('https://greenhr.in/contact'), { url: 'https://www.greenhr.in/contact' });
assert.deepEqual(buildTarget('https://play.google.com/store/apps/details?id=x'), { url: 'https://play.google.com/store/apps/details?id=x' });
assert.ok('error' in buildTarget('javascript:alert(1)'));
assert.ok('error' in buildTarget('ftp://example.com/file'));
assert.ok('error' in buildTarget('https://www.greenhr.in/go/demo'), 'no link to another short link');
assert.ok('error' in buildTarget('not a url at all'));
assert.ok('error' in buildTarget(`https://www.greenhr.in/?q=${'a'.repeat(1000)}`));

// Landing page match for leads (what the website saves: path + query).
assert.equal(ownLandingPage('https://www.greenhr.in/pf-calculator?utm_source=linkedin'), '/pf-calculator?utm_source=linkedin');
assert.equal(ownLandingPage('https://play.google.com/store'), null);

// Devices and bots
const iphone = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1';
const android = 'Mozilla/5.0 (Linux; Android 14; SM-A146B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36';
const tablet = 'Mozilla/5.0 (Linux; Android 13; SM-X200) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';
const windows = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';
const linkedinApp = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 [LinkedInApp]/9.30';
assert.equal(deviceOf(iphone), 'mobile');
assert.equal(deviceOf(android), 'mobile');
assert.equal(deviceOf(tablet), 'tablet');
assert.equal(deviceOf(windows), 'desktop');
assert.equal(deviceOf(linkedinApp), 'mobile', 'LinkedIn in-app browser is a real person');
for (const bot of ['WhatsApp/2.23.20.0 A', 'LinkedInBot/1.0 (compatible; Mozilla/5.0)', 'facebookexternalhit/1.1', 'Mozilla/5.0 (compatible; Googlebot/2.1)',
  'TelegramBot (like TwitterBot)', 'Slackbot-LinkExpanding 1.0', 'curl/8.4.0', '']) assert.equal(deviceOf(bot), 'bot', bot);

// Click sources
assert.equal(referrerHost('https://www.linkedin.com/feed/'), 'www.linkedin.com');
assert.equal(referrerHost('https://www.greenhr.in/tools'), null);
assert.equal(referrerHost('nonsense'), null);
assert.equal(referrerHost(null), null);

// Unique people key: stable, 32 hex characters, does not contain the IP.
const key = visitorKey('49.36.1.2', iphone, 'secret');
assert.match(key, /^[0-9a-f]{32}$/);
assert.equal(key, visitorKey('49.36.1.2', iphone, 'secret'));
assert.notEqual(key, visitorKey('49.36.1.3', iphone, 'secret'));

console.log('✔ short links: names, destinations, devices, sources');
