import { test } from 'node:test';
import assert from 'node:assert/strict';
import { LruCache } from '../src/LruCache.js';

test('удаляет давно не использованную запись', () => {
  const cache = new LruCache(2);
  cache.set('a', 1).set('b', 2);
  cache.get('a');
  cache.set('c', 3);
  assert.equal(cache.has('b'), false);
  assert.equal(cache.get('a'), 1);
  assert.equal(cache.size, 2);
});

test('обновление записи не увеличивает размер', () => {
  const cache = new LruCache(2).set('a', 1).set('a', 2);
  assert.equal(cache.get('a'), 2);
  assert.equal(cache.size, 1);
});
