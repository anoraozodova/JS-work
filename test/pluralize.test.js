import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pluralize } from '../src/pluralize.js';

const forms = ['товар', 'товара', 'товаров'];

test('выбирает правильную форму', () => {
  for (const n of [1, 21, 101]) assert.equal(pluralize(n, forms), 'товар');
  for (const n of [2, 4, 33]) assert.equal(pluralize(n, forms), 'товара');
  for (const n of [0, 5, 20]) assert.equal(pluralize(n, forms), 'товаров');
});

test('учитывает исключения 11–14', () => {
  for (const n of [11, 12, 14, 111]) assert.equal(pluralize(n, forms), 'товаров');
});
