import { test } from 'node:test';
import assert from 'node:assert/strict';
import { partition } from '../src/partition.js';

test('делит элементы по условию', () => {
  assert.deepEqual(partition([1, 2, 3, 4], (n) => n > 2), [[3, 4], [1, 2]]);
  assert.deepEqual(partition([], Boolean), [[], []]);
});
