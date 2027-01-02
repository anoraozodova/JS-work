import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formatBytes } from '../src/formatBytes.js';

test('подбирает единицу', () => {
  assert.equal(formatBytes(0), '0 Б');
  assert.equal(formatBytes(1023), '1023 Б');
  assert.equal(formatBytes(1536), '1,5 КБ');
  assert.equal(formatBytes(5 * 1024 ** 3), '5 ГБ');
});

test('не показывает 1024 КБ вместо 1 МБ', () => {
  assert.equal(formatBytes(1024 ** 2 - 1), '1 МБ');
});

test('не принимает отрицательный размер', () => {
  assert.throws(() => formatBytes(-1), RangeError);
});
