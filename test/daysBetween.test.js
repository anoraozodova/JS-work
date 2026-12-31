import { test } from 'node:test';
import assert from 'node:assert/strict';
import { daysBetween } from '../src/daysBetween.js';

test('считает дни, учитывая високосный год', () => {
  assert.equal(daysBetween('2026-12-31', '2027-01-01'), 1);
  assert.equal(daysBetween('2028-02-28', '2028-03-01'), 2);
  assert.equal(daysBetween('2026-01-10', '2026-01-01'), -9);
});

test('не принимает неправильную дату', () => {
  assert.throws(() => daysBetween('2026-02-30', '2026-03-01'), RangeError);
  assert.throws(() => daysBetween('завтра', '2026-03-01'), RangeError);
});
