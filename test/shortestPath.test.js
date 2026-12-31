import { test } from 'node:test';
import assert from 'node:assert/strict';
import { shortestPath } from '../src/shortestPath.js';

const graph = { A: { B: 7, C: 2 }, B: { D: 1 }, C: { B: 3, D: 8 }, E: {} };

test('находит кратчайший путь', () => {
  assert.deepEqual(shortestPath(graph, 'A', 'D'), { distance: 6, path: ['A', 'C', 'B', 'D'] });
  assert.deepEqual(shortestPath(graph, 'A', 'A'), { distance: 0, path: ['A'] });
});

test('возвращает undefined, если пути нет', () => {
  assert.equal(shortestPath(graph, 'A', 'E'), undefined);
});
