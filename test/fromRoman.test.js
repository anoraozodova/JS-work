import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fromRoman } from '../src/fromRoman.js';

import { toRoman } from '../src/toRoman.js';

test('обратна toRoman для всех чисел', () => {
  for (let n = 1; n <= 3999; n++) assert.equal(fromRoman(toRoman(n)), n);
});

test('отклоняет неправильную запись', () => {
  for (const s of ['', 'IIII', 'IC', 'ABC', 'MMMM']) assert.throws(() => fromRoman(s), SyntaxError);
});
