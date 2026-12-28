import { test } from 'node:test';
import assert from 'node:assert/strict';
import { debounce } from '../src/debounce.js';

test('срабатывает один раз с последними аргументами', (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const calls = [];
  const save = debounce((value) => calls.push(value), 100);
  save('a');
  t.mock.timers.tick(50);
  save('b');
  t.mock.timers.tick(99);
  assert.deepEqual(calls, []);
  t.mock.timers.tick(1);
  assert.deepEqual(calls, ['b']);
});

test('cancel отменяет вызов', (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  let count = 0;
  const run = debounce(() => count++, 100);
  run();
  run.cancel();
  t.mock.timers.tick(200);
  assert.equal(count, 0);
});
