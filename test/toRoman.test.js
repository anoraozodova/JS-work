import { test } from 'node:test';
import assert from 'node:assert/strict';
import { toRoman } from '../src/toRoman.js';

test('переводит числа', () => {
  assert.equal(toRoman(4), 'IV');
  assert.equal(toRoman(1994), 'MCMXCIV');
  assert.equal(toRoman(3999), 'MMMCMXCIX');
});

test('не принимает числа вне диапазона', () => {
  for (const n of [0, 4000, 1.5]) assert.throws(() => toRoman(n), RangeError);
});
