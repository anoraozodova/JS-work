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
