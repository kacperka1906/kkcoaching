import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { londonDateKey, isOfferActive, activeOfferIds } from '../src/lib/promotions.mjs';
const offers = JSON.parse(fs.readFileSync(new URL('../src/data/promotions.json', import.meta.url), 'utf8')).offers;
const permanent = ['free-7-day-kk-coaching-trial','october-2026-free-pt-taster'].sort();
test('Permanent offers survive campaign retirement', () => {
  assert.deepEqual(offers.map(o => o.id).sort(), permanent);
  for (const date of ['2026-11-30T23:59:59Z','2026-12-01T00:00:00Z','2027-07-01T12:00:00Z']) assert.deepEqual(activeOfferIds(offers,new Date(date)),permanent);
});
test('Generic London expiry remains correct', () => {
  const offer = {enabled:true,startDate:'2026-10-01',endDate:'2026-10-31',autoDisableAfterEndDate:true};
  assert.equal(londonDateKey(new Date('2026-09-30T23:00:00Z')),'2026-10-01');
  assert.equal(isOfferActive(offer,new Date('2026-10-31T23:59:59Z')),true);
  assert.equal(isOfferActive(offer,new Date('2026-11-01T00:00:00Z')),false);
});
