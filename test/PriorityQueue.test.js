import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PriorityQueue } from '../src/PriorityQueue.js';

test('выдаёт элементы по возрастанию приоритета', () => {
  const queue = new PriorityQueue();
  const priorities = [5, 3, 8, 1, 9, 2, 7, 3];
  for (const p of priorities) queue.push(p, p);
  const result = [];
  while (queue.size) result.push(queue.pop());
  assert.deepEqual(result, [1, 2, 3, 3, 5, 7, 8, 9]);
});

test('пустая очередь возвращает undefined', () => {
  assert.equal(new PriorityQueue().pop(), undefined);
});
