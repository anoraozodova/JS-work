import { groupBy } from './groupBy.js';

const getLetters = (word) => [...word.toLowerCase()].sort().join('');

/** Собирает вместе слова из одинаковых букв. */
export function groupAnagrams(words) {
  return [...groupBy(words, getLetters).values()];
}
