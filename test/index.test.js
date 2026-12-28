import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import * as api from '../src/index.js';

test('index.js экспортирует функцию из каждого файла src', () => {
  const names = readdirSync(new URL('../src/', import.meta.url))
    .filter((file) => file !== 'index.js')
    .map((file) => file.replace('.js', ''));
  assert.deepEqual(Object.keys(api).sort(), names.sort());
});
