import { test } from 'node:test';
import assert from 'node:assert/strict';
import { levenshtein } from '../src/levenshtein.js';

test('считает расстояние между словами', () => {
  assert.equal(levenshtein('kitten', 'sitting'), 3);
  assert.equal(levenshtein('молоко', 'малако'), 2);
  assert.equal(levenshtein('кот', 'кот'), 0);
  assert.equal(levenshtein('', 'кот'), 3);
});
