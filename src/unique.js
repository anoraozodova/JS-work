/** Убирает повторы, сравнивая элементы по getKey; остаётся первый из них. */
export function unique(items, getKey = (item) => item) {
  const seen = new Set();
  return items.filter((item) => {
    const key = getKey(item);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
