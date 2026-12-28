import { test } from 'node:test';
import assert from 'node:assert/strict';
import { flatten } from '../src/flatten.js';

test('раскрывает вложенность и сохраняет порядок', () => {
  assert.deepEqual(flatten([1, [2, [3, [4]], 5], [], 6]), [1, 2, 3, 4, 5, 6]);
});

test('не меняет исходный массив', () => {
  const source = [1, [2]];
  flatten(source);
  assert.deepEqual(source, [1, [2]]);
});
