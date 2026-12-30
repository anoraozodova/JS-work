/**
 * Запоминает результаты функции от одного аргумента.
 * В cache можно передать свой кеш с методами has, get и set, например LruCache.
 */
export function memoize(fn, cache = new Map()) {
  return (arg) => {
    if (!cache.has(arg)) cache.set(arg, fn(arg));
    return cache.get(arg);
  };
}
