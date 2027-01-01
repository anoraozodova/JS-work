/** Префиксное дерево: быстро находит слова по их началу. */
export class Trie {
  #root = { children: new Map(), isWord: false };

  add(word) {
    let node = this.#root;
    for (const char of word) {
      if (!node.children.has(char)) node.children.set(char, { children: new Map(), isWord: false });
      node = node.children.get(char);
    }
    node.isWord = true;
    return this;
  }

  has(word) {
    return this.#find(word)?.isWord ?? false;
  }

  /** Возвращает все слова, которые начинаются с prefix. */
  search(prefix) {
    const words = [];
    const collect = (node, word) => {
      if (node.isWord) words.push(word);
      for (const [char, child] of node.children) collect(child, word + char);
    };
    const start = this.#find(prefix);
    if (start) collect(start, prefix);
    return words;
  }

  #find(prefix) {
    let node = this.#root;
    for (const char of prefix) {
      node = node.children.get(char);
      if (!node) return undefined;
    }
    return node;
  }
}
