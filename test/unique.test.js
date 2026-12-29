import { test } from 'node:test';
import assert from 'node:assert/strict';
import { unique } from '../src/unique.js';

test('убирает повторы', () => {
  assert.deepEqual(unique([3, 1, 3, 2, 1]), [3, 1, 2]);
});

test('сравнивает объекты по ключу', () => {
  const users = [{ id: 1, name: 'A' }, { id: 2, name: 'B' }, { id: 1, name: 'C' }];
  assert.deepEqual(unique(users, (u) => u.id).map((u) => u.name), ['A', 'B']);
});
