import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { londonDateKey, isOfferActive, activeOfferIds } from '../src/lib/promotions.mjs';
const offers = JSON.parse(fs.readFileSync(new URL('../src/data/promotions.json', import.meta.url), 'utf8')).offers;
const permanent = ['free-7-day-kk-coaching-trial','october-2026-free-pt-taster'].sort();
test('Permanent offers survive campaign retirement', () => {
  assert.ok(offers.every(o => !/^(winter-kickstart-2026|october-2026-20-off-everything|moja-kolej-2027)/.test(o.id)));
  for (const date of ['2026-11-30T23:59:59Z','2026-12-01T00:00:00Z','2027-07-01T12:00:00Z']) assert.deepEqual(activeOfferIds(offers.filter(o => permanent.includes(o.id)),new Date(date)),permanent);
});
test('Generic London expiry remains correct', () => {
  const offer = {enabled:true,startDate:'2026-10-01',endDate:'2026-10-31',autoDisableAfterEndDate:true};
  assert.equal(londonDateKey(new Date('2026-09-30T23:00:00Z')),'2026-10-01');
  assert.equal(isOfferActive(offer,new Date('2026-10-31T23:59:59Z')),true);
  assert.equal(isOfferActive(offer,new Date('2026-11-01T00:00:00Z')),false);
});

test('London spring and autumn clock changes preserve inclusive calendar dates', () => {
  for (const [instant, date] of [
    ['2026-03-29T00:59:59Z', '2026-03-29'], ['2026-03-29T01:00:00Z', '2026-03-29'],
    ['2026-09-30T22:59:59Z', '2026-09-30'], ['2026-09-30T23:00:00Z', '2026-10-01'],
    ['2026-10-25T00:30:00Z', '2026-10-25'], ['2026-10-25T01:30:00Z', '2026-10-25']
  ]) {
    const now = new Date(instant);
    assert.equal(londonDateKey(now), date);
    assert.equal(isOfferActive({ enabled: true, startDate: date, endDate: date, autoDisableAfterEndDate: true }, now), true);
    assert.equal(isOfferActive({ enabled: false }, now), false);
  }
});

test('retired application and seasonal rebuild triggers are absent', () => {
  for (const file of ['netlify/functions/moja-kolej-2027.js', 'netlify/functions/promotion-refresh.js',
    '.github/workflows/winter-promotion-refresh.yml', 'dist/pl/moja-kolej-2027/index.html']) {
    assert.equal(fs.existsSync(new URL('../' + file, import.meta.url)), false, file);
  }
  assert.doesNotMatch(fs.readFileSync(new URL('../netlify.toml', import.meta.url), 'utf8'), /promotion-refresh/);
});
