// node src/lib/trial.test.ts: free-trial form validation and booking dates.
import assert from 'node:assert/strict';
import { addDays, bookableDates, isSunday, istToday, validateTrial } from './trialOptions.ts';

const lists = { industries: ['Manufacturing', 'Other'], states: ['Uttar Pradesh', 'Maharashtra'], modules: ['Payroll Software', 'Leave Management'] };
// Monday 7 Dec 2026, 10:00 IST.
const NOW = Date.parse('2026-12-07T04:30:00Z');

assert.equal(istToday(NOW), '2026-12-07');
// 23:00 IST is still the same India date even though UTC is behind.
assert.equal(istToday(Date.parse('2026-12-07T17:00:00Z')), '2026-12-07');
assert.equal(istToday(Date.parse('2026-12-07T19:00:00Z')), '2026-12-08');
assert.equal(addDays('2026-12-31', 1), '2027-01-01');

const dates = bookableDates(NOW);
assert.equal(dates[0], '2026-12-08', 'booking starts tomorrow');
assert.ok(dates.every((iso) => !isSunday(iso)), 'no Sundays');
assert.ok(!dates.includes('2026-12-13'), '13 Dec 2026 is a Sunday');
assert.ok(dates.length === 18, `21 days minus 3 Sundays, got ${dates.length}`);

const good = {
  company: 'Acme Tools', industry: 'Manufacturing', employees: '51-200', city: 'Noida', state: 'Uttar Pradesh', website: 'acme.in',
  name: 'Asha Verma', email: 'Asha@Acme.in', phone: '098765 43210', modules: ['Payroll Software', 'Not a module'],
  preferredDate: '2026-12-09', preferredSlot: '11:00-12:00', callLanguage: 'hi', consent: true,
};

const ok = validateTrial(good, lists, NOW);
assert.ok('trial' in ok, JSON.stringify(ok));
if ('trial' in ok) {
  assert.equal(ok.trial.phone, '+919876543210');
  assert.equal(ok.trial.email, 'asha@acme.in');
  assert.equal(ok.trial.website, 'https://acme.in');
  assert.deepEqual(ok.trial.modules, ['Payroll Software'], 'unknown modules dropped');
  assert.equal(ok.trial.callLanguage, 'hi');
}

const fails = (change: Record<string, unknown>, field: string) => {
  const result = validateTrial({ ...good, ...change }, lists, NOW);
  assert.deepEqual(result, { error: field }, `${JSON.stringify(change)} should fail on ${field}`);
};
fails({ company: 'A' }, 'company');
fails({ industry: 'Banking' }, 'industry');
fails({ employees: '5000' }, 'employees');
fails({ state: 'Atlantis' }, 'state');
fails({ email: 'not-an-email' }, 'email');
fails({ phone: '12345' }, 'phone');
fails({ phone: '9999999999' }, 'phone');
fails({ modules: ['Nope'] }, 'modules');
fails({ preferredDate: '2026-12-07' }, 'preferredDate'); // today: too soon
fails({ preferredDate: '2026-12-13' }, 'preferredDate'); // Sunday
fails({ preferredDate: '2027-02-01' }, 'preferredDate'); // too far
fails({ preferredSlot: '09:00-10:00' }, 'preferredSlot');
fails({ consent: 'yes' }, 'consent');

console.log(`trial tests passed (${dates.length} bookable dates)`);
