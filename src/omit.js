/** Создаёт копию объекта без указанных полей. */
export function omit(object, keys) {
  const excluded = new Set(keys);
  return Object.fromEntries(Object.entries(object).filter(([key]) => !excluded.has(key)));
}
