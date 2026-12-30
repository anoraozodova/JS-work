const collator = new Intl.Collator('ru', { numeric: true });

function compare(a, b) {
  if (typeof a === 'string' && typeof b === 'string') return collator.compare(a, b);
  if (a < b) return -1;
  return a > b ? 1 : 0;
}

/** Возвращает отсортированную копию; строки сравнивает по правилам русского языка. */
export function sortBy(items, getValue, { desc = false } = {}) {
  const sign = desc ? -1 : 1;
  return [...items].sort((a, b) => sign * compare(getValue(a), getValue(b)));
}
