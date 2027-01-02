import { test } from 'node:test';
import assert from 'node:assert/strict';
import { topologicalSort } from '../src/topologicalSort.js';

test('ставит зависимости раньше', () => {
  assert.deepEqual(topologicalSort({ суп: ['вода', 'овощи'], овощи: ['нож'], чай: ['вода'] }),
    ['вода', 'нож', 'овощи', 'суп', 'чай']);
});

test('замечает цикл', () => {
  assert.throws(() => topologicalSort({ a: ['b'], b: ['a'] }), /Циклическая/);
});
