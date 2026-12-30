import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sortBy } from '../src/sortBy.js';

test('сортирует по числу в обе стороны', () => {
  const items = [{ n: 10 }, { n: 2 }, { n: 5 }];
  assert.deepEqual(sortBy(items, (x) => x.n).map((x) => x.n), [2, 5, 10]);
  assert.deepEqual(sortBy(items, (x) => x.n, { desc: true }).map((x) => x.n), [10, 5, 2]);
  assert.equal(items[0].n, 10);
});

test('ставит ё рядом с е, а «файл 2» перед «файл 10»', () => {
  assert.deepEqual(sortBy(['жук', 'ёж', 'ель'], (x) => x), ['ёж', 'ель', 'жук']);
  assert.deepEqual(sortBy(['файл 10', 'файл 2'], (x) => x), ['файл 2', 'файл 10']);
});
