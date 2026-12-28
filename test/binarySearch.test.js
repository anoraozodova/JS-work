import { test } from 'node:test';
import assert from 'node:assert/strict';
import { binarySearch } from '../src/binarySearch.js';

test('находит каждый элемент', () => {
  const list = [1, 3, 5, 8, 13, 21];
  list.forEach((n, i) => assert.equal(binarySearch(list, n), i));
});

test('возвращает -1, если элемента нет', () => {
  assert.equal(binarySearch([1, 3, 5], 4), -1);
  assert.equal(binarySearch([], 1), -1);
});
