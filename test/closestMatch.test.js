import { test } from 'node:test';
import assert from 'node:assert/strict';
import { closestMatch } from '../src/closestMatch.js';

const cities = ['Москва', 'Ташкент', 'Самарканд'];

test('исправляет опечатку', () => {
  assert.equal(closestMatch('ташкнет', cities), 'Ташкент');
});

test('возвращает undefined, если похожего нет', () => {
  assert.equal(closestMatch('Париж', cities), undefined);
});
