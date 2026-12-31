import { test } from 'node:test';
import assert from 'node:assert/strict';
import { escapeHtml } from '../src/escapeHtml.js';

test('экранирует опасные символы', () => {
  assert.equal(escapeHtml('<b title="x">Tom & \'J\'</b>'),
    '&lt;b title=&quot;x&quot;&gt;Tom &amp; &#39;J&#39;&lt;/b&gt;');
});

test('не меняет обычный текст', () => {
  assert.equal(escapeHtml('Привет!'), 'Привет!');
});
