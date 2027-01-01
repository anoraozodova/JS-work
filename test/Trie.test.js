import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Trie } from '../src/Trie.js';

const trie = new Trie().add('кот').add('котик').add('код').add('дом');

test('находит слова по началу', () => {
  assert.deepEqual(trie.search('кот'), ['кот', 'котик']);
  assert.deepEqual(trie.search('я'), []);
  assert.equal(trie.search('').length, 4);
});

test('отличает слово от его начала', () => {
  assert.equal(trie.has('кот'), true);
  assert.equal(trie.has('ко'), false);
});
