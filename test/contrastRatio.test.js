import { test } from 'node:test';
import assert from 'node:assert/strict';
import { contrastRatio } from '../src/contrastRatio.js';

test('считает крайние значения', () => {
  assert.equal(contrastRatio('#000', '#fff').toFixed(2), '21.00');
  assert.equal(contrastRatio('#abc', '#abc'), 1);
});

test('порядок цветов не важен', () => {
  assert.equal(contrastRatio('#777', '#fff').toFixed(2), '4.48');
  assert.equal(contrastRatio('#fff', '#777').toFixed(2), '4.48');
});
