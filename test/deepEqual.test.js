import { test } from 'node:test';
import assert from 'node:assert/strict';
import { deepEqual } from '../src/deepEqual.js';

test('сравнивает вложенные данные', () => {
  assert.equal(deepEqual({ a: [1, { b: 2 }] }, { a: [1, { b: 2 }] }), true);
  assert.equal(deepEqual({ a: [1, { b: 2 }] }, { a: [1, { b: 3 }] }), false);
  assert.equal(deepEqual(NaN, NaN), true);
});

test('различает похожие значения', () => {
  assert.equal(deepEqual([], {}), false);
  assert.equal(deepEqual(null, {}), false);
  assert.equal(deepEqual({ a: undefined }, { b: undefined }), false);
});

test('сравнивает даты по времени', () => {
  assert.equal(deepEqual(new Date(0), new Date(0)), true);
  assert.equal(deepEqual(new Date(0), new Date(1)), false);
  assert.equal(deepEqual(new Date(0), {}), false);
});
