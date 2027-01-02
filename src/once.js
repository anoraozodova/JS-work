/** Выполняет fn только один раз, потом возвращает первый результат. */
export function once(fn) {
  let called = false;
  let result;
  return function wrapped(...args) {
    if (!called) {
      result = fn.apply(this, args);
      called = true;
    }
    return result;
  };
}
