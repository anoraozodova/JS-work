import { test } from 'node:test';
import assert from 'node:assert/strict';
import { caesar } from '../src/caesar.js';

test('сдвигает русские и латинские буквы', () => {
  assert.equal(caesar('Xyz, Эюя!', 3), 'Abc, Абв!');
});

test('обратный сдвиг возвращает текст', () => {
  const text = 'Съешь ещё этих булок, Node 22';
  assert.equal(caesar(caesar(text, 40), -40), text);
});
