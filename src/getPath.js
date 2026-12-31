/** Достаёт вложенное поле по пути вида 'user.tags.0' или возвращает fallback. */
export function getPath(object, path, fallback) {
  let current = object;
  for (const key of path.split('.')) {
    if (current === null || typeof current !== 'object' || !Object.hasOwn(current, key)) {
      return fallback;
    }
    current = current[key];
  }
  return current;
}
