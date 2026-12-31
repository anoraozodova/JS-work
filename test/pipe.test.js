import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pipe } from '../src/pipe.js';

test('вызывает функции слева направо', () => {
  const run = pipe((n) => n + 1, (n) => n * 2, String);
  assert.equal(run(3), '8');
});

test('без функций возвращает значение как есть', () => {
  assert.equal(pipe()(5), 5);
});
