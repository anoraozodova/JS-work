import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mapLimit } from '../src/mapLimit.js';

test('соблюдает лимит и порядок результатов', async () => {
  let active = 0;
  let peak = 0;
  const result = await mapLimit([3, 1, 2, 1], 2, async (n) => {
    peak = Math.max(peak, ++active);
    await new Promise((resolve) => setTimeout(resolve, n * 2));
    active--;
    return n * 10;
  });
  assert.deepEqual(result, [30, 10, 20, 10]);
  assert.equal(peak, 2);
});

test('пробрасывает ошибку', async () => {
  await assert.rejects(mapLimit([1], 1, async () => { throw new Error('сбой'); }), /сбой/);
});

test('после ошибки не начинает новые задачи', async () => {
  const started = [];
  await assert.rejects(mapLimit([1, 2, 3, 4], 2, async (n) => {
    started.push(n);
    if (n === 1) throw new Error('сбой');
    await new Promise((resolve) => setTimeout(resolve, 2));
  }), /сбой/);
  await new Promise((resolve) => setTimeout(resolve, 20));
  assert.deepEqual(started, [1, 2]);
});
