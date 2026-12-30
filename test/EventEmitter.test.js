import { test } from 'node:test';
import assert from 'node:assert/strict';
import { EventEmitter } from '../src/EventEmitter.js';

test('вызывает подписчиков и отписывает их', () => {
  const emitter = new EventEmitter();
  const calls = [];
  const unsubscribe = emitter.on('add', (value) => calls.push(value));
  emitter.emit('add', 1);
  unsubscribe();
  emitter.emit('add', 2);
  assert.deepEqual(calls, [1]);
});

test('once срабатывает один раз', () => {
  const emitter = new EventEmitter();
  let count = 0;
  emitter.once('load', () => count++);
  emitter.emit('load');
  emitter.emit('load');
  assert.equal(count, 1);
});

test('событие без подписчиков не вызывает ошибку', () => {
  assert.doesNotThrow(() => new EventEmitter().emit('empty'));
});
