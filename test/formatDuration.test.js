import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formatDuration } from '../src/formatDuration.js';

test('показывает минуты и часы', () => {
  assert.equal(formatDuration(0), '0:00');
  assert.equal(formatDuration(65.9), '1:05');
  assert.equal(formatDuration(3600), '1:00:00');
  assert.equal(formatDuration(36_125), '10:02:05');
});

test('не принимает отрицательное время', () => {
  assert.throws(() => formatDuration(-1), RangeError);
});
