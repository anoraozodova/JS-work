import { test } from 'node:test';
import assert from 'node:assert/strict';
import { range } from '../src/range.js';

test('строит ряд вперёд и назад', () => {
  assert.deepEqual(range(1, 5), [1, 2, 3, 4]);
  assert.deepEqual(range(0, 7, 3), [0, 3, 6]);
  assert.deepEqual(range(3, 0, -1), [3, 2, 1]);
});

test('возвращает пустой массив, если шаг ведёт не туда', () => {
  assert.deepEqual(range(5, 1), []);
});

test('не принимает нулевой шаг', () => {
  assert.throws(() => range(0, 5, 0), RangeError);
});
