import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spiral } from '../src/spiral.js';

test('обходит матрицу по спирали', () => {
  assert.deepEqual(spiral([[1, 2, 3], [8, 9, 4], [7, 6, 5]]), [1, 2, 3, 4, 5, 6, 7, 8, 9]);
  assert.deepEqual(spiral([[1, 2, 3, 4], [8, 7, 6, 5]]), [1, 2, 3, 4, 5, 6, 7, 8]);
});

test('работает с одной строкой, столбцом и пустой матрицей', () => {
  assert.deepEqual(spiral([[1, 2, 3]]), [1, 2, 3]);
  assert.deepEqual(spiral([[1], [2], [3]]), [1, 2, 3]);
  assert.deepEqual(spiral([]), []);
});
