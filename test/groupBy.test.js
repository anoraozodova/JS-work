import { test } from 'node:test';
import assert from 'node:assert/strict';
import { groupBy } from '../src/groupBy.js';

test('группирует и сохраняет порядок', () => {
  const groups = groupBy([1, 2, 3, 4], (n) => (n % 2 ? 'odd' : 'even'));
  assert.deepEqual([...groups], [['odd', [1, 3]], ['even', [2, 4]]]);
});

test('пустой массив даёт пустой Map', () => {
  assert.equal(groupBy([], (x) => x).size, 0);
});
