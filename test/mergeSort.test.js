import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mergeSort } from '../src/mergeSort.js';

test('сортирует копию массива', () => {
  const source = [5, 1, 4, 1, 10, -2];
  assert.deepEqual(mergeSort(source), [-2, 1, 1, 4, 5, 10]);
  assert.deepEqual(source, [5, 1, 4, 1, 10, -2]);
  assert.deepEqual(mergeSort([]), []);
});

test('сохраняет порядок равных элементов', () => {
  const items = [{ k: 2, v: 'a' }, { k: 1, v: 'b' }, { k: 2, v: 'c' }, { k: 1, v: 'd' }];
  assert.equal(mergeSort(items, (a, b) => a.k - b.k).map((x) => x.v).join(''), 'bdac');
});
