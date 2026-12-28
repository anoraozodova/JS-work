import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isBalanced } from '../src/isBalanced.js';

test('принимает правильные скобки', () => {
  assert.equal(isBalanced('fn({ a: [1, 2] })'), true);
  assert.equal(isBalanced(''), true);
});

test('отклоняет неправильные', () => {
  for (const s of ['(]', '([)]', '(', ')']) assert.equal(isBalanced(s), false);
});
