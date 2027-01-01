import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fibonacci } from '../src/fibonacci.js';

test('выдаёт начало последовательности', () => {
  assert.deepEqual([...fibonacci().take(8)], [0n, 1n, 1n, 2n, 3n, 5n, 8n, 13n]);
});

test('не теряет точность на больших числах', () => {
  const [value] = fibonacci().drop(100).take(1);
  assert.equal(value, 354224848179261915075n);
});
