import { test } from 'node:test';
import assert from 'node:assert/strict';
import { throttle } from '../src/throttle.js';

test('пропускает вызовы внутри интервала', (t) => {
  t.mock.timers.enable({ apis: ['Date'] });
  const calls = [];
  const log = throttle((value) => calls.push(value), 100);
  log('a');
  t.mock.timers.tick(99);
  log('b');
  t.mock.timers.tick(1);
  log('c');
  assert.deepEqual(calls, ['a', 'c']);
});
