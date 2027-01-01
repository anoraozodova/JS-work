import { test } from 'node:test';
import assert from 'node:assert/strict';
import { wrapText } from '../src/wrapText.js';

test('переносит по словам', () => {
  assert.deepEqual(wrapText('Мама мыла раму  вечером', 9), ['Мама мыла', 'раму', 'вечером']);
  assert.deepEqual(wrapText('', 5), []);
});

test('длинное слово остаётся целым на своей строке', () => {
  assert.deepEqual(wrapText('я программирую тут', 5), ['я', 'программирую', 'тут']);
});
