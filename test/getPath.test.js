import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getPath } from '../src/getPath.js';

const data = { user: { tags: ['js', 'css'], age: 0, city: null } };

test('достаёт вложенные значения', () => {
  assert.equal(getPath(data, 'user.tags.1'), 'css');
  assert.equal(getPath(data, 'user.age', 18), 0);
  assert.equal(getPath(data, 'user.city', 'нет'), null);
});

test('возвращает fallback, если пути нет', () => {
  assert.equal(getPath(data, 'user.city.name', 'нет'), 'нет');
  assert.equal(getPath(data, 'a.b'), undefined);
});
