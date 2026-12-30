import { test } from 'node:test';
import assert from 'node:assert/strict';
import { shuffle } from '../src/shuffle.js';

test('сохраняет все элементы и исходный массив', () => {
  const source = [1, 2, 3, 4, 5];
  assert.deepEqual(shuffle(source).sort(), [1, 2, 3, 4, 5]);
  assert.deepEqual(source, [1, 2, 3, 4, 5]);
});

test('порядок зависит от переданного random', () => {
  assert.deepEqual(shuffle([1, 2, 3], () => 0), [2, 3, 1]);
});
