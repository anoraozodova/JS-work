import { test } from 'node:test';
import assert from 'node:assert/strict';
import { permutations } from '../src/permutations.js';

test('выдаёт все перестановки', () => {
  assert.deepEqual([...permutations([1, 2, 3])].map((p) => p.join('')),
    ['123', '132', '213', '231', '312', '321']);
  assert.deepEqual([...permutations([])], [[]]);
});
