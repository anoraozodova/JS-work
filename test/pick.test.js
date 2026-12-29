import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pick } from '../src/pick.js';

test('оставляет только нужные поля', () => {
  const user = { id: 1, name: 'Анна', password: 'x' };
  assert.deepEqual(pick(user, ['id', 'name']), { id: 1, name: 'Анна' });
});

test('пропускает поля, которых нет', () => {
  assert.deepEqual(pick({ a: undefined }, ['a', 'b', 'toString']), { a: undefined });
});
