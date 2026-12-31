import { test } from 'node:test';
import assert from 'node:assert/strict';
import { capitalize } from '../src/capitalize.js';

test('меняет только первую букву', () => {
  assert.equal(capitalize('привет, Мир'), 'Привет, Мир');
  assert.equal(capitalize(''), '');
});
