import { test } from 'node:test';
import assert from 'node:assert/strict';
import { omit } from '../src/omit.js';

test('убирает поля и не меняет исходный объект', () => {
  const user = { id: 1, name: 'Анна', password: 'x' };
  assert.deepEqual(omit(user, ['password', 'missing']), { id: 1, name: 'Анна' });
  assert.equal(user.password, 'x');
});
