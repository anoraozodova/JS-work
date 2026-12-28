import { test } from 'node:test';
import assert from 'node:assert/strict';
import { retry } from '../src/retry.js';

test('возвращает результат после неудачных попыток', async () => {
  const result = await retry(async (attempt) => {
    if (attempt < 3) throw new Error('рано');
    return attempt;
  });
  assert.equal(result, 3);
});

test('пробрасывает ошибку, когда попытки закончились', async () => {
  let calls = 0;
  const fail = async () => {
    calls++;
    throw new Error('сбой');
  };
  await assert.rejects(retry(fail, { attempts: 2 }), /сбой/);
  assert.equal(calls, 2);
});
