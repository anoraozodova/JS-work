import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseCsv } from '../src/parseCsv.js';

test('разбирает строки и поля', () => {
  assert.deepEqual(parseCsv('a,b\r\n1,\n'), [['a', 'b'], ['1', '']]);
  assert.deepEqual(parseCsv(''), []);
  assert.deepEqual(parseCsv('a;b', ';'), [['a', 'b']]);
});

test('понимает кавычки', () => {
  assert.deepEqual(parseCsv('"Кот, пёс","он ""тут""","две\nстроки"'),
    [['Кот, пёс', 'он "тут"', 'две\nстроки']]);
});

test('сообщает о незакрытой кавычке', () => {
  assert.throws(() => parseCsv('"abc'), SyntaxError);
});
