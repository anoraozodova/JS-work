import { test } from 'node:test';
import assert from 'node:assert/strict';
import { kebabCase } from '../src/kebabCase.js';

test('переводит разные стили записи', () => {
  assert.equal(kebabCase('backgroundColor'), 'background-color');
  assert.equal(kebabCase('user_first_name'), 'user-first-name');
  assert.equal(kebabCase(' Parse HTMLText '), 'parse-html-text');
  assert.equal(kebabCase(''), '');
});
