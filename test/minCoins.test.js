import { test } from 'node:test';
import assert from 'node:assert/strict';
import { minCoins } from '../src/minCoins.js';

test('находит лучший вариант, а не жадный', () => {
  assert.equal(minCoins([1, 3, 4], 6), 2);
  assert.equal(minCoins([1, 2, 5], 11), 3);
});

test('обрабатывает ноль и невозможную сумму', () => {
  assert.equal(minCoins([5], 0), 0);
  assert.equal(minCoins([2], 3), -1);
});
