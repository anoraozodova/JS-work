import { test } from 'node:test';
import assert from 'node:assert/strict';
import { combinations } from '../src/combinations.js';

test('выдаёт наборы нужного размера', () => {
  assert.deepEqual([...combinations(['a', 'b', 'c'], 2)], [['a', 'b'], ['a', 'c'], ['b', 'c']]);
  assert.equal([...combinations([1, 2, 3, 4, 5, 6], 3)].length, 20);
});

test('если элементов не хватает, наборов нет', () => {
  assert.deepEqual([...combinations([1], 2)], []);
});
