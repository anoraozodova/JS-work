import { test } from 'node:test';
import assert from 'node:assert/strict';
import { movingAverage } from '../src/movingAverage.js';

test('считает среднее в окне', () => {
  assert.deepEqual(movingAverage([1, 2, 3, 4, 8], 3), [2, 3, 5]);
  assert.deepEqual(movingAverage([1, 2], 3), []);
});

test('не принимает неверный размер окна', () => {
  assert.throws(() => movingAverage([1], 0), RangeError);
});
