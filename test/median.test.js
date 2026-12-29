import { test } from 'node:test';
import assert from 'node:assert/strict';
import { median } from '../src/median.js';

test('считает медиану для чётной и нечётной длины', () => {
  assert.equal(median([10, 2, 5]), 5);
  assert.equal(median([4, 1, 3, 2]), 2.5);
  assert.equal(median([]), undefined);
});

test('не меняет исходный массив', () => {
  const source = [3, 1, 2];
  median(source);
  assert.deepEqual(source, [3, 1, 2]);
});
