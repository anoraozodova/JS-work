import { test } from 'node:test';
import assert from 'node:assert/strict';
import { maxSubarray } from '../src/maxSubarray.js';

test('находит лучший отрезок', () => {
  assert.equal(maxSubarray([-2, 1, -3, 4, -1, 2, 1, -5, 4]), 6);
});

test('работает с отрицательными числами и пустым массивом', () => {
  assert.equal(maxSubarray([-3, -1, -2]), -1);
  assert.equal(maxSubarray([]), 0);
});
