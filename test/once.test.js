import { test } from 'node:test';
import assert from 'node:assert/strict';
import { once } from '../src/once.js';

test('вызывает функцию один раз', () => {
  let calls = 0;
  const init = once((name) => `${name}-${++calls}`);
  assert.equal(init('a'), 'a-1');
  assert.equal(init('b'), 'a-1');
});

test('после ошибки можно попробовать снова', () => {
  let calls = 0;
  const init = once(() => {
    if (++calls === 1) throw new Error('сбой');
    return 'ок';
  });
  assert.throws(init, /сбой/);
  assert.equal(init(), 'ок');
});
