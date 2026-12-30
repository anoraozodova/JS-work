/** Подписка на события; on возвращает функцию для отписки. */
export class EventEmitter {
  #handlers = new Map();

  on(event, handler) {
    if (!this.#handlers.has(event)) this.#handlers.set(event, new Set());
    this.#handlers.get(event).add(handler);
    return () => this.off(event, handler);
  }

  once(event, handler) {
    const unsubscribe = this.on(event, (...args) => {
      unsubscribe();
      handler(...args);
    });
    return unsubscribe;
  }

  off(event, handler) {
    this.#handlers.get(event)?.delete(handler);
  }

  emit(event, ...args) {
    // Копия нужна, чтобы отписка во время вызова не влияла на обход.
    for (const handler of [...(this.#handlers.get(event) ?? [])]) handler(...args);
  }
}
