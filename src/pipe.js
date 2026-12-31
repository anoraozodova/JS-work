/** Соединяет функции в цепочку: результат одной передаётся следующей. */
export function pipe(...fns) {
  return (value) => fns.reduce((result, fn) => fn(result), value);
}
