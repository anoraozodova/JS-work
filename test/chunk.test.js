import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chunk } from '../src/chunk.js';

test('делит массив, последняя часть может быть короче', () => {
  assert.deepEqual(chunk([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]]);
  assert.deepEqual(chunk([], 3), []);
});

test('не принимает неверный размер', () => {
  assert.throws(() => chunk([1], 0), RangeError);
});
