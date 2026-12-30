/** Кеш на limit записей: при переполнении удаляет давно не использованную. */
export class LruCache {
  #items = new Map();
  #limit;

  constructor(limit) {
    if (!Number.isInteger(limit) || limit < 1) {
      throw new RangeError('limit должен быть целым числом больше 0');
    }
    this.#limit = limit;
  }

  get size() {
    return this.#items.size;
  }

  has(key) {
    return this.#items.has(key);
  }

  get(key) {
    if (!this.#items.has(key)) return undefined;
    const value = this.#items.get(key);
    // Map хранит порядок вставки, поэтому свежая запись переносится в конец.
    this.#items.delete(key);
    this.#items.set(key, value);
    return value;
  }

  set(key, value) {
    this.#items.delete(key);
    this.#items.set(key, value);
    if (this.#items.size > this.#limit) {
      this.#items.delete(this.#items.keys().next().value);
    }
    return this;
  }
}
