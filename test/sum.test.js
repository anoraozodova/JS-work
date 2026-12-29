import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sum } from '../src/sum.js';

test('складывает числа', () => {
  assert.equal(sum([1, 2, 3]), 6);
  assert.equal(sum([]), 0);
});

test('считает стоимость корзины', () => {
  const cart = [{ price: 100, count: 2 }, { price: 50, count: 1 }];
  assert.equal(sum(cart, (item) => item.price * item.count), 250);
});
