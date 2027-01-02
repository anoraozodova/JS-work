import { test } from 'node:test';
import assert from 'node:assert/strict';
import { evaluateRpn } from '../src/evaluateRpn.js';

test('вычисляет выражения', () => {
  assert.equal(evaluateRpn('2 3 + 4 *'), 20);
  assert.equal(evaluateRpn('10 4 - 3 /'), 2);
  assert.equal(evaluateRpn('-5'), -5);
});

test('отклоняет неправильные выражения', () => {
  for (const s of ['', '1 +', '1 2', '1 x +']) assert.throws(() => evaluateRpn(s), SyntaxError);
});
