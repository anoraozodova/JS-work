import { test } from 'node:test';
import assert from 'node:assert/strict';
import { countWords } from '../src/countWords.js';

test('считает слова без учёта регистра и знаков', () => {
  assert.deepEqual([...countWords('Кот и пёс. И кот!')], [['кот', 2], ['и', 2], ['пёс', 1]]);
});

test('слово через дефис считает одним', () => {
  assert.deepEqual([...countWords('кто-то')], [['кто-то', 1]]);
});

test('в пустой строке слов нет', () => {
  assert.equal(countWords('').size, 0);
});
