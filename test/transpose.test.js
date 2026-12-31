import { test } from 'node:test';
import assert from 'node:assert/strict';
import { transpose } from '../src/transpose.js';

test('меняет строки и столбцы', () => {
  assert.deepEqual(transpose([[1, 2, 3], [4, 5, 6]]), [[1, 4], [2, 5], [3, 6]]);
  assert.deepEqual(transpose([]), []);
});

test('не принимает строки разной длины', () => {
  assert.throws(() => transpose([[1, 2], [3]]), RangeError);
});
