import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isLuhnValid } from '../src/isLuhnValid.js';

test('принимает правильный тестовый номер', () => {
  assert.equal(isLuhnValid('4111 1111 1111 1111'), true);
});

test('замечает опечатку и посторонние символы', () => {
  assert.equal(isLuhnValid('4111 1111 1111 1112'), false);
  assert.equal(isLuhnValid('4111a'), false);
  assert.equal(isLuhnValid(''), false);
});
