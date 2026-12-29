import { test } from 'node:test';
import assert from 'node:assert/strict';
import { slugify } from '../src/slugify.js';

test('делает адрес из русского заголовка', () => {
  assert.equal(slugify('  Новый товар: 50% скидка! '), 'novyy-tovar-50-skidka');
});

test('возвращает пустую строку, если букв и цифр нет', () => {
  assert.equal(slugify('!!!'), '');
});
