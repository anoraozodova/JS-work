import { test } from 'node:test';
import assert from 'node:assert/strict';
import { toCsv } from '../src/toCsv.js';

import { parseCsv } from '../src/parseCsv.js';

test('собирает строки', () => {
  assert.equal(toCsv([['имя', 'возраст'], ['Анна', 20], ['Али', null]]), 'имя,возраст\nАнна,20\nАли,');
});

test('parseCsv читает результат обратно', () => {
  const rows = [['a,b', 'он "тут"'], ['две\nстроки', '']];
  assert.deepEqual(parseCsv(toCsv(rows)), rows);
});
