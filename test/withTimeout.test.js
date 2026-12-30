import { test } from 'node:test';
import assert from 'node:assert/strict';
import { withTimeout } from '../src/withTimeout.js';

test('возвращает результат, если он успел', async () => {
  assert.equal(await withTimeout(Promise.resolve('ок'), 1000), 'ок');
});

test('отклоняется, если время вышло', async () => {
  await assert.rejects(withTimeout(new Promise(() => {}), 5), { name: 'TimeoutError' });
});

test('пробрасывает ошибку самого промиса', async () => {
  await assert.rejects(withTimeout(Promise.reject(new Error('сбой')), 1000), /сбой/);
});
