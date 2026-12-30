import { test } from 'node:test';
import assert from 'node:assert/strict';
import { gcd } from '../src/gcd.js';

test('находит общий делитель', () => {
  assert.equal(gcd(48, 36), 12);
  assert.equal(gcd(17, 5), 1);
  assert.equal(gcd(-12, 18), 6);
  assert.equal(gcd(0, 7), 7);
});
