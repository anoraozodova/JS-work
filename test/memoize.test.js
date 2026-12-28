import { test } from 'node:test';
import assert from 'node:assert/strict';
import { memoize } from '../src/memoize.js';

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
