import { test } from 'node:test';
import assert from 'node:assert/strict';
import { hexToRgb } from '../src/hexToRgb.js';

test('читает полную и короткую запись', () => {
  assert.deepEqual(hexToRgb('#ff8000'), [255, 128, 0]);
  assert.deepEqual(hexToRgb('#F80'), [255, 136, 0]);
});

test('отклоняет неправильный цвет', () => {
  for (const s of ['#ff', 'red', '#12345g']) assert.throws(() => hexToRgb(s), SyntaxError);
});
