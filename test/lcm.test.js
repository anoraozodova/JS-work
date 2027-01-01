import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lcm } from '../src/lcm.js';

test('находит общее кратное', () => {
  assert.equal(lcm(4, 6), 12);
  assert.equal(lcm(-3, 5), 15);
  assert.equal(lcm(0, 5), 0);
});
