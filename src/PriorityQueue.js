/** Очередь на двоичной куче: первым выходит элемент с меньшим приоритетом. */
export class PriorityQueue {
  #heap = [];

  get size() {
    return this.#heap.length;
  }

  push(value, priority) {
    const heap = this.#heap;
    let i = heap.push({ value, priority }) - 1;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (heap[parent].priority <= heap[i].priority) break;
      [heap[parent], heap[i]] = [heap[i], heap[parent]];
      i = parent;
    }
  }

  pop() {
    const heap = this.#heap;
    if (heap.length === 0) return undefined;
    const top = heap[0];
    const last = heap.pop();
    if (heap.length > 0) {
      heap[0] = last;
      this.#sink();
    }
    return top.value;
  }

  #sink() {
    const heap = this.#heap;
    let i = 0;
    for (;;) {
      let smallest = i;
      for (const child of [2 * i + 1, 2 * i + 2]) {
        if (child < heap.length && heap[child].priority < heap[smallest].priority) smallest = child;
      }
      if (smallest === i) return;
      [heap[smallest], heap[i]] = [heap[i], heap[smallest]];
      i = smallest;
    }
  }
}
