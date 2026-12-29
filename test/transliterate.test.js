import { test } from 'node:test';
import assert from 'node:assert/strict';
import { transliterate } from '../src/transliterate.js';

test('переводит слова и сохраняет заглавные', () => {
  assert.equal(transliterate('Привет, Щука!'), 'Privet, Shchuka!');
  assert.equal(transliterate('объём'), 'obyom');
});

test('не трогает латиницу и цифры', () => {
  assert.equal(transliterate('Node 22'), 'Node 22');
});
