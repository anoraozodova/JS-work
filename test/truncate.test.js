import { test } from 'node:test';
import assert from 'node:assert/strict';
import { truncate } from '../src/truncate.js';

test('обрезает длинную строку и не трогает короткую', () => {
  assert.equal(truncate('Привет, мир', 7), 'Привет…');
  assert.equal(truncate('Привет', 6), 'Привет');
});

test('не разрывает эмодзи', () => {
  assert.equal(truncate('😀😀😀', 2), '😀…');
});

test('не принимает неверную длину', () => {
  assert.throws(() => truncate('abc', 0), RangeError);
});
