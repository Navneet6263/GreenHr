// Run: node src/lib/locations/locations.test.ts
// Guards the location pages against broken links, missing photos and near-duplicate (doorway-style) content.
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { NE_CITIES, NE_STATES } from './north-east.ts';
import { PHOTOS } from './photos.ts';
import { WS_CITIES, WS_STATES } from './west-south.ts';

const STATES = [...WS_STATES, ...NE_STATES];
const CITIES = [...WS_CITIES, ...NE_CITIES];
const FEATURES = new Set(['payroll-software', 'face-recognition-attendance', 'geo-fencing-attendance', 'attendance-management-software', 'leave-management-system',
  'statutory-compliance-software', 'performance-management-system', 'field-employee-tracking-app', 'recruitment-onboarding-software', 'employee-self-service-portal', 'core-hr-software']);
const stateSlugs = new Set(STATES.map((item) => item.slug));
const citySlugs = new Set(CITIES.map((item) => item.slug));
const words = (text: string) => text.split(/\s+/).filter(Boolean).length;
const missingPhotos: string[] = [];

assert.equal(stateSlugs.size, STATES.length, 'duplicate state slug');
assert.equal(citySlugs.size, CITIES.length, 'duplicate city slug');

for (const state of STATES) {
  assert.equal(state.faqs.length, 3, `${state.slug}: needs 3 FAQs`);
  assert.ok(words(state.intro) >= 50, `${state.slug}: intro too short (${words(state.intro)} words)`);
  assert.ok(state.nativeTitle && state.nativeText, `${state.slug}: native text missing`);
  if (!PHOTOS[state.photo] || !existsSync(`public${PHOTOS[state.photo].src}`)) missingPhotos.push(`state ${state.slug} → ${state.photo}`);
}

for (const city of CITIES) {
  assert.ok(stateSlugs.has(city.state), `${city.slug}: unknown state ${city.state}`);
  assert.equal(city.challenges.length, 3, `${city.slug}: needs 3 challenges`);
  assert.equal(new Set(city.challenges.map((item) => item.feature)).size, 3, `${city.slug}: challenges must use 3 different features`);
  for (const challenge of city.challenges) assert.ok(FEATURES.has(challenge.feature), `${city.slug}: bad feature ${challenge.feature}`);
  for (const slug of city.nearby) assert.ok(citySlugs.has(slug) && slug !== city.slug, `${city.slug}: bad nearby ${slug}`);
  assert.equal(city.faqs.length, 3, `${city.slug}: needs 3 FAQs`);
  assert.ok(words(city.intro) >= 45, `${city.slug}: intro too short (${words(city.intro)} words)`);
  if (!PHOTOS[city.slug] || !existsSync(`public${PHOTOS[city.slug].src}`)) missingPhotos.push(`city ${city.slug}`);
}

// Near-duplicate check: Jaccard similarity of 3-word shingles across every pair of intros.
const shingles = (text: string) => {
  const list = text.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(Boolean);
  return new Set(list.slice(0, -2).map((_, i) => list.slice(i, i + 3).join(' ')));
};
const pages = [...STATES.map((item) => ({ id: item.slug, text: [item.intro, ...item.faqs.map((faq) => faq.a)].join(' ') })),
  ...CITIES.map((item) => ({ id: item.slug, text: [item.intro, ...item.challenges.map((c) => c.text), ...item.faqs.map((faq) => faq.a)].join(' ') }))];
let worst = { pair: '', score: 0 };
for (let i = 0; i < pages.length; i++) for (let j = i + 1; j < pages.length; j++) {
  const a = shingles(pages[i].text), b = shingles(pages[j].text);
  const shared = [...a].filter((item) => b.has(item)).length;
  const score = shared / (a.size + b.size - shared);
  if (score > worst.score) worst = { pair: `${pages[i].id} ~ ${pages[j].id}`, score };
}
assert.ok(worst.score < 0.15, `near-duplicate content: ${worst.pair} (${worst.score.toFixed(2)})`);

console.log(`locations ok: ${STATES.length} states, ${CITIES.length} cities, most similar pair ${worst.pair} = ${worst.score.toFixed(3)}`);
if (missingPhotos.length) console.log('missing photos:', missingPhotos.join(', '));
