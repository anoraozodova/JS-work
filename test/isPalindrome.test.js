import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isPalindrome } from '../src/isPalindrome.js';

test('находит палиндромы на русском и английском', () => {
  assert.equal(isPalindrome('А роза упала на лапу Азора'), true);
  assert.equal(isPalindrome('A man, a plan, a canal: Panama'), true);
});

test('отклоняет обычный текст', () => {
  assert.equal(isPalindrome('привет'), false);
});
