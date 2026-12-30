import { test } from 'node:test';
import assert from 'node:assert/strict';
import { memoize } from '../src/memoize.js';
import { LruCache } from '../src/LruCache.js';

test('не считает повторно для того же аргумента', () => {
  let calls = 0;
  const square = memoize((n) => {
    calls++;
    return n * n;
  });
  assert.equal(square(4), 16);
  assert.equal(square(4), 16);
  assert.equal(calls, 1);
});

test('запоминает и undefined', () => {
  let calls = 0;
  const noop = memoize(() => void calls++);
  noop(1);
  noop(1);
  assert.equal(calls, 1);
});

test('работает с кешем ограниченного размера', () => {
  let calls = 0;
  const double = memoize((n) => {
    calls++;
    return n * 2;
  }, new LruCache(1));
  double(1);
  double(2);
  assert.equal(double(1), 2);
  assert.equal(calls, 3);
});
