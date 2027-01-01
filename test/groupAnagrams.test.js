import { test } from 'node:test';
import assert from 'node:assert/strict';
import { groupAnagrams } from '../src/groupAnagrams.js';

test('собирает анаграммы вместе', () => {
  assert.deepEqual(groupAnagrams(['Кот', 'лес', 'ток', 'сел', 'дом']),
    [['Кот', 'ток'], ['лес', 'сел'], ['дом']]);
  assert.deepEqual(groupAnagrams([]), []);
});
