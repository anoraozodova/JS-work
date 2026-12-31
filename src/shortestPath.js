import { PriorityQueue } from './PriorityQueue.js';

/**
 * Ищет кратчайший путь алгоритмом Дейкстры.
 * graph: { A: { B: 5 } } — из A в B расстояние 5, отрицательных быть не должно.
 */
export function shortestPath(graph, start, end) {
  const distances = new Map([[start, 0]]);
  const previous = new Map();
  const visited = new Set();
  const queue = new PriorityQueue();
  queue.push(start, 0);

  while (queue.size) {
    const node = queue.pop();
    if (node === end) break;
    if (visited.has(node)) continue;
    visited.add(node);
    for (const [next, length] of Object.entries(graph[node] ?? {})) {
      const distance = distances.get(node) + length;
      if (distance < (distances.get(next) ?? Infinity)) {
        distances.set(next, distance);
        previous.set(next, node);
        queue.push(next, distance);
      }
    }
  }

  if (!distances.has(end)) return undefined;
  const path = [end];
  while (path[0] !== start) path.unshift(previous.get(path[0]));
  return { distance: distances.get(end), path };
}
