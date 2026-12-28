/** Раскрывает вложенные массивы любой глубины без рекурсии. */
export function flatten(items) {
  const stack = [...items];
  const result = [];
  while (stack.length) {
    const item = stack.pop();
    if (Array.isArray(item)) {
      for (const inner of item) stack.push(inner);
    } else {
      result.push(item);
    }
  }
  return result.reverse();
}
