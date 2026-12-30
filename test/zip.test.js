import { test } from 'node:test';
import assert from 'node:assert/strict';
import { zip } from '../src/zip.js';

test('соединяет массивы по индексу', () => {
  assert.deepEqual(zip(['a', 'b'], [1, 2]), [['a', 1], ['b', 2]]);
});

test('останавливается на самом коротком', () => {
  assert.deepEqual(zip([1, 2, 3], ['x']), [[1, 'x']]);
  assert.deepEqual(zip(), []);
});
