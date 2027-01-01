/** Выдаёт по одному все наборы из size элементов без учёта порядка. */
export function* combinations(items, size, start = 0) {
  if (size === 0) {
    yield [];
    return;
  }
  for (let i = start; i <= items.length - size; i++) {
    for (const tail of combinations(items, size - 1, i + 1)) yield [items[i], ...tail];
  }
}
