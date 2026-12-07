// Run: node src/lib/pt.test.ts
import assert from 'node:assert/strict';
import { PT_STATES } from './professionalTax.ts';
import { professionalTax } from './ptCalc.ts';

const state = (slug: string) => {
  const found = PT_STATES.find((item) => item.slug === slug);
  assert.ok(found, `missing state ${slug}`);
  return found;
};

// Every levying state: slabs ascending, last slab open-ended, yearly total within the ₹2,500 cap.
for (const item of PT_STATES) {
  if (!item.levies) { assert.equal(item.slabs.length, 0, `${item.slug} should have no slabs`); continue; }
  if (!item.slabs.length) continue;
  const bounds = item.slabs.map((slab) => slab.upTo);
  assert.equal(bounds[bounds.length - 1], null, `${item.slug}: last slab must be open-ended`);
  for (let i = 1; i < bounds.length - 1; i++) assert.ok((bounds[i] as number) > (bounds[i - 1] as number), `${item.slug}: slabs not ascending`);
  for (const gross of [5_000, 15_000, 30_000, 75_000, 200_000]) {
    assert.ok(professionalTax(item, gross).annual <= 2_500, `${item.slug}: ₹${gross} exceeds the ₹2,500 cap`);
  }
}

// Maharashtra: ₹200 a month, ₹300 in February → ₹2,500 a year.
assert.equal(professionalTax(state('maharashtra'), 30_000).annual, 2_500);
// Karnataka: below ₹25,000 nil; ₹25,000 and above → ₹2,500 a year.
assert.equal(professionalTax(state('karnataka'), 24_000).annual, 0);
assert.equal(professionalTax(state('karnataka'), 40_000).annual, 2_500);
// States without PT.
assert.equal(professionalTax(state('delhi'), 80_000).annual, 0);
assert.equal(professionalTax(state('uttar-pradesh'), 80_000).annual, 0);

console.log(`pt tests passed (${PT_STATES.length} states/UTs)`);
