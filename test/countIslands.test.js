import { test } from 'node:test';
import assert from 'node:assert/strict';
import { countIslands } from '../src/countIslands.js';

test('считает отдельные острова', () => {
  assert.equal(countIslands([
    [1, 1, 0, 0],
    [0, 1, 0, 1],
    [0, 0, 1, 1],
    [1, 0, 0, 0],
  ]), 3);
});

test('по диагонали клетки не соединяются', () => {
  assert.equal(countIslands([[1, 0], [0, 1]]), 2);
  assert.equal(countIslands([]), 0);
});
