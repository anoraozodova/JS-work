import { test } from 'node:test';
import assert from 'node:assert/strict';
import { primesUpTo } from '../src/primesUpTo.js';

test('находит простые числа', () => {
  assert.deepEqual(primesUpTo(20), [2, 3, 5, 7, 11, 13, 17, 19]);
  assert.equal(primesUpTo(1000).length, 168);
});

test('меньше 2 простых чисел нет', () => {
  assert.deepEqual(primesUpTo(1), []);
  assert.deepEqual(primesUpTo(-5), []);
});
